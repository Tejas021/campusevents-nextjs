import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Modal from '@/components/modal';
import { CapacityMeter, CategoryLabel, DatePlate, formatDate } from '@/components/event-card';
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
      <div className="flex items-end gap-5 border-b-[3px] border-foreground pb-4 pr-8">
        <div className="text-accent">
          <DatePlate iso={event.startsAt} />
        </div>
        <h2 id="quick-view-title" className="headline min-w-0 flex-1 text-4xl">
          {event.title}
        </h2>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <CategoryLabel category={event.category} />
        <p className="text-sm tabular-nums text-muted">
          {formatDate(event.startsAt)} · <span className="text-foreground">{event.venue}</span>
        </p>
      </div>
      <p className="mt-4 leading-relaxed">{event.description}</p>
      <div className="mt-5 flex items-center gap-3 text-sm">
        <span className="w-28">
          <CapacityMeter going={event.rsvpCount} capacity={event.capacity} />
        </span>
        <span className="tabular-nums text-muted">
          {event.rsvpCount} / {event.capacity} going
        </span>
      </div>
      <a href={`/events/${id}`} className="btn mt-6">
        Open full page
        <ArrowIcon className="size-4" />
      </a>
    </div>
  );
}
