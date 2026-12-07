import { Suspense } from 'react';
import NavLink from '@/components/nav-link';
import { CATEGORIES } from '@/lib/categories';

// Nested layout: wraps every page under /events and stays mounted while you move between them.
export default function EventsLayout({ children }: LayoutProps<'/events'>) {
  return (
    <>
      <h1 className="text-3xl font-bold">Events</h1>
      <div className="my-4 flex gap-4 text-sm">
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
