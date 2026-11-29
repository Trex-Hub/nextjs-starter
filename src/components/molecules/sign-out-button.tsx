'use client';

import { useRouter } from 'next/navigation';
// ATOMS
import { Button } from '@/components/atoms/button';
// HOOKS
import useDeleteSession from '@/hooks/auth/use-delete-session';
// CONSTANTS
import { ROUTES } from '@/lib/constant';
// TOAST
import { toast } from 'sonner';

const SignOutButton = () => {
  const router = useRouter();
  const { mutate: deleteSession, isPending } = useDeleteSession();

  const handleSignOut = () => {
    deleteSession(undefined, {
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
