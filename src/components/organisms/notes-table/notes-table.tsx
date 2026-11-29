'use client';

import { type ChangeEvent, useMemo } from 'react';
import { parseAsString, useQueryState } from 'nuqs';
import { useTable } from '@tanstack/react-table';
// ATOMS
import { Input } from '@/components/atoms/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/atoms/table';
// ORGANISMS
import NotesTableColumns, {
  notesTableFeatures,
} from '@/components/organisms/notes-table/notes-table-columns';
import NotesTableLoader from '@/components/organisms/notes-table/notes-table-loader';
// HOOKS
import useGetNotes from '@/hooks/notes/use-get-notes';
// TYPES
import type { Note } from '@/types/note';

// Stable fallback: a new [] on every render would rebuild the table's rows.
const EMPTY_NOTES: Note[] = [];

const NotesTable = () => {
  const [search, setSearch] = useQueryState('q', parseAsString.withDefault(''));
  const {
    data: notes = EMPTY_NOTES,
    isPending,
    isError,
    error,
  } = useGetNotes();

  const filteredNotes = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return notes;
    }
    return notes.filter(({ title, body }) =>
      `${title} ${body}`.toLowerCase().includes(query)
    );
  }, [notes, search]);

  const table = useTable({
    features: notesTableFeatures,
    columns: NotesTableColumns,
    data: filteredNotes,
  });

  const handleSearchChange = ({
    target: { value },
  }: ChangeEvent<HTMLInputElement>) => {
    setSearch(value);
  };

  if (isPending) {
    return <NotesTableLoader />;
  }

  if (isError) {
    return <p className='text-sm text-destructive'>{error.message}</p>;
  }

  return (
    <div className='flex flex-col gap-4'>
      <Input
        placeholder='Search notes...'
        value={search}
        onChange={handleSearchChange}
        className='max-w-sm'
      />
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map(headerGroup => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <TableHead key={header.id}>
                  {header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map(row => (
              <TableRow key={row.id}>
                {row.getAllCells().map(cell => (
                  <TableCell key={cell.id}>
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={NotesTableColumns.length}
                className='h-24 text-center'>
                No Notes.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default NotesTable;
