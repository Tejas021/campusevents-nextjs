import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { formatDate } from '@/components/event-card';
import { getEvent } from '@/lib/data/events';

// params is a Promise in Next 16, so it is awaited inside <Suspense> too.
export default function EventPage({ params }: PageProps<'/events/[id]'>) {
  return (
    <Suspense fallback={<p>Loading event…</p>}>
      <EventDetail params={params} />
    </Suspense>
  );
}

async function EventDetail({ params }: { params: PageProps<'/events/[id]'>['params'] }) {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) notFound();

  return (
    <article className="space-y-3">
      <span className="rounded bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-800">{event.category}</span>
      <h1 className="text-3xl font-bold">{event.title}</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        {formatDate(event.startsAt)} · {event.venue} · organised by {event.createdBy.name}
      </p>
      <p>{event.description}</p>
      <p className="font-medium">
        {event.rsvps.length} / {event.capacity} going
      </p>
    </article>
  );
}
