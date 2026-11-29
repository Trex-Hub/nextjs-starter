import { z } from 'zod';

const noteFormSchema = z.object({
  title: z.string().trim().min(2, 'Title must be at least 2 characters.'),
  body: z.string().trim().max(500, 'Note must not exceed 500 characters.'),
});

type NoteFormValues = z.infer<typeof noteFormSchema>;

export default noteFormSchema;
export type { NoteFormValues };
