import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import NavLink from '@/components/nav-link';
import NavUser from '@/components/nav-user';
import { Archivo, Big_Shoulders } from 'next/font/google';
import './globals.css';

// Condensed poster face for headlines and dates, a plain grotesque for reading.
// adjustFontFallback: false because Next has no size-matching data for Big Shoulders and warns without it.
const poster = Big_Shoulders({ subsets: ['latin'], weight: ['700', '800', '900'], variable: '--font-poster', adjustFontFallback: false });
const text = Archivo({ subsets: ['latin'], variable: '--font-text' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? 'http://localhost:3000'),
  title: { default: 'CampusEvents', template: '%s | CampusEvents' },
  description: 'Club events board for the college.',
};

export default function RootLayout({ children, modal }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${poster.variable} ${text.variable}`}>
      <body className="min-h-screen">
        <nav className="border-b-[3px] border-foreground">
          <div className="mx-auto flex max-w-6xl flex-wrap items-end gap-x-6 gap-y-3 px-4 pb-3 pt-5 sm:px-6">
            <Link href="/" className="headline text-3xl leading-none sm:text-4xl">
              Campus<span className="text-accent">Events</span>
            </Link>
            <div className="label order-last flex w-full gap-5 border-t border-border pt-3 sm:order-none sm:w-auto sm:border-0 sm:pt-0">
              <Suspense>
                <NavLink href="/events">Events</NavLink>
                <NavLink href="/stats">Stats</NavLink>
              </Suspense>
            </div>
            <div className="label ml-auto flex items-center gap-4">
              <Suspense>
                <NavUser />
              </Suspense>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">{children}</main>
        {modal}
      </body>
    </html>
  );
}
