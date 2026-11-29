import { type NextRequest, NextResponse } from 'next/server';
// LIB
import auth from '@/lib/auth';
// CONSTANTS
import { AUTH_ROUTES, PUBLIC_ROUTES, ROUTES } from '@/lib/constant';

/**
 * Decides who can open a page. Server actions still check the session
 * themselves before touching data.
 */
const proxy = async (request: NextRequest) => {
  const { pathname } = request.nextUrl;
  const { NOTES, SIGN_IN } = ROUTES;

  if (PUBLIC_ROUTES.includes(pathname)) {
    return NextResponse.next();
  }

  const session = await auth.api.getSession({ headers: request.headers });
  const isAuthRoute = AUTH_ROUTES.includes(pathname);

  if (isAuthRoute && session) {
    return NextResponse.redirect(new URL(NOTES, request.url));
  }
  if (!isAuthRoute && !session) {
    return NextResponse.redirect(new URL(SIGN_IN, request.url));
  }

  return NextResponse.next();
};

// Next.js reads `config` at build time, so it has to stay an inline `export const`.
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};

export default proxy;
