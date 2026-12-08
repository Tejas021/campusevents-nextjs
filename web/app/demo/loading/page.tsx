import type { Metadata } from "next";
import { connection } from "next/server";
import { api, type EventPage } from "@/lib/api";

export const metadata: Metadata = { title: "loading.tsx demo" };

// loading.tsx demo: this page awaits at the top level and has no <Suspense> of its own,
// so the whole page is pending and Next.js shows ./loading.tsx until it is done.
export default async function LoadingDemoPage() {
  await connection(); // render per request, never prerendered: you see the loader every time
  await new Promise((r) => setTimeout(r, 2500)); // pretend the API is slow
  const { events } = await api<EventPage>("/events");
  return (
    <div className="space-y-6">
      <h1 className="headline text-6xl">loading.tsx demo</h1>
      <p className="text-muted">
        You waited 2.5 seconds for this page. The skeleton you saw came from{" "}
        <code>app/demo/loading/loading.tsx</code>. Reload, or click the link again, to see it once more.
      </p>
      <ul className="divide-y divide-border border-y border-border">
        {events.map((e) => (
          <li key={e._id} className="py-3">
            {e.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
