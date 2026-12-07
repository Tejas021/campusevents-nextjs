import { Suspense } from 'react';
import Link from 'next/link';
import NavLink from '@/components/nav-link';
import { CATEGORIES } from '@/lib/categories';

// Nested layout: wraps every page under /events and stays mounted while you move between them.
export default function EventsLayout({ children }: LayoutProps<'/events'>) {
  return (
    <>
      <div className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border pb-3 text-sm capitalize">
        <h1 className="font-semibold">
          <Link href="/events">Events</Link>
        </h1>
        <span aria-hidden className="h-4 w-px bg-border-strong" />
        {/* usePathname() reads the URL, which is only known at request time */}
        <Suspense>
          {CATEGORIES.map((c) => (
            <NavLink key={c} href={`/events/category/${c}`}>
              {c}
            </NavLink>
          ))}
        </Suspense>
      </div>
      {children}
    </>
  );
}
