import { Suspense } from "react";
import Link from "next/link";
import NavLink from "@/components/nav-link";
import { CATEGORIES } from "@/lib/categories";

// Nested layout: wraps every page under /events and stays mounted while you move between them.
export default function EventsLayout({ children }: LayoutProps<"/events">) {
  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 bg-red-500">
        <h1 className="headline text-7xl sm:text-8xl">
          <Link href="/events">Events</Link>
        </h1>
        <div className="label flex flex-wrap gap-x-5 gap-y-2 pb-2">
          {/* usePathname() reads the URL, which is only known at request time */}
          <Suspense>
            {CATEGORIES.map((c) => (
              <NavLink key={c} href={`/events/category/${c}`}>
                {c}
              </NavLink>
            ))}
          </Suspense>
        </div>
      </div>
      {children}
    </>
  );
}
