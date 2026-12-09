import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { api, type EventPage } from "@/lib/api";

export const metadata: Metadata = { title: "Streaming demo" };

// Streaming demo: the heading is sent at once; each <Suspense> section is sent
// later, on its own, when its data is ready. Compare with /demo/loading, where the whole page waits.
export default function StreamingDemoPage() {
  return (
    <div className="space-y-10">
      <h1 className="headline text-6xl">Streaming demo</h1>
      <p className="text-muted">
        This heading came at once. The two sections below arrive one by one.
      </p>
      <Suspense fallback={<p className="label text-accent">Loading the fast section (1 s)…</p>}>
        <Section title="Fast section" ms={1000} />
      </Suspense>
      <Suspense fallback={<p className="label text-accent">Loading the slow section (3 s)…</p>}>
        <Section title="Slow section" ms={3000} />
      </Suspense>
    </div>
  );
}

async function Section({ title, ms }: { title: string; ms: number }) {
  await connection(); // render per request: you see the fallbacks every time
  await new Promise((r) => setTimeout(r, ms)); // pretend the API is slow
  const { events } = await api<EventPage>("/events");
  return (
    <section>
      <h2 className="label mb-3 text-muted">
        {title}: arrived after {ms / 1000} s
      </h2>
      <ul className="divide-y divide-border border-y border-border">
        {events.slice(0, 3).map((e) => (
          <li key={e._id} className="py-3">
            {e.title}
          </li>
        ))}
      </ul>
    </section>
  );
}
