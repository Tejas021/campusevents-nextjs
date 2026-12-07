'use server';

import { redirect } from 'next/navigation';
import { updateTag } from 'next/cache';
import { z } from 'zod';
import { ApiError, send } from '@/lib/api';
import { CATEGORIES } from '@/lib/categories';
import { requireUser } from '@/lib/session';
import type { FormState } from './auth';

const eventSchema = z.object({
  title: z.string().min(3, 'At least 3 characters'),
  description: z.string().min(10, 'At least 10 characters'),
  category: z.enum(CATEGORIES),
  venue: z.string().min(1, 'Required'),
  startsAt: z.string().min(1, 'Pick a date and time'),
  capacity: z.coerce.number().int().min(1, 'At least 1'),
  imageUrl: z.union([z.url(), z.literal('')]),
});

// Create (no id) and edit (id bound in the page) share this action.
export async function saveEvent(id: string | undefined, _prev: FormState, formData: FormData): Promise<FormState> {
  const { token } = await requireUser(); // re-check auth inside the action
  const parsed = eventSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: z.flattenError(parsed.error).fieldErrors };

  // <input type="datetime-local"> has no timezone; we treat it as UTC.
  const body = { ...parsed.data, startsAt: new Date(parsed.data.startsAt + 'Z').toISOString() };

  let saved: { _id: string };
  try {
    saved = id ? await send('PATCH', `/events/${id}`, token, body) : await send('POST', '/events', token, body);
  } catch (e) {
    return { error: e instanceof ApiError ? e.message : 'Could not reach the API' };
  }
  updateTag('events'); // next read of the cached list/detail is fresh
  redirect(`/events/${saved._id}`);
}

export async function deleteEvent(id: string) {
  const { token } = await requireUser();
  await send('DELETE', `/events/${id}`, token);
  updateTag('events');
  redirect('/events');
}

export async function toggleRsvp(id: string) {
  const { token } = await requireUser();
  await send('POST', `/events/${id}/rsvp`, token);
  updateTag('events');
}
