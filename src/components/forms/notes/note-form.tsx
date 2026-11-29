'use client';

import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
// ATOMS
import { Button } from '@/components/atoms/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/atoms/field';
import { Input } from '@/components/atoms/input';
import { Textarea } from '@/components/atoms/textarea';
// HOOKS
import useCreateNote from '@/hooks/notes/use-create-note';
// SCHEMA
import noteFormSchema, { type NoteFormValues } from '@/schema/note';
// TOAST
import { toast } from 'sonner';

const NoteForm = () => {
  const { mutate: createNote, isPending } = useCreateNote();

  const form = useForm<NoteFormValues>({
    resolver: zodResolver(noteFormSchema),
    defaultValues: {
      title: '',
      body: '',
    },
  });

  const onSubmit = (values: NoteFormValues) => {
    createNote(values, {
      onSuccess: () => {
        form.reset();
        toast.success('Note added');
      },
      onError: ({ message = 'Failed to add note' }) => {
        toast.error(message);
      },
    });
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <Controller
          control={form.control}
          name='title'
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Title</FieldLabel>
              <Input
                {...field}
                id={field.name}
                placeholder='Groceries'
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid ? (
                <FieldError errors={[fieldState.error]} />
              ) : null}
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name='body'
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Note</FieldLabel>
              <Textarea
                {...field}
                id={field.name}
                placeholder='Milk, eggs, coffee'
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid ? (
                <FieldError errors={[fieldState.error]} />
              ) : null}
            </Field>
          )}
        />
        <Button type='submit' className='self-end' disabled={isPending}>
          {isPending ? 'Adding...' : 'Add note'}
        </Button>
      </FieldGroup>
    </form>
  );
};

export default NoteForm;
