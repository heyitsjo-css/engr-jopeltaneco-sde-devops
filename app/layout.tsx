import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jopel Taneco | SDE & DevOps Portfolio',
  description:
    'Software Engineer portfolio focused on secure delivery, observability, platform reliability, and internal tooling.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="studio-header">
          <Link className="studio-brand" href="/"><i>JT</i><span>Jopel Taneco</span></Link>
          <nav className="studio-nav" aria-label="Primary navigation">
            <Link href="/experience">Experience</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/concepts">Concepts</Link>
            <Link href="/walkthroughs">Walkthroughs</Link>
            <Link href="/architecture">Architecture</Link>
            <Link href="/credentials">Credentials</Link>
          </nav>
          <span className="studio-role">Software Engineering · DevSecOps</span>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
      </body>
    </html>
  );
}
