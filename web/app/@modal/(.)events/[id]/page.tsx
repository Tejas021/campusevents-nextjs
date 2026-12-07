import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Modal from '@/components/modal';
import { CapacityMeter, CategoryLabel, formatDate } from '@/components/event-card';
import { ArrowIcon } from '@/components/icons';
import { getEvent } from '@/lib/data/events';

// Intercepting route: when you click an event from inside the app, this quick view opens over the
// list. Opening /events/[id] directly (or reloading) still renders the full page.
export default function EventQuickView({ params }: PageProps<'/events/[id]'>) {
  return (
    <Modal>
      <Suspense fallback={<p className="text-muted">Loading…</p>}>
        <Summary params={params} />
      </Suspense>
    </Modal>
  );
}

async function Summary({ params }: { params: PageProps<'/events/[id]'>['params'] }) {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) notFound();

  return (
    <div>
      <CategoryLabel category={event.category} />
      <h2 id="quick-view-title" className="mt-1.5 pr-8 text-2xl font-semibold tracking-tight">
        {event.title}
      </h2>
      <p className="mt-1 text-sm tabular-nums text-muted">
        {formatDate(event.startsAt)} · {event.venue}
      </p>
      <p className="mt-4 text-sm leading-relaxed">{event.description}</p>
      <div className="mt-5 flex items-center gap-3 text-sm">
        <span className="w-28">
          <CapacityMeter going={event.rsvpCount} capacity={event.capacity} />
        </span>
        <span className="tabular-nums text-muted">
          {event.rsvpCount} / {event.capacity} going
        </span>
      </div>
      <a href={`/events/${id}`} className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-white transition-opacity hover:opacity-90 mt-6">
        Open full page
        <ArrowIcon className="size-4" />
      </a>
    </div>
  );
}
