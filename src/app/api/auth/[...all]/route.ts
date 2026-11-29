import { toNextJsHandler } from 'better-auth/next-js';
// LIB
import auth from '@/lib/auth';

export const { GET, POST } = toNextJsHandler(auth);
