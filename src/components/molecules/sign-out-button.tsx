'use client';

import { useRouter } from 'next/navigation';
// ATOMS
import { Button } from '@/components/atoms/button';
// HOOKS
import useSignOut from '@/hooks/auth/use-sign-out';
// CONSTANTS
import { ROUTES } from '@/lib/constant';
// TOAST
import { toast } from 'sonner';

const SignOutButton = () => {
  const router = useRouter();
  const { mutate: signOut, isPending } = useSignOut();

  const handleSignOut = () => {
    signOut(undefined, {
      onSuccess: () => {
        router.push(ROUTES.SIGN_IN);
      },
      onError: ({ message = 'Failed to sign out' }) => {
        toast.error(message);
      },
    });
  };

  return (
    <Button variant='outline' disabled={isPending} onClick={handleSignOut}>
      {isPending ? 'Signing out...' : 'Sign out'}
    </Button>
  );
};

export default SignOutButton;
