'use client';

import { useMutation } from '@tanstack/react-query';
// ACTIONS
import { createUser } from '@/actions/auth.service';
// LIB
import unwrap from '@/lib/action-result';
// TYPES
import type { SignUpFormValues } from '@/schema/sign-up';

const useCreateUser = () => {
  return useMutation({
    mutationFn: async (values: SignUpFormValues) =>
      unwrap(await createUser(values)),
  });
};

export default useCreateUser;
