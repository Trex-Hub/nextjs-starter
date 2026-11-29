'use client';

import Link from 'next/link';
import { useEffect } from 'react';
// ATOMS
import { Button } from '@/components/atoms/button';
// LIB
import logger from '@/lib/logger';
// CONSTANTS
import { ROUTES } from '@/lib/constant';

interface RootErrorProps {
  error: unknown;
  retry: () => void;
}

const RootError = ({ error, retry }: RootErrorProps) => {
  const { HOME } = ROUTES;

  useEffect(() => {
    logger.error('Failed to render page:', error);
  }, [error]);

  return (
    <main className='flex flex-1 flex-col items-center justify-center gap-6 p-6 text-center'>
      <h1 className='text-4xl font-semibold tracking-tight'>
        Something went wrong
      </h1>
      <p className='max-w-md text-muted-foreground'>
        This page failed to load. Try again, or go back to the home page.
      </p>
      <div className='flex gap-3'>
        <Button onClick={() => retry()}>Try again</Button>
        <Button variant='outline' asChild>
          <Link href={HOME}>Go home</Link>
        </Button>
      </div>
    </main>
  );
};

export default RootError;
