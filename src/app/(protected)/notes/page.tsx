import type { Metadata } from 'next';
import { Suspense } from 'react';
// MOLECULES
import SignOutButton from '@/components/molecules/auth/sign-out-button';
// FORMS
import NoteForm from '@/components/forms/notes/note-form';
// TABLES
import NotesTable from '@/components/tables/notes/notes-table';
import NotesTableLoader from '@/components/tables/notes/notes-table-loader';

const metadata: Metadata = {
  title: 'Notes',
};

const Notes = () => {
  return (
    <div className='mx-auto flex w-full max-w-3xl flex-col gap-8'>
      <div className='flex items-center justify-between'>
        <h1 className='text-2xl font-semibold tracking-tight'>Notes</h1>
        <SignOutButton />
      </div>
      <NoteForm />
      {/* useQueryState reads search params, which needs a Suspense boundary */}
      <Suspense fallback={<NotesTableLoader />}>
        <NotesTable />
      </Suspense>
    </div>
  );
};

export default Notes;
export { metadata };
