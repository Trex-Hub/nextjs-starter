import type { ReactNode } from 'react';

const ProtectedLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main className='flex flex-1 items-center justify-center p-6'>
      {children}
    </main>
  );
};

export default ProtectedLayout;
