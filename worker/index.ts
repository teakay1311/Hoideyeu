import { neon } from '@neondatabase/serverless';
import { verifyIdentity } from './firebase';
import { operation, type Payload, type Statement } from './operations';

interface Env {
  DATABASE_URL?: string;
  FIREBASE_PROJECT_ID?: string;
  FIREBASE_API_KEY?: string;
  APP_ORIGIN: string;
  APP_ACTIVE?: string;
  CALENDARS: DurableObjectNamespace;
}

const desktopOrigin = 'hoideyeu://app';
const bodyLimit = 4 * 1024 * 1024;

async function payload(request: Request): Promise<Payload> {
  if (!request.headers.get('content-type')?.startsWith('application/json') || !request.body) throw new Error('Invalid request');
  let size = 0;
  const bounded = request.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      size += chunk.byteLength;
      if (size > bodyLimit) throw new Error('Request too large');
      controller.enqueue(chunk);
    },
  }));
  const parsed: unknown = await new Response(bounded).json();
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Invalid request');
  return parsed as Payload;
}

async function transact(url: string, uid: string, email: string, statement: Statement) {
  const sql = neon(url);
  const results = await sql.transaction([
    sql.query('set local role hoideyeu_api'),
    sql.query('select app_private.set_identity($1, $2)', [uid, email]),
    // Match apply_user_app_mutation. The following statement reads a fresh snapshot after any wait.
    ...(statement.lockProfile ? [sql.query('select pg_advisory_xact_lock(hashtextextended(app_private.user_id()::text, 0))')] : []),
    sql.query(statement.text, statement.values),
  ]);
  return results[results.length - 1];
}

export class CalendarRoom {
  constructor(private state: DurableObjectState) {}

  async fetch(request: Request): Promise<Response> {
    if (request.method === 'POST') {
      for (const socket of this.state.getWebSockets()) {
        try { socket.send('changed'); } catch { socket.close(); }
      }
      return new Response(null, { status: 204 });
    }
    const pair = new WebSocketPair();
    this.state.acceptWebSocket(pair[1]);
    return new Response(null, { status: 101, webSocket: pair[0], headers: { 'Sec-WebSocket-Protocol': 'hoideyeu' } });
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get('origin');
    const headers = new Headers({ 'cache-control': 'no-store', vary: 'Origin' });
    if (origin === desktopOrigin || origin === env.APP_ORIGIN) {
      headers.set('access-control-allow-origin', origin);
      headers.set('access-control-allow-headers', 'Authorization, Content-Type');
      headers.set('access-control-allow-methods', 'GET, POST, OPTIONS');
    }
    const respond = (data: unknown, status = 200) => Response.json(data, { status, headers });
    if (origin && !headers.has('access-control-allow-origin') && origin !== url.origin) {
      return respond({ message: 'Nguồn truy cập chưa được phép.' }, 403);
    }
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (url.pathname === '/api/config' && request.method === 'GET') {
      return respond({ apiKey: env.APP_ACTIVE === 'true' ? env.FIREBASE_API_KEY ?? '' : '', origin: env.APP_ORIGIN, enabled: env.APP_ACTIVE === 'true' });
    }
    if (url.pathname === '/api/health' && request.method === 'GET') return respond({ status: 'ok' });
    const operationName = url.pathname.slice('/api/'.length);
    const watch = operationName === 'calendar.watch' && request.headers.get('upgrade')?.toLowerCase() === 'websocket';
    if (!url.pathname.startsWith('/api/') || (!watch && request.method !== 'POST')) {
      return respond({ message: 'Không tìm thấy chức năng.' }, 404);
    }
    if (!env.DATABASE_URL || !env.FIREBASE_PROJECT_ID || env.APP_ACTIVE !== 'true') {
      return respond({ message: 'Đồng bộ đang tạm dừng.' }, 503);
    }
    let identity: Awaited<ReturnType<typeof verifyIdentity>>;
    try {
      const protocols = request.headers.get('sec-websocket-protocol')?.split(',').map(s => s.trim());
      const token = watch && protocols?.[0] === 'hoideyeu' ? protocols[1] : request.headers.get('authorization')?.match(/^Bearer (\S+)$/)?.[1];
      if (!token || token.length > 8192) return respond({ message: 'Vui lòng đăng nhập lại.' }, 401);
      identity = await verifyIdentity(token, env.FIREBASE_PROJECT_ID);
    } catch {
      return respond({ message: 'Phiên đăng nhập không hợp lệ.' }, 401);
    }
    if (!identity.verified || typeof identity.email !== 'string') return respond({ message: 'Vui lòng xác nhận email.' }, 403);
    let input: Payload;
    try { input = watch ? { spaceId: url.searchParams.get('spaceId') } : await payload(request); }
    catch { return respond({ message: 'Dữ liệu gửi đi không hợp lệ hoặc quá lớn.' }, 400); }
    const defaultProfileName = identity.displayName?.trim() || identity.email.split('@')[0]?.trim() || 'Người Thương';
    const statement = operation(operationName, input, defaultProfileName);
    if (!statement || (!watch && operationName === 'calendar.watch')) return respond({ message: 'Không tìm thấy chức năng.' }, 404);
    try {
      const rows = await transact(env.DATABASE_URL, identity.uid, identity.email, statement);
      if (watch) {
        if (rows[0]?.allowed !== true) return respond({ message: 'Bạn không thuộc lịch này.' }, 403);
        const room = env.CALENDARS.getByName(String(input.spaceId));
        return room.fetch(new Request('https://internal/watch', { headers: { upgrade: 'websocket' } }));
      }
      if (statement.notify) {
        const rooms = new Set<string>(rows.flatMap(row => row.space_ids ?? (row.space_id ? [row.space_id] : [])));
        ctx.waitUntil(Promise.allSettled([...rooms].map(id => env.CALENDARS.getByName(id).fetch('https://internal/changed', { method: 'POST' }))));
      }
      let data = statement.scalar ? Object.values(rows[0] ?? {})[0] ?? null : statement.one ? rows[0] ?? null : rows;
      if (operationName === 'account') data = { ...rows[0], displayName: identity.displayName };
      return respond({ data });
    } catch (error) {
      const e = error as { code?: string; message?: string };
      if (e.code === 'P0001') return respond({ message: e.message }, 409);
      if (e.code?.startsWith('22') || e.code?.startsWith('23')) return respond({ message: 'Dữ liệu không hợp lệ.' }, 400);
      if (e.code === '42501') return respond({ message: 'Bạn không có quyền thực hiện thao tác này.' }, 403);
      console.error('Database action failed', operationName, e.code ?? 'unknown');
      return respond({ message: 'Không thể cập nhật dữ liệu. Vui lòng thử lại.' }, 500);
    }
  },
} satisfies ExportedHandler<Env>;
