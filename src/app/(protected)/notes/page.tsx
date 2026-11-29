import type { Metadata } from 'next';
import { Suspense } from 'react';
// MOLECULES
import SignOutButton from '@/components/molecules/sign-out-button';
// ORGANISMS
import NoteForm from '@/components/organisms/note-form/note-form';
import NotesTable from '@/components/organisms/notes-table/notes-table';
import NotesTableLoader from '@/components/organisms/notes-table/notes-table-loader';

const metadata: Metadata = {
  title: 'Notes',
};

const Notes = () => {
  return (
    <main className='mx-auto flex w-full max-w-3xl flex-col gap-8 p-6'>
      <div className='flex items-center justify-between'>
        <h1 className='text-2xl font-semibold tracking-tight'>Notes</h1>
        <SignOutButton />
      </div>
      <NoteForm />
      {/* useQueryState reads search params, which needs a Suspense boundary */}
      <Suspense fallback={<NotesTableLoader />}>
        <NotesTable />
      </Suspense>
    </main>
  );
};

export default Notes;
export { metadata };
