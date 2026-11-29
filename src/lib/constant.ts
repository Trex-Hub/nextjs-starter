export const QUERY_KEYS = {
  NOTES: 'notes',
} as const;

export const ROUTES = {
  HOME: '/',
  SIGN_IN: '/sign-in',
  SIGN_UP: '/sign-up',
  NOTES: '/notes',
} as const;

export const PUBLIC_ROUTES: string[] = [
  ROUTES.HOME,
  ROUTES.SIGN_IN,
  ROUTES.SIGN_UP,
];
