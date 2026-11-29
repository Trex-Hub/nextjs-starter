'use server';

// LIB
import db from '@/lib/db';
import logger from '@/lib/logger';
import getSession from '@/lib/session';
// SCHEMA
import noteFormSchema from '@/schema/note';
// TYPES
import type { ActionResult } from '@/lib/action-result';
import type { NoteFormValues } from '@/schema/note';
import type { Note } from '@/types/note';

const getNotes = async (): Promise<ActionResult<Note[]>> => {
  const { user } = (await getSession()) ?? {};
  if (!user) {
    return { success: false, error: 'You must be signed in' };
  }

  try {
    const { rows } = await db.query<Note>(
      `select id, user_id, title, body, created_at
       from note
       where user_id = $1
       order by created_at desc`,
      [user.id]
    );
    return { success: true, data: rows };
  } catch (error) {
    logger.error('Failed to get notes:', error);
    return { success: false, error: 'Failed to get notes' };
  }
};

const createNote = async (
  values: NoteFormValues
): Promise<ActionResult<Note>> => {
  const { user } = (await getSession()) ?? {};
  if (!user) {
    return { success: false, error: 'You must be signed in' };
  }

  const parsed = noteFormSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: 'Invalid note' };
  }

  const { title, body } = parsed.data;

  try {
    const {
      rows: [note],
    } = await db.query<Note>(
      `insert into note (user_id, title, body)
       values ($1, $2, $3)
       returning id, user_id, title, body, created_at`,
      [user.id, title, body]
    );
    return { success: true, data: note };
  } catch (error) {
    logger.error('Failed to create note:', error);
    return { success: false, error: 'Failed to create note' };
  }
};

const deleteNote = async (id: string): Promise<ActionResult> => {
  if (!id) {
    return { success: false, error: 'Note ID is required' };
  }

  const { user } = (await getSession()) ?? {};
  if (!user) {
    return { success: false, error: 'You must be signed in' };
  }

  try {
    const { rowCount } = await db.query(
      'delete from note where id = $1 and user_id = $2',
      [id, user.id]
    );
    if (!rowCount) {
      return { success: false, error: 'Note not found' };
    }
    return { success: true, data: null };
  } catch (error) {
    logger.error('Failed to delete note:', error);
    return { success: false, error: 'Failed to delete note' };
  }
};

export { getNotes, createNote, deleteNote };
