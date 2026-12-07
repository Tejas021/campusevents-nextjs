'use server';

import { redirect } from 'next/navigation';
import { updateTag } from 'next/cache';
import { z } from 'zod';
import { ApiError, send } from '@/lib/api';
import { CATEGORIES } from '@/lib/categories';
import { requireUser } from '@/lib/session';
import { isId } from '@/lib/validate';
import type { FormState } from './auth';

const eventSchema = z.object({
  title: z.string().min(3, 'At least 3 characters'),
  description: z.string().min(10, 'At least 10 characters'),
  category: z.enum(CATEGORIES),
  venue: z.string().min(1, 'Required'),
  startsAt: z.iso.datetime({ local: true, error: 'Pick a valid date and time' }),
  capacity: z.coerce.number().int().min(1, 'At least 1'),
  // same host as next.config remotePatterns, or next/image throws when rendering
  imageUrl: z.union([z.url({ protocol: /^https$/, hostname: /^picsum\.photos$/, error: 'Use an https://picsum.photos image' }), z.literal('')]),
});

export type ActionResult = { error?: string };

const BAD_ID = 'Event not found';
const message = (e: unknown) => (e instanceof ApiError ? e.message : 'Could not reach the API'); // 409 "Event is full", 404 gone, ...

// Create (no id) and edit (id bound in the page) share this action.
export async function saveEvent(id: string | undefined, _prev: FormState, formData: FormData): Promise<FormState> {
  const { token } = await requireUser(); // re-check auth inside the action
  const raw = Object.fromEntries(formData) as Record<string, string>;
  if (id !== undefined && !isId(id)) return { error: BAD_ID, values: raw };
  const parsed = eventSchema.safeParse(raw);
  if (!parsed.success) return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values: raw };

  // <input type="datetime-local"> has no timezone; we treat it as UTC.
  const body = { ...parsed.data, startsAt: new Date(parsed.data.startsAt + 'Z').toISOString() };

  let saved: { _id: string };
  try {
    saved = id ? await send('PATCH', `/events/${encodeURIComponent(id)}`, token, body) : await send('POST', '/events', token, body);
  } catch (e) {
    return { error: message(e), values: raw };
  }
  updateTag('events'); // next read of the cached list/detail is fresh
  redirect(`/events/${encodeURIComponent(saved._id)}`);
}

export async function deleteEvent(id: string): Promise<ActionResult> {
  const { token } = await requireUser();
  if (!isId(id)) return { error: BAD_ID };
  try {
    await send('DELETE', `/events/${encodeURIComponent(id)}`, token);
  } catch (e) {
    return { error: message(e) };
  }
  updateTag('events');
  redirect('/events');
}

export async function toggleRsvp(id: string): Promise<ActionResult> {
  const { token } = await requireUser();
  if (!isId(id)) return { error: BAD_ID };
  try {
    await send('POST', `/events/${encodeURIComponent(id)}/rsvp`, token);
  } catch (e) {
    return { error: message(e) };
  }
  updateTag('events');
  return {};
}
