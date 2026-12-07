import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { after } from 'next/server';
import { deleteEvent, toggleRsvp } from '@/lib/actions/events';
import SubmitButton from '@/components/submit-button';
import { formatDate } from '@/components/event-card';
import type { Event } from '@/lib/api';
import { logView } from '@/lib/analytics';
import { getEvent } from '@/lib/data/events';
import { getSession } from '@/lib/session';

// Title + Open Graph tags for sharing. getEvent() is cached, so this adds no extra API call.
export async function generateMetadata({ params }: PageProps<'/events/[id]'>): Promise<Metadata> {
  const event = await getEvent((await params).id);
  if (!event) return { title: 'Event not found' };
  const description = event.description.slice(0, 150);
  return { title: event.title, description, openGraph: { title: event.title, description } }; // the image comes from opengraph-image.tsx
}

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

  // after() runs once the response has been sent, so logging never slows the page down.
  // Request data (headers) must be read before after(), not inside it.
  const userAgent = (await headers()).get('user-agent');
  after(() => logView(id, userAgent));

  return (
    <article className="space-y-3">
      {event.imageUrl && (
        <Image src={event.imageUrl} alt={event.title} width={800} height={400} preload className="h-64 w-full rounded object-cover" />
      )}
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
