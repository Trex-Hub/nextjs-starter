import { headers } from 'next/headers';
// LIB
import auth from '@/lib/auth';

const getSession = async () =>
  auth.api.getSession({ headers: await headers() });

export default getSession;
