import type { Metadata } from 'next';
// FORMS
import SignUpForm from '@/components/forms/auth/sign-up-form';

const metadata: Metadata = {
  title: 'Sign up',
};

const SignUp = () => {
  return <SignUpForm />;
};

export default SignUp;
export { metadata };
