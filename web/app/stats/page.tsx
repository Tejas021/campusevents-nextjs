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
      <h1 className="mb-10 text-3xl font-semibold tracking-tight">Stats</h1>
      <h2 className="mb-4 text-sm font-medium text-muted">Events and RSVPs per category</h2>
      <Suspense fallback={<p className="py-8 text-muted">Loading stats…</p>}>
        <CategoryStats />
      </Suspense>
      <h2 className="mb-2 mt-16 text-sm font-medium text-muted">Coming up next</h2>
      <Suspense fallback={<p className="py-8 text-muted">Loading events…</p>}>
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
    <table className="w-full max-w-3xl text-left">
      <thead className="border-b border-border text-xs text-muted">
        <tr>
          <th className="pb-2 font-medium">Category</th>
          <th className="pb-2 text-right font-medium">Events</th>
          <th className="pb-2 text-right font-medium">RSVPs</th>
          <th className="w-2/5 pb-2 sm:w-1/2">
            <span className="sr-only">RSVPs chart</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {stats.map((s) => (
          <tr key={s.category} className="border-b border-border text-sm">
            <td className="py-3 font-medium capitalize">{s.category}</td>
            <td className="py-3 text-right tabular-nums text-muted">{s.events}</td>
            <td className="py-3 text-right tabular-nums">{s.rsvps}</td>
            <td className="py-3 pl-6 sm:pl-10">
              <div className="h-2 rounded-full bg-foreground/80" style={{ width: `${(s.rsvps / max) * 100}%` }} />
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
    <ul className="divide-y divide-border border-y border-border">
      {events.slice(0, 2).map((e) => (
        <EventCard key={e._id} event={e} />
      ))}
    </ul>
  );
}
