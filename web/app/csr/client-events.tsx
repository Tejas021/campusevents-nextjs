"use client";

import { useEffect, useState } from "react";
import type { Event, EventPage } from "@/lib/api"; // types only: erased at build, so server-only code is not bundled

// Public URL of the Express API. Visible to everyone, and the API must allow this site in CORS_ORIGIN.
const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

// Large lists: ask for one page at a time instead of everything at once.
async function fetchPage(n: number): Promise<EventPage> {
  const res = await fetch(`${API}/events?page=${n}`);
  console.log(`[browser → api] GET /events?page=${n} ${res.status}`);
  if (!res.ok) throw new Error(`API answered ${res.status}`);
  return res.json();
}

export default function ClientEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function show(data: EventPage, reset: boolean) {
    setEvents((prev) => (reset ? data.events : [...prev, ...data.events]));
    setPage(data.page);
    setPages(data.pages);
    setTotal(data.total);
    setError("");
  }
  function fail(e: unknown) {
    setError(e instanceof Error ? e.message : "Could not load events");
  }

  // First load. `ignore` drops the answer if the component unmounted (dev Strict Mode runs effects twice).
  useEffect(() => {
    let ignore = false;
    fetchPage(1)
      .then((data) => !ignore && show(data, true))
      .catch((e) => !ignore && fail(e))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, []);

  function loadPage(n: number, reset = false) {
    setLoading(true);
    fetchPage(n)
      .then((data) => show(data, reset))
      .catch(fail)
      .finally(() => setLoading(false));
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <button type="button" onClick={() => loadPage(1, true)} disabled={loading} className="underline decoration-accent decoration-2 disabled:opacity-50">
          Refresh
        </button>
        <span className="text-sm text-muted tabular-nums">
          {events.length} of {total} loaded
        </span>
      </div>
      {error && (
        <p role="alert">
          {error}. Is the API running, and does CORS_ORIGIN allow this site?
        </p>
      )}
      <ul className="divide-y divide-border border-y border-border">
        {events.map((e) => (
          <li key={e._id} className="py-3">
            {e.title}
          </li>
        ))}
      </ul>
      {loading ? (
        <p className="text-muted">Loading…</p>
      ) : (
        page < pages && (
          <button type="button" onClick={() => loadPage(page + 1)} className="underline decoration-accent decoration-2">
            Load more
          </button>
        )
      )}
    </div>
  );
}
