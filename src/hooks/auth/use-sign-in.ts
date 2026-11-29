'use client';

import { useMutation } from '@tanstack/react-query';
// ACTIONS
import { signIn } from '@/actions/auth.service';
// LIB
import unwrap from '@/lib/action-result';
// TYPES
import type { SignInFormValues } from '@/schema/sign-in';

const useSignIn = () => {
  return useMutation({
    mutationFn: async (values: SignInFormValues) =>
      unwrap(await signIn(values)),
  });
};

export default useSignIn;
