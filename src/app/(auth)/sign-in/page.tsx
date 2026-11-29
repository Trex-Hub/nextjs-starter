import type { Metadata } from 'next';
// ORGANISMS
import SignInForm from '@/components/organisms/sign-in-form/sign-in-form';

const metadata: Metadata = {
  title: 'Sign in',
};

const SignIn = () => {
  return <SignInForm />;
};

export default SignIn;
export { metadata };
