import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';

import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: 'Next.js App Starter',
  description: 'Bootstrapped Next.js 14 project with TypeScript and Tailwind CSS'
};

const RootLayout = ({ children }: Readonly<{ children: ReactNode }>) => (
  <html lang="en" className="dark" suppressHydrationWarning>
    <body
      className={`${inter.variable} font-sans bg-slate-950 text-slate-100 antialiased min-h-screen`}
    >
      {children}
    </body>
  </html>
);

export default RootLayout;
