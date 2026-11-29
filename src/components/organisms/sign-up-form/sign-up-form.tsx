'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
// ATOMS
import { Button } from '@/components/atoms/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/atoms/card';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/atoms/field';
import { Input } from '@/components/atoms/input';
// HOOKS
import useCreateUser from '@/hooks/auth/use-create-user';
// SCHEMA
import signUpFormSchema, { type SignUpFormValues } from '@/schema/sign-up';
// CONSTANTS
import { ROUTES } from '@/lib/constant';
// TOAST
import { toast } from 'sonner';

const SignUpForm = () => {
  const router = useRouter();
  const { mutate: createUser, isPending } = useCreateUser();
  const { NOTES, SIGN_IN } = ROUTES;

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpFormSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = (values: SignUpFormValues) => {
    createUser(values, {
      onSuccess: () => {
        router.push(NOTES);
      },
      onError: ({ message = 'Failed to sign up' }) => {
        toast.error(message);
      },
    });
  };

  return (
    <Card className='w-full max-w-sm'>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>Enter your details to get started.</CardDescription>
      </CardHeader>
      <CardContent>
        <form id='sign-up-form' onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              control={form.control}
              name='name'
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type='text'
                    autoComplete='name'
                    placeholder='Jane Doe'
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
              name='email'
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type='email'
                    autoComplete='email'
                    placeholder='you@example.com'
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
              name='password'
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type='password'
                    autoComplete='new-password'
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid ? (
                    <FieldError errors={[fieldState.error]} />
                  ) : null}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <div className='flex w-full flex-col items-center gap-3'>
          <Button
            type='submit'
            form='sign-up-form'
            className='w-full'
            disabled={isPending}>
            {isPending ? 'Creating account...' : 'Create account'}
          </Button>
          <p className='text-sm text-muted-foreground'>
            Already have an account?{' '}
            <Link href={SIGN_IN} className='underline underline-offset-4'>
              Sign in
            </Link>
          </p>
        </div>
      </CardFooter>
    </Card>
  );
};

export default SignUpForm;
