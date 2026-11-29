'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
// ACTIONS
import { deleteSession } from '@/actions/auth.service';
// LIB
import unwrap from '@/lib/action-result';

const useDeleteSession = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => unwrap(await deleteSession()),
    onSuccess: () => {
      queryClient.clear();
    },
  });
};

export default useDeleteSession;
