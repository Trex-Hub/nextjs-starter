import Link from 'next/link';
// ATOMS
import { Button } from '@/components/atoms/button';
// CONSTANTS
import { ROUTES } from '@/lib/constant';

const Home = () => {
  const { NOTES, SIGN_UP } = ROUTES;

  return (
    <main className='flex flex-1 flex-col items-center justify-center gap-6 p-6 text-center'>
      <h1 className='text-4xl font-semibold tracking-tight'>Next.js Starter</h1>
      <p className='max-w-md text-muted-foreground'>
        Sign up, add a note, and you have exercised every layer of the template:
        proxy, Better Auth, server actions, TanStack Query and TanStack Table.
      </p>
      <div className='flex gap-3'>
        <Button asChild>
          <Link href={NOTES}>Open notes</Link>
        </Button>
        <Button variant='outline' asChild>
          <Link href={SIGN_UP}>Create account</Link>
        </Button>
      </div>
    </main>
  );
};

export default Home;
