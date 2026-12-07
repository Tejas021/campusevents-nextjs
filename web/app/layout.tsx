import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import NavLink from '@/components/nav-link';
import NavUser from '@/components/nav-user';
import { Geist } from 'next/font/google';
import './globals.css';

const geist = Geist({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: { default: 'CampusEvents', template: '%s | CampusEvents' },
  description: 'Club events board for the college.',
};

export default function RootLayout({ children, modal }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={geist.className}>
      <body className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <nav className="flex gap-6 border-b px-6 py-4">
          <Link href="/" className="font-bold">
            CampusEvents
          </Link>
          <Suspense>
            <NavLink href="/events">Events</NavLink>
            <NavLink href="/stats">Stats</NavLink>
          </Suspense>
          <div className="ml-auto flex gap-6">
            <Suspense>
              <NavUser />
            </Suspense>
          </div>
        </nav>
        <main className="mx-auto max-w-4xl px-6 py-8">{children}</main>
        {modal}
      </body>
    </html>
  );
}
