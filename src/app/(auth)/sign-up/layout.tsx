import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const metadata: Metadata = {
  title: 'Sign up',
};

const SignUpLayout = ({ children }: { children: ReactNode }) => children;

export default SignUpLayout;
export { metadata };
