import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { api, ApiError, type Event, type EventPage } from "@/lib/api";
import { logCache, markMiss } from "@/lib/cache-log";
import { isId } from "@/lib/validate";

type EventQuery = { q?: string; category?: string; page?: string };

// Reads are cached for hours and tagged 'events'; Server Actions call updateTag('events') after a write.
// getEvents/getEvent wrap the cached functions only to log HIT or MISS (see lib/cache-log.ts).
export function getEvents(params: EventQuery) {
  const key = `getEvents ${JSON.stringify(params)}`;
  return logCache(key, () => cachedEvents(params, key));
}

async function cachedEvents(params: EventQuery, key: string) {
  "use cache";
  cacheTag("events");
  cacheLife("hours");
  markMiss(key); // only runs on a cache miss
  const qs = new URLSearchParams();
  for (const [k, value] of Object.entries(params)) if (value) qs.set(k, value);
  return api<EventPage>(`/events?${qs}`);
}

// Returns null when the event doesn't exist, so pages can call notFound().
export async function getEvent(id: string) {
  const key = `getEvent ${id}`;
  // await new Promise((resolve) => setTimeout(resolve, 10000));
  return logCache(key, () => cachedEvent(id, key));
}

async function cachedEvent(id: string, key: string) {
  "use cache";
  cacheTag("events");
  cacheLife("hours");
  markMiss(key); // only runs on a cache miss
  if (!isId(id)) return null;
  try {
    return await api<Event>(`/events/${id}`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}
