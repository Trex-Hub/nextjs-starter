import type { Metadata } from 'next';
import Link from 'next/link';
// ATOMS
import { Button } from '@/components/atoms/button';
// CONSTANTS
import { ROUTES } from '@/lib/constant';

const metadata: Metadata = {
  title: 'Page not found',
};

const RootNotFound = () => {
  const { HOME } = ROUTES;

  return (
    <main className='flex flex-1 flex-col items-center justify-center gap-6 p-6 text-center'>
      <h1 className='text-4xl font-semibold tracking-tight'>Page not found</h1>
      <p className='max-w-md text-muted-foreground'>
        The page you are looking for does not exist or has been moved.
      </p>
      <Button asChild>
        <Link href={HOME}>Go home</Link>
      </Button>
    </main>
  );
};

export default RootNotFound;
export { metadata };
