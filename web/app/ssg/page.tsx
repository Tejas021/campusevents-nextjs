import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { api, type EventPage } from "@/lib/api";

export const metadata: Metadata = { title: "SSG demo" };

// SSG demo: no cookies, headers, searchParams or connection(), and cacheLife('max') with no cacheTag,
// so `next build` runs this once, bakes the HTML into .next, and `next start` serves that file forever.
// Proof: the API logs a call during the build and never again; "Built at" never changes until the next build.
async function getBuildTimeEvents() {
  "use cache";
  cacheLife("max");
  const builtAt = new Date().toISOString(); // allowed inside 'use cache': it records when the cache was filled
  try {
    // The API pages results (9 per page), so fetch page 1, then every other page in parallel.
    const first = await api<EventPage>("/events");
    const rest = await Promise.all(
      Array.from({ length: first.pages - 1 }, (_, i) =>
        api<EventPage>(`/events?page=${i + 2}`),
      ),
    );
    const events = [first, ...rest].flatMap((p) => p.events);
    return { builtAt, events, total: first.total, apiDown: false };
  } catch {
    return { builtAt, events: [], total: 0, apiDown: true }; // keeps `next build` working when no API is running
  }
}

export default async function SsgDemoPage() {
  const { builtAt, events, total, apiDown } = await getBuildTimeEvents();
  return (
    <div className="space-y-6">
      <h1 className="headline text-6xl">SSG demo</h1>
      <p className="text-muted">
        Built at{" "}
        <time
          dateTime={builtAt}
          className="font-medium text-foreground tabular-nums"
        >
          {builtAt}
        </time>
        . Reload as often as you like: this time and the list only change after
        the next <code>npm run build</code>.
      </p>
      {apiDown ? (
        <p>
          The API was not running during the build, so this page was built with
          no events.
        </p>
      ) : (
        <ul className="divide-y divide-border border-y border-border">
          {events.map((e) => (
            <li key={e._id} className="py-3">
              {e.title}
            </li>
          ))}
          <li className="py-3 text-sm text-muted">
            {total} events in total at build time
          </li>
        </ul>
      )}
    </div>
  );
}
