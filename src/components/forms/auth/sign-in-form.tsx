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
import useCreateSession from '@/hooks/auth/use-create-session';
// SCHEMA
import signInFormSchema, { type SignInFormValues } from '@/schema/sign-in';
// CONSTANTS
import { ROUTES } from '@/lib/constant';
// TOAST
import { toast } from 'sonner';

const SignInForm = () => {
  const router = useRouter();
  const { mutate: createSession, isPending } = useCreateSession();
  const { NOTES, SIGN_UP } = ROUTES;

  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (values: SignInFormValues) => {
    createSession(values, {
      onSuccess: () => {
        router.push(NOTES);
      },
      onError: ({ message = 'Failed to sign in' }) => {
        toast.error(message);
      },
    });
  };

  return (
    <Card className='w-full max-w-sm'>
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>
          Welcome back. Enter your email and password.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id='sign-in-form' onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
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
                    autoComplete='current-password'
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
            form='sign-in-form'
            className='w-full'
            disabled={isPending}>
            {isPending ? 'Signing in...' : 'Sign in'}
          </Button>
          <p className='text-sm text-muted-foreground'>
            No account yet?{' '}
            <Link href={SIGN_UP} className='underline underline-offset-4'>
              Sign up
            </Link>
          </p>
        </div>
      </CardFooter>
    </Card>
  );
};

export default SignInForm;
