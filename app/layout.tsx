import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Social Surge',
  description: 'Social Surge — Next.js App Router starter',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <nav>
            <a href="/">Home</a> | <a href="/about">About</a> | <a href="/dashboard">Dashboard</a> | <a href="/profile">Profile</a>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
