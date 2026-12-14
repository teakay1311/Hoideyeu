const apiOrigin = import.meta.env.VITE_API_ORIGIN || window.location.origin;
const sessionKey = `hoideyeu:session:${apiOrigin}`;

type Account = { id: string; email: string; displayName?: string };
type SavedSession = { refreshToken: string; account: Account };
type Session = SavedSession & { idToken: string; expiry: number };
type Credentials = { idToken: string; refreshToken: string; expiresIn: string };
type Config = { apiKey: string; origin: string; enabled: boolean };

declare global {
  interface Window {
    desktopSession?: { load: () => Promise<string | null>; save: (data: string | null) => Promise<void> };
  }
}

class RequestError extends Error {
  constructor(public status: number, message: string, public code?: string) { super(message); }
}

let session: Session | null = null;
let generation = 0;
let pendingRefresh: Promise<string> | undefined;
let pendingRestore: Promise<Account | null> | undefined;
let config: Config | undefined;

async function getConfig() {
  if (config) return config;
  if (window.location.protocol === 'hoideyeu:' && !import.meta.env.VITE_API_ORIGIN) throw new Error('Chưa cấu hình máy chủ đồng bộ.');
  const response = await fetch(new URL('/api/config', apiOrigin));
  if (!response.ok) throw new Error('Chưa thể kết nối máy chủ đồng bộ.');
  const result: Config = await response.json();
  if (!result.enabled || !result.apiKey || new URL(result.origin).origin !== apiOrigin) {
    throw new Error('Đăng nhập và đồng bộ đang tạm dừng. Bạn vẫn có thể dùng chế độ khách.');
  }
  config = result;
  return result;
}

async function firebase<T>(action: string, input: object) {
  const { apiKey } = await getConfig();
  const response = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:${action}?key=${encodeURIComponent(apiKey)}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
  });
  const body = await response.json();
  if (!response.ok) {
    const code = String(body.error?.message ?? '').split(' ')[0];
    const messages: Record<string, string> = {
      INVALID_LOGIN_CREDENTIALS: 'Email hoặc mật khẩu không đúng.', INVALID_PASSWORD: 'Email hoặc mật khẩu không đúng.',
      EMAIL_NOT_FOUND: 'Email hoặc mật khẩu không đúng.', EMAIL_EXISTS: 'Email đã có tài khoản. Hãy đăng nhập hoặc đặt lại mật khẩu.',
      INVALID_EMAIL: 'Email không hợp lệ.', TOO_MANY_ATTEMPTS_TRY_LATER: 'Bạn đã thử quá nhiều lần. Hãy thử lại sau.',
      USER_DISABLED: 'Tài khoản đã bị vô hiệu hóa.', CREDENTIAL_TOO_OLD_LOGIN_AGAIN: 'Hãy đăng nhập lại trước khi đổi mật khẩu.',
      WEAK_PASSWORD: 'Mật khẩu chưa đáp ứng yêu cầu.',
    };
    throw new RequestError(response.status, messages[code] || 'Chưa thể xác thực. Vui lòng thử lại.', code);
  }
  return body as T;
}

async function request<T>(name: string, token: string, body: object): Promise<T> {
  const response = await fetch(new URL(`/api/${name}`, apiOrigin), {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(body),
  });
  const result = await response.json();
  if (!response.ok) throw new RequestError(response.status, result.message || 'Không thể đồng bộ dữ liệu.');
  return result.data as T;
}

async function save(value: SavedSession | null) {
  const serialized = value ? JSON.stringify({ refreshToken: value.refreshToken, account: value.account }) : null;
  if (window.desktopSession) return window.desktopSession.save(serialized);
  if (serialized) localStorage.setItem(sessionKey, serialized);
  else localStorage.removeItem(sessionKey);
}

async function adopt(credentials: Credentials, account: Account, version: number) {
  if (generation !== version) throw new Error('Phiên đăng nhập đã thay đổi.');
  const next = { ...credentials, account, expiry: Date.now() + Number(credentials.expiresIn) * 1000 };
  await save(next);
  if (generation !== version) throw new Error('Phiên đăng nhập đã thay đổi.');
  session = next;
  return next.idToken;
}

async function tokenFor(expectedId?: string) {
  if (!session || (expectedId && session.account.id !== expectedId)) throw new Error('Vui lòng đăng nhập lại.');
  if (session.idToken && Date.now() + 60_000 < session.expiry) return session.idToken;
  const { refreshToken, account } = session;
  const version = generation;
  if (!pendingRefresh) {
    const current = (async () => {
      const { apiKey } = await getConfig();
      const response = await fetch(`https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST', body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refreshToken }),
      });
      if (!response.ok) {
        const error = await response.json().catch(() => null);
        const code = error?.error?.message;
        if (generation === version && ['TOKEN_EXPIRED', 'INVALID_REFRESH_TOKEN', 'USER_DISABLED', 'USER_NOT_FOUND'].includes(code)) {
          await signOut();
          throw new RequestError(401, 'Vui lòng đăng nhập lại.');
        }
        throw new RequestError(response.status, 'Chưa thể làm mới phiên đăng nhập.');
      }
      const result = await response.json();
      return adopt({ idToken: result.id_token, refreshToken: result.refresh_token, expiresIn: result.expires_in }, account, version);
    })();
    pendingRefresh = current;
    const clear = () => { if (pendingRefresh === current) pendingRefresh = undefined; };
    current.then(clear, clear);
  }
  const token = await pendingRefresh;
  if (generation !== version) throw new Error('Phiên đăng nhập đã thay đổi.');
  return token;
}

export async function apiAction<T>(name: string, input: object, userId: string) {
  const version = generation;
  try {
    const token = await tokenFor(userId);
    if (generation !== version) throw new Error('Phiên đăng nhập đã thay đổi.');
    const data = await request<T>(name, token, input);
    if (generation !== version) throw new Error('Phiên đăng nhập đã thay đổi.');
    return { data, error: null };
  } catch (error) {
    return { data: null, error: { message: error instanceof Error ? error.message : 'Không thể đồng bộ dữ liệu.' } };
  }
}

export function restoreAccount() {
  if (pendingRestore) return pendingRestore;
  pendingRestore = (async () => {
    const version = generation;
    try {
      const raw = window.desktopSession ? await window.desktopSession.load() : localStorage.getItem(sessionKey);
      if (!raw || version !== generation) return null;
      const saved = JSON.parse(raw) as SavedSession;
      if (!saved.refreshToken || !saved.account?.id) return null;
      session = { ...saved, idToken: '', expiry: 0 };
      const token = await tokenFor(saved.account.id);
      const account = await request<Account>('account', token, {});
      if (version !== generation || session?.account.id !== account.id) return null;
      return account;
    } catch (error) {
      // Preserve the device profile while offline. Only the backend can authorize writes.
      return !(error instanceof RequestError && [401, 403].includes(error.status)) && version === generation
        ? session?.account ?? null : null;
    }
  })();
  pendingRestore.then(() => { pendingRestore = undefined; }, () => { pendingRestore = undefined; });
  return pendingRestore;
}

export async function signOut() {
  generation += 1;
  session = null;
  pendingRefresh = undefined;
  await save(null);
}

async function credentialsFor(email: string, password: string) {
  return firebase<Credentials>('signInWithPassword', { email, password, returnSecureToken: true });
}

export async function signIn(email: string, password: string) {
  const version = ++generation;
  const credentials = await credentialsFor(email, password);
  const account = await request<Account>('account', credentials.idToken, {});
  await adopt(credentials, account, version);
  return account;
}

async function sendVerification(idToken: string) {
  const { origin } = await getConfig();
  await firebase('sendOobCode', { requestType: 'VERIFY_EMAIL', idToken, continueUrl: origin });
}

export async function signUp(email: string, password: string, displayName: string) {
  const created = await firebase<Credentials>('signUp', { email, password, returnSecureToken: true });
  const credentials = displayName ? await firebase<Credentials>('update', { idToken: created.idToken, displayName, returnSecureToken: true }) : created;
  await sendVerification(credentials.idToken || created.idToken);
}

export async function resendVerification(email: string, password: string) {
  await sendVerification((await credentialsFor(email, password)).idToken);
}

export async function sendPasswordReset(email: string) {
  const { origin } = await getConfig();
  try { await firebase('sendOobCode', { requestType: 'PASSWORD_RESET', email, continueUrl: origin }); }
  catch (error) { if (!(error instanceof RequestError) || error.code !== 'EMAIL_NOT_FOUND') throw error; }
}

export async function changePassword(password: string) {
  const account = session?.account;
  const version = generation;
  if (!account) throw new Error('Vui lòng đăng nhập lại.');
  const idToken = await tokenFor(account.id);
  const credentials = await firebase<Credentials>('update', { idToken, password, returnSecureToken: true });
  await adopt(credentials, account, version);
}

export async function openCalendarSocket(spaceId: string, userId: string) {
  const url = new URL('/api/calendar.watch', apiOrigin);
  url.protocol = url.protocol === 'http:' ? 'ws:' : 'wss:';
  url.searchParams.set('spaceId', spaceId);
  return new WebSocket(url, ['hoideyeu', await tokenFor(userId)]);
}
