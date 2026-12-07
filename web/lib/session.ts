import 'server-only';
import { cookies } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { jwtVerify } from 'jose';

const COOKIE = 'token';
const secret = new TextEncoder().encode(process.env.JWT_SECRET ?? 'dev-secret-change-me');

export type Session = { userId: string; name: string; token: string };

// The Express API signs the JWT; we verify it here with the same secret.
export async function verifyToken(token?: string): Promise<Session | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    return { userId: String(payload.sub), name: String(payload.name), token };
  } catch {
    return null; // expired or tampered
  }
}

// Request-time read (cookies() is runtime data), so callers sit inside <Suspense>.
export async function getSession() {
  return verifyToken((await cookies()).get(COOKIE)?.value);
}

// Use at the top of every Server Action and protected page: never trust the proxy alone.
export async function requireUser() {
  const session = await getSession();
  if (!session) unauthorized(); // renders app/unauthorized.tsx with a 401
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
