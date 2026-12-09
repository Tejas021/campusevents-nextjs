import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { connection } from 'next/server';
import { api, type Event } from '@/lib/api';
import { getEvents } from '@/lib/data/events';
import { getSession } from '@/lib/session';
import OptimisticRsvp from './optimistic-rsvp';

export const metadata: Metadata = { title: 'useOptimistic demo' };

// useOptimistic demo: the RSVP count changes the moment you click, before the server answers.
// Turn on DevTools > Network > Slow 3G to see the gap. Compare with the normal RSVP button on the event page.
export default function OptimisticDemoPage() {
  return (
    <div className="space-y-8">
      <h1 className="headline text-6xl">useOptimistic demo</h1>
      <p className="text-muted">
        Set DevTools → Network → Slow 3G, then click RSVP. The count changes at once; the line below says when the server has answered.
      </p>
      <Suspense fallback={<p className="text-muted">Loading…</p>}>
        <Demo />
      </Suspense>
    </div>
  );
}

async function Demo() {
  await connection();
  const session = await getSession();
  if (!session)
    return (
      <Link href="/login?next=/demo/optimistic" className="btn">
        Log in to try it
      </Link>
    );
  const { events } = await getEvents({});
  const first = events[0];
  if (!first) return <p className="text-muted">No events yet.</p>;
  // Not cached: the real count and whether this user is going, read with their token.
  const event = await api<Event>(`/events/${first._id}`, { headers: { authorization: `Bearer ${session.token}` } });
  return (
    <section className="space-y-4">
      <h2 className="headline text-4xl">{event.title}</h2>
      <OptimisticRsvp id={event._id} count={event.rsvpCount} going={Boolean(event.going)} />
    </section>
  );
}
