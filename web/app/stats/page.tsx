import { Suspense } from 'react';
import { connection } from 'next/server';
import { getCategoryStats } from '@/lib/data/stats';
import { getEvents } from '@/lib/data/events';
import EventCard from '@/components/event-card';

export const metadata = { title: 'Stats' };

// The heading is in the static shell; each section streams in on its own.
// connection() keeps the data out of the build: no API is running during `docker build`.
// At request time getCategoryStats()/getEvents() are still served from the cache.
export default function StatsPage() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Stats</h1>
      <h2 className="mb-2 text-xl font-semibold">Events and RSVPs per category</h2>
      <Suspense fallback={<p>Loading stats…</p>}>
        <CategoryStats />
      </Suspense>
      <h2 className="mb-2 mt-8 text-xl font-semibold">Coming up next</h2>
      <Suspense fallback={<p>Loading events…</p>}>
        <UpcomingEvents />
      </Suspense>
    </>
  );
}

async function CategoryStats() {
  await connection();
  const stats = await getCategoryStats();
  const max = Math.max(1, ...stats.map((s) => s.rsvps));
  return (
    <table className="w-full max-w-lg text-left">
      <thead>
        <tr>
          <th>Category</th>
          <th>Events</th>
          <th>RSVPs</th>
          <th className="w-1/3" />
        </tr>
      </thead>
      <tbody>
        {stats.map((s) => (
          <tr key={s.category}>
            <td className="capitalize">{s.category}</td>
            <td>{s.events}</td>
            <td>{s.rsvps}</td>
            <td>
              <div className="h-3 rounded bg-indigo-500" style={{ width: `${(s.rsvps / max) * 100}%` }} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

async function UpcomingEvents() {
  await connection();
  const { events } = await getEvents({});
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {events.slice(0, 2).map((e) => (
        <EventCard key={e._id} event={e} />
      ))}
    </ul>
  );
}
