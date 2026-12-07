import 'server-only';
import { cookies } from 'next/headers';
import { connection } from 'next/server';
import { unauthorized } from 'next/navigation';
import { jwtVerify } from 'jose';

export const COOKIE = 'token';

// Read per request, not at import: `next build` imports this file with NODE_ENV=production and no secret.
function getSecret() {
  const secret = process.env.JWT_SECRET ?? (process.env.NODE_ENV === 'production' ? '' : 'dev-secret-change-me');
  if (!secret) throw new Error('JWT_SECRET must be set when NODE_ENV=production');
  return new TextEncoder().encode(secret);
}

export type Session = { userId: string; name: string; token: string };

// The Express API signs the JWT; we verify it here with the same secret.
export async function verifyToken(token?: string): Promise<Session | null> {
  if (!token) return null;
  const secret = getSecret(); // outside the try: a missing secret must fail loudly, not look like a bad token
  try {
    const { payload } = await jwtVerify(token, secret, { algorithms: ['HS256'] });
    return { userId: String(payload.sub), name: String(payload.name), token };
  } catch {
    return null; // expired or tampered
  }
}

// Request-time read (cookies() is runtime data), so callers sit inside <Suspense>.
export async function getSession() {
  const token = (await cookies()).get(COOKIE)?.value;
  // jose reads the clock (new Date()) while verifying; Next flags that as an unstable value during a (runtime) prerender.
  if (token) await connection();
  return verifyToken(token);
}

// Use at the top of every Server Action and protected page: never trust the proxy alone.
export async function requireUser() {
  const session = await getSession();
  if (!session) unauthorized(); // renders app/unauthorized.tsx; the status is still 200 because this runs inside <Suspense> (PPR already sent the shell)
  return session;
}

export async function setSession(token: string) {
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, // JavaScript in the browser cannot read it
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
}

export async function clearSession() {
  (await cookies()).delete(COOKIE);
}
