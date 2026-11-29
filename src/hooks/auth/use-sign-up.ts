'use client';

import { useMutation } from '@tanstack/react-query';
// ACTIONS
import { signUp } from '@/actions/auth.service';
// LIB
import unwrap from '@/lib/action-result';
// TYPES
import type { SignUpFormValues } from '@/schema/sign-up';

const useSignUp = () => {
  return useMutation({
    mutationFn: async (values: SignUpFormValues) =>
      unwrap(await signUp(values)),
  });
};

export default useSignUp;
