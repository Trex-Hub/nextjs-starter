const QUERY_KEYS = {
  NOTES: 'notes',
} as const;

const ROUTES = {
  HOME: '/',
  SIGN_IN: '/sign-in',
  SIGN_UP: '/sign-up',
  NOTES: '/notes',
} as const;

const PUBLIC_ROUTES: string[] = [ROUTES.HOME, ROUTES.SIGN_IN, ROUTES.SIGN_UP];

export { QUERY_KEYS, ROUTES, PUBLIC_ROUTES };
