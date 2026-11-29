'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
// ACTIONS
import { deleteNote } from '@/actions/note.service';
// LIB
import unwrap from '@/lib/action-result';
// CONSTANTS
import { QUERY_KEYS } from '@/lib/constant';

const useDeleteNote = () => {
  const queryClient = useQueryClient();
  const { NOTES } = QUERY_KEYS;

  return useMutation({
    mutationFn: async (id: string) => unwrap(await deleteNote(id)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [NOTES] });
    },
  });
};

export default useDeleteNote;
