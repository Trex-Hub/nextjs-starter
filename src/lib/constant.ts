const QUERY_KEYS = {
  NOTES: 'notes',
} as const;

const ROUTES = {
  HOME: '/',
  SIGN_IN: '/sign-in',
  SIGN_UP: '/sign-up',
  NOTES: '/notes',
} as const;

// Open to everyone.
const PUBLIC_ROUTES: string[] = [ROUTES.HOME];

// Only for signed-out users. Every other route needs a session.
const AUTH_ROUTES: string[] = [ROUTES.SIGN_IN, ROUTES.SIGN_UP];

export { QUERY_KEYS, ROUTES, PUBLIC_ROUTES, AUTH_ROUTES };
