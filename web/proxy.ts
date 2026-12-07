import { NextResponse, type NextRequest } from 'next/server';
import { verifyToken } from '@/lib/session';

// Runs before the page renders. Only a fast redirect: Server Actions re-check the session themselves.
export async function proxy(request: NextRequest) {
  const session = await verifyToken(request.cookies.get('token')?.value);
  if (session) return NextResponse.next();

  const login = new URL('/login', request.url);
  login.searchParams.set('next', request.nextUrl.pathname);
  return NextResponse.redirect(login);
}

export const config = { matcher: ['/events/new', '/events/:id/edit', '/me'] };
