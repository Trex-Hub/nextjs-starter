import { betterAuth } from 'better-auth';
import { nextCookies } from 'better-auth/next-js';
// LIB
import db from '@/lib/db';

const auth = betterAuth({
  database: db,
  emailAndPassword: {
    enabled: true,
  },
  plugins: [nextCookies()],
});

export default auth;
