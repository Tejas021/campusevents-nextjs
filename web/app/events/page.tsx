import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowIcon } from '@/components/icons';
import EventCard from '@/components/event-card';
import EventSearch from '@/components/event-search';
import { getEvents } from '@/lib/data/events';

export const metadata = { title: 'Events' };

// searchParams is a Promise and is request-time data. With Cache Components it must be
// read inside <Suspense>, so the page passes the Promise down and EventList awaits it.
export default function EventsPage({ searchParams }: PageProps<'/events'>) {
  return (
    <Suspense fallback={<p className="py-8 text-muted">Loading events…</p>}>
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
        <div className="mt-8 border-t-[3px] border-foreground py-14">
          <p className="headline text-4xl sm:text-5xl">No events match your search.</p>
          <Link href="/events" className="mt-4 inline-block text-sm underline decoration-accent decoration-2 hover:text-accent">
            Show all events
          </Link>
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-border border-t-[3px] border-b border-t-foreground border-b-border">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </ul>
      )}
      <nav aria-label="Pages" className="mt-8 flex items-center gap-4">
        {current > 1 && (
          <Link href={pageHref(current - 1)} className="btn-ink">
            <ArrowIcon className="size-3.5 rotate-180" />
            Previous
          </Link>
        )}
        <span className="label tabular-nums text-muted">
          Page {current} of {pages}
        </span>
        {current < pages && (
          <Link href={pageHref(current + 1)} className="btn-ink">
            Next
            <ArrowIcon className="size-3.5" />
          </Link>
        )}
      </nav>
    </>
  );
}
