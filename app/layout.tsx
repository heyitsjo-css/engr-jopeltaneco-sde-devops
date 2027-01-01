import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jopel Taneco | SDE & DevOps Portfolio',
  description:
    'Software Engineer portfolio focused on secure delivery, observability, platform reliability, and internal tooling.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
