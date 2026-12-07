import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import NavLink from '@/components/nav-link';
import NavUser from '@/components/nav-user';
import { Geist } from 'next/font/google';
import './globals.css';

const geist = Geist({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? 'http://localhost:3000'),
  title: { default: 'CampusEvents', template: '%s | CampusEvents' },
  description: 'Club events board for the college.',
};

export default function RootLayout({ children, modal }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={geist.className}>
      <body className="min-h-screen">
        <nav className="border-b border-border">
          <div className="mx-auto flex min-h-14 max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 text-sm sm:gap-x-6 sm:px-6">
            <Link href="/" className="font-semibold tracking-tight">
              CampusEvents
            </Link>
            <div className="order-last flex w-full gap-5 sm:order-none sm:w-auto">
              <Suspense>
                <NavLink href="/events">Events</NavLink>
                <NavLink href="/stats">Stats</NavLink>
              </Suspense>
            </div>
            <div className="ml-auto flex items-center gap-3 sm:gap-4">
              <Suspense>
                <NavUser />
              </Suspense>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">{children}</main>
        {modal}
      </body>
    </html>
  );
}
