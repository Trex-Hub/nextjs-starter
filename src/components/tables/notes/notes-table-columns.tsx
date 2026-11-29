import { createColumnHelper, tableFeatures } from '@tanstack/react-table';
// MOLECULES
import DeleteNoteButton from '@/components/molecules/notes/delete-note-button';
// TYPES
import type { Note } from '@/types/note';

const notesTableFeatures = tableFeatures({});

const helper = createColumnHelper<typeof notesTableFeatures, Note>();

const NotesTableColumns = helper.columns([
  helper.accessor('title', {
    header: 'Title',
  }),
  helper.accessor('body', {
    header: 'Note',
  }),
  helper.accessor('created_at', {
    header: 'Created',
    cell: ({ getValue }) => getValue().toLocaleDateString(),
  }),
  helper.display({
    id: 'actions',
    cell: ({ row }) => <DeleteNoteButton id={row.original.id} />,
  }),
]);

export default NotesTableColumns;
export { notesTableFeatures };
