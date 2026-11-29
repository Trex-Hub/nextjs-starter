'use client';

import { useQuery } from '@tanstack/react-query';
// ACTIONS
import { getNotes } from '@/actions/note.service';
// LIB
import unwrap from '@/lib/action-result';
// CONSTANTS
import { QUERY_KEYS } from '@/lib/constant';

const useGetNotes = () => {
  const { NOTES } = QUERY_KEYS;

  return useQuery({
    queryKey: [NOTES],
    queryFn: async () => unwrap(await getNotes()),
  });
};

export default useGetNotes;
