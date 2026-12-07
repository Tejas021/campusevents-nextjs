import 'server-only';
import { api, ApiError, type Event, type EventPage } from '@/lib/api';

export function getEvents(params: { q?: string; category?: string; page?: string }) {
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value) qs.set(key, value);
  return api<EventPage>(`/events?${qs}`);
}

// Returns null when the event doesn't exist, so pages can call notFound().
export async function getEvent(id: string) {
  try {
    return await api<Event>(`/events/${id}`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}
