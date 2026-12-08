import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { api, type EventPage } from "@/lib/api";

export const metadata: Metadata = { title: "error.tsx demo" };

// error.tsx demo. Two ways to break it:
// 1. Stop the API: the live (uncached) fetch fails, ./error.tsx shows; start the API, click Try again.
// 2. Open ?throw=1: the page throws on purpose (Try again keeps failing until you remove ?throw=1).
export default function ErrorDemoPage({ searchParams }: PageProps<"/demo/error">) {
  return (
    <div className="space-y-6">
      <h1 className="headline text-6xl">error.tsx demo</h1>
      <p className="text-muted">
        This list is fetched live on every request, with no cache. Stop the API and reload, or{" "}
        <Link href="/demo/error?throw=1" className="underline decoration-accent decoration-2">
          throw an error on purpose
        </Link>
        .
      </p>
      <Suspense fallback={<p className="text-muted">Loading…</p>}>
        <LiveEvents searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function LiveEvents({ searchParams }: { searchParams: PageProps<"/demo/error">["searchParams"] }) {
  await connection(); // per request: no cached copy can hide the failure
  const { throw: shouldThrow } = await searchParams;
  if (shouldThrow === "1") throw new Error("Thrown on purpose by /demo/error?throw=1");
  const { events } = await api<EventPage>("/events"); // throws ApiError or a fetch error when the API is down
  return (
    <ul className="divide-y divide-border border-y border-border">
      {events.map((e) => (
        <li key={e._id} className="py-3">
          {e.title}
        </li>
      ))}
    </ul>
  );
}
