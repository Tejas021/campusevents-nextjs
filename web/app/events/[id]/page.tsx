import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { deleteEvent, toggleRsvp } from '@/lib/actions/events';
import SubmitButton from '@/components/submit-button';
import { formatDate } from '@/components/event-card';
import type { Event } from '@/lib/api';
import { getEvent } from '@/lib/data/events';
import { getSession } from '@/lib/session';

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
      {/* The event above is cached; what the viewer can do depends on their cookie, so it streams in. */}
      <Suspense>
        <Actions event={event} />
      </Suspense>
    </article>
  );
}

async function Actions({ event }: { event: Event }) {
  const session = await getSession();
  if (!session) return <Link href={`/login?next=/events/${event._id}`} className="underline">Log in to RSVP</Link>;

  const going = event.rsvps.includes(session.userId);
  return (
    <div className="flex gap-3">
      <form action={toggleRsvp.bind(null, event._id)}>
        <SubmitButton className="rounded bg-indigo-600 px-4 py-2 text-white">{going ? 'Cancel RSVP' : 'RSVP'}</SubmitButton>
      </form>
      {event.createdBy._id === session.userId && (
        <>
          <Link href={`/events/${event._id}/edit`} className="rounded border px-4 py-2">
            Edit
          </Link>
          <form action={deleteEvent.bind(null, event._id)}>
            <SubmitButton className="rounded border border-red-600 px-4 py-2 text-red-600">Delete</SubmitButton>
          </form>
        </>
      )}
    </div>
  );
}
