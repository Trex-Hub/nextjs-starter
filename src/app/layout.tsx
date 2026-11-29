import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
// ATOMS
import { Toaster } from '@/components/atoms/sonner';
import { TooltipProvider } from '@/components/atoms/tooltip';
// PROVIDERS
import QueryProvider from '@/providers/query-provider';
import ThemeProvider from '@/providers/theme-provider';
// LIB
import { cn } from '@/lib/utils';
// STYLES
import './globals.css';

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const metadata: Metadata = {
  title: {
    template: '%s | Next.js Starter',
    default: 'Next.js Starter',
  },
  description:
    'Next.js starter with Better Auth, TanStack Query and shadcn/ui.',
};

const RootLayout = ({ children }: LayoutProps<'/'>) => {
  return (
    <html
      lang='en'
      className={cn(
        geistSans.variable,
        geistMono.variable,
        'h-full antialiased'
      )}
      suppressHydrationWarning>
      <body className='flex min-h-full flex-col'>
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange>
          <NuqsAdapter>
            <QueryProvider>
              <TooltipProvider>{children}</TooltipProvider>
            </QueryProvider>
          </NuqsAdapter>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
export { metadata };
