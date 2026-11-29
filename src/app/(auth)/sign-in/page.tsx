import type { Metadata } from 'next';
// FORMS
import SignInForm from '@/components/forms/auth/sign-in-form';

const metadata: Metadata = {
  title: 'Sign in',
};

const SignIn = () => {
  return <SignInForm />;
};

export default SignIn;
export { metadata };
