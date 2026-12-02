import { decodeProtectedHeader, importX509, jwtVerify } from 'jose';

const certsUrl = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
let certificateCache: { expires: number; keys: Record<string, string> } | undefined;
let pendingCertificates: Promise<typeof certificateCache> | undefined;

export async function verifyIdentity(token: string, project: string) {
  const header = decodeProtectedHeader(token);
  if (header.alg !== 'RS256' || typeof header.kid !== 'string') throw new Error('Invalid Firebase token');
  if (!certificateCache || certificateCache.expires <= Date.now()) {
    pendingCertificates ??= (async () => {
      const response = await fetch(certsUrl);
      if (!response.ok) throw new Error('Firebase signing keys unavailable');
      const seconds = Number(response.headers.get('cache-control')?.match(/(?:^|[, ])max-age=(\d+)/)?.[1] ?? 0);
      return { expires: Date.now() + seconds * 1000, keys: await response.json<Record<string, string>>() };
    })().finally(() => { pendingCertificates = undefined; });
    certificateCache = await pendingCertificates;
  }
  const certificate = certificateCache?.keys[header.kid];
  if (!certificate) throw new Error('Unknown Firebase signing key');
  const { payload } = await jwtVerify(token, await importX509(certificate, 'RS256'), {
    algorithms: ['RS256'], issuer: `https://securetoken.google.com/${project}`, audience: project,
    requiredClaims: ['exp', 'iat', 'auth_time', 'sub'],
  });
  const now = Math.floor(Date.now() / 1000);
  if (!payload.sub || payload.sub.length > 128 || typeof payload.iat !== 'number' || payload.iat > now ||
      typeof payload.auth_time !== 'number' || payload.auth_time > now) throw new Error('Invalid Firebase claims');
  return { uid: payload.sub, email: payload.email, verified: payload.email_verified === true,
    displayName: typeof payload.name === 'string' ? payload.name : undefined };
}
