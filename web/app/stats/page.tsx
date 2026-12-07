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
      <h1 className="headline mb-10 border-b-[3px] border-foreground pb-4 text-7xl sm:text-8xl">Stats</h1>
      <h2 className="label mb-3 text-muted">Events and RSVPs per category</h2>
      <Suspense fallback={<p className="py-8 text-muted">Loading stats…</p>}>
        <CategoryStats />
      </Suspense>
      <h2 className="label mb-3 mt-16 text-muted">Coming up next</h2>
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
    <table className="w-full text-left">
      <thead className="label border-b border-foreground text-muted">
        <tr>
          <th className="pb-2 font-medium">Category</th>
          <th className="pb-2 pl-4 text-right font-medium">Events</th>
          <th className="pb-2 pl-4 text-right font-medium">RSVPs</th>
          <th className="w-2/5 pb-2 sm:w-1/2">
            <span className="sr-only">RSVPs chart</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {stats.map((s) => (
          <tr key={s.category} className="border-b border-border">
            <td className="headline py-4 text-3xl sm:text-4xl">{s.category}</td>
            <td className="py-4 text-right tabular-nums text-muted">{s.events}</td>
            <td className="py-4 text-right font-display text-3xl font-extrabold tabular-nums">{s.rsvps}</td>
            <td className="py-4 pl-6 sm:pl-10">
              <div className={`h-4 ${s.rsvps === max ? 'bg-accent' : 'bg-foreground'}`} style={{ width: `${(s.rsvps / max) * 100}%` }} />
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
    <ul className="divide-y divide-border border-t-[3px] border-b border-t-foreground border-b-border">
      {events.slice(0, 2).map((e) => (
        <EventCard key={e._id} event={e} />
      ))}
    </ul>
  );
}
