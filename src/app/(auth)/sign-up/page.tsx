import type { Metadata } from 'next';
// ORGANISMS
import SignUpForm from '@/components/organisms/sign-up-form/sign-up-form';

const metadata: Metadata = {
  title: 'Sign up',
};

const SignUp = () => {
  return <SignUpForm />;
};

export default SignUp;
export { metadata };
