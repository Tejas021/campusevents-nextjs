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
        <div className="mt-6 rounded-lg border border-border px-6 py-12 text-center">
          <p className="font-medium">No events match your search.</p>
          <Link href="/events" className="mt-1 inline-block text-sm text-muted underline underline-offset-4 hover:text-foreground">
            Show all events
          </Link>
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </ul>
      )}
      <nav aria-label="Pages" className="mt-8 flex items-center gap-4 text-sm">
        {current > 1 && (
          <Link href={pageHref(current - 1)} className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border-strong px-3 transition-colors hover:bg-surface">
            <ArrowIcon className="size-3.5 rotate-180" />
            Previous
          </Link>
        )}
        <span className="tabular-nums text-muted">
          Page {current} of {pages}
        </span>
        {current < pages && (
          <Link href={pageHref(current + 1)} className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border-strong px-3 transition-colors hover:bg-surface">
            Next
            <ArrowIcon className="size-3.5" />
          </Link>
        )}
      </nav>
    </>
  );
}
