import { z } from 'zod';

const signUpFormSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.'),
  email: z.email('Please enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

type SignUpFormValues = z.infer<typeof signUpFormSchema>;

export default signUpFormSchema;
export type { SignUpFormValues };
