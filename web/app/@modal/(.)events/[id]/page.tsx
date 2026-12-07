import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Modal from '@/components/modal';
import { formatDate } from '@/components/event-card';
import { getEvent } from '@/lib/data/events';

// Intercepting route: when you click an event from inside the app, this quick view opens over the
// list. Opening /events/[id] directly (or reloading) still renders the full page.
export default function EventQuickView({ params }: PageProps<'/events/[id]'>) {
  return (
    <Modal>
      <Suspense fallback={<p>Loading…</p>}>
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
    <div className="space-y-2">
      <h2 className="text-2xl font-bold">{event.title}</h2>
      <p className="text-sm text-zinc-600">
        {formatDate(event.startsAt)} · {event.venue}
      </p>
      <p>{event.description}</p>
      <a href={`/events/${id}`} className="inline-block underline">
        Open full page
      </a>
    </div>
  );
}
