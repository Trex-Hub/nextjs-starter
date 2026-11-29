'use client';

import { useMutation } from '@tanstack/react-query';
// ACTIONS
import { createSession } from '@/actions/auth.service';
// LIB
import unwrap from '@/lib/action-result';
// TYPES
import type { SignInFormValues } from '@/schema/sign-in';

const useCreateSession = () => {
  return useMutation({
    mutationFn: async (values: SignInFormValues) =>
      unwrap(await createSession(values)),
  });
};

export default useCreateSession;
