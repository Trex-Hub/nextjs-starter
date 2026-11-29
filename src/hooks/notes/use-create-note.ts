'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
// ACTIONS
import { createNote } from '@/actions/note.service';
// LIB
import unwrap from '@/lib/action-result';
// CONSTANTS
import { QUERY_KEYS } from '@/lib/constant';
// TYPES
import type { NoteFormValues } from '@/schema/note';

const useCreateNote = () => {
  const queryClient = useQueryClient();
  const { NOTES } = QUERY_KEYS;

  return useMutation({
    mutationFn: async (values: NoteFormValues) =>
      unwrap(await createNote(values)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [NOTES] });
    },
  });
};

export default useCreateNote;
