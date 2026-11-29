'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
// ACTIONS
import { signOut } from '@/actions/auth.service';
// LIB
import unwrap from '@/lib/action-result';

const useSignOut = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => unwrap(await signOut()),
    onSuccess: () => {
      queryClient.clear();
    },
  });
};

export default useSignOut;
