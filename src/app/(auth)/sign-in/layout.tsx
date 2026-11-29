import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const metadata: Metadata = {
  title: 'Sign in',
};

const SignInLayout = ({ children }: { children: ReactNode }) => children;

export default SignInLayout;
export { metadata };
