'use client';

// ATOMS
import { Button } from '@/components/atoms/button';
// HOOKS
import useDeleteNote from '@/hooks/notes/use-delete-note';
// ICONS
import { Trash2 } from 'lucide-react';
// TOAST
import { toast } from 'sonner';

interface DeleteNoteButtonProps {
  id: string;
}

const DeleteNoteButton = ({ id }: DeleteNoteButtonProps) => {
  const { mutate: deleteNote, isPending } = useDeleteNote();

  const handleDelete = () => {
    deleteNote(id, {
      onSuccess: () => {
        toast.success('Note deleted');
      },
      onError: ({ message = 'Failed to delete note' }) => {
        toast.error(message);
      },
    });
  };

  return (
    <Button
      variant='ghost'
      size='icon'
      aria-label='Delete note'
      disabled={isPending}
      onClick={handleDelete}>
      <Trash2 />
    </Button>
  );
};

export default DeleteNoteButton;
