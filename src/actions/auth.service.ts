'use server';

import { headers } from 'next/headers';
import { APIError } from 'better-auth/api';
// LIB
import auth from '@/lib/auth';
import logger from '@/lib/logger';
// SCHEMA
import signInFormSchema from '@/schema/sign-in';
import signUpFormSchema from '@/schema/sign-up';
// TYPES
import type { ActionResult } from '@/lib/action-result';
import type { SignInFormValues } from '@/schema/sign-in';
import type { SignUpFormValues } from '@/schema/sign-up';

const toErrorMessage = (error: unknown, fallback: string) => {
  if (error instanceof APIError) {
    return error.message || fallback;
  }
  logger.error(`${fallback}:`, error);
  return fallback;
};

const createSession = async (
  values: SignInFormValues
): Promise<ActionResult> => {
  const parsed = signInFormSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: 'Invalid email or password' };
  }

  try {
    await auth.api.signInEmail({
      body: parsed.data,
      headers: await headers(),
    });
    return { success: true, data: null };
  } catch (error) {
    return {
      success: false,
      error: toErrorMessage(error, 'Failed to sign in'),
    };
  }
};

const createUser = async (values: SignUpFormValues): Promise<ActionResult> => {
  const parsed = signUpFormSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: 'Invalid sign up details' };
  }

  try {
    await auth.api.signUpEmail({
      body: parsed.data,
      headers: await headers(),
    });
    return { success: true, data: null };
  } catch (error) {
    return {
      success: false,
      error: toErrorMessage(error, 'Failed to sign up'),
    };
  }
};

const deleteSession = async (): Promise<ActionResult> => {
  try {
    await auth.api.signOut({ headers: await headers() });
    return { success: true, data: null };
  } catch (error) {
    return {
      success: false,
      error: toErrorMessage(error, 'Failed to sign out'),
    };
  }
};

export { createSession, createUser, deleteSession };
