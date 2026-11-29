import { z } from 'zod';

const signInFormSchema = z.object({
  email: z.email('Please enter a valid email address.'),
  password: z.string().min(1, 'Password is required.'),
});

type SignInFormValues = z.infer<typeof signInFormSchema>;

export default signInFormSchema;
export type { SignInFormValues };
