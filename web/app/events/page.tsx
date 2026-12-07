import { Suspense } from 'react';
import Link from 'next/link';
import EventCard from '@/components/event-card';
import EventSearch from '@/components/event-search';
import { getEvents } from '@/lib/data/events';

export const metadata = { title: 'Events' };

// searchParams is a Promise and is request-time data. With Cache Components it must be
// read inside <Suspense>, so the page passes the Promise down and EventList awaits it.
export default function EventsPage({ searchParams }: PageProps<'/events'>) {
  return (
    <Suspense fallback={<p>Loading events…</p>}>
      <EventList searchParams={searchParams} />
    </Suspense>
  );
}

async function EventList({ searchParams }: { searchParams: PageProps<'/events'>['searchParams'] }) {
  const { q = '', category = '', page = '' } = await searchParams;
  const { events, page: current, pages } = await getEvents({ q: String(q), category: String(category), page: String(page) });
  const pageHref = (n: number) => `/events?${new URLSearchParams({ q: String(q), category: String(category), page: String(n) })}`;

  return (
    <>
      <EventSearch q={String(q)} category={String(category)} />
      {events.length === 0 ? (
        <p className="mt-6">No events match your search.</p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </ul>
      )}
      <nav className="mt-6 flex items-center gap-4 text-sm">
        {current > 1 && <Link href={pageHref(current - 1)}>Previous</Link>}
        <span>
          Page {current} of {pages}
        </span>
        {current < pages && <Link href={pageHref(current + 1)}>Next</Link>}
      </nav>
    </>
  );
}
