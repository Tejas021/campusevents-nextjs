import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import { api, ApiError, type Event, type EventPage } from '@/lib/api';
import { isId } from '@/lib/validate';

// Reads are cached for hours and tagged 'events'; Server Actions call updateTag('events') after a write.
export async function getEvents(params: { q?: string; category?: string; page?: string }) {
  'use cache';
  cacheTag('events');
  cacheLife('hours');
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value) qs.set(key, value);
  return api<EventPage>(`/events?${qs}`);
}

// Returns null when the event doesn't exist, so pages can call notFound().
export async function getEvent(id: string) {
  'use cache';
  cacheTag('events');
  cacheLife('hours');
  if (!isId(id)) return null;
  try {
    return await api<Event>(`/events/${id}`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}
