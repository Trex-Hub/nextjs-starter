import { createColumnHelper, tableFeatures } from '@tanstack/react-table';
// TYPES
import type { Note } from '@/types/note';
// LOCAL
import DeleteNoteButton from './delete-note-button';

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
