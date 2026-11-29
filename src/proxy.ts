import { type NextRequest, NextResponse } from 'next/server';
import { getSessionCookie } from 'better-auth/cookies';
// CONSTANTS
import { PUBLIC_ROUTES, ROUTES } from '@/lib/constant';

/**
 * Optimistic check: only looks for the session cookie. Server actions still
 * verify the session before touching data.
 */
const proxy = (request: NextRequest) => {
  const { pathname } = request.nextUrl;

  if (PUBLIC_ROUTES.includes(pathname) || getSessionCookie(request)) {
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL(ROUTES.SIGN_IN, request.url));
};

// Next.js reads `config` at build time, so it has to stay an inline `export const`.
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};

export default proxy;
