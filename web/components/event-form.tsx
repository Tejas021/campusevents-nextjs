'use client';

import { useActionState } from 'react';
import Field from './field';
import SubmitButton from './submit-button';
import { CATEGORIES } from '@/lib/categories';
import type { FormState } from '@/lib/actions/auth';

type Defaults = { title: string; description: string; category: string; venue: string; startsAt: string; capacity: number; imageUrl?: string };

export default function EventForm({
  action,
  event,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  event?: Defaults;
}) {
  const [state, formAction] = useActionState(action, {});
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="max-w-lg space-y-4">
      <Field label="Title" name="title" defaultValue={event?.title} errors={errors.title} />
      <label className="block">
        <span className="text-sm font-medium">Description</span>
        <textarea name="description" defaultValue={event?.description} rows={4} className="mt-1 w-full rounded border px-3 py-2" />
        {errors.description?.map((e) => (
          <span key={e} className="block text-sm text-red-600">
            {e}
          </span>
        ))}
      </label>
      <label className="block">
        <span className="text-sm font-medium">Category</span>
        <select name="category" defaultValue={event?.category} className="mt-1 w-full rounded border px-3 py-2">
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <Field label="Venue" name="venue" defaultValue={event?.venue} errors={errors.venue} />
      <Field label="Starts at (UTC)" name="startsAt" type="datetime-local" defaultValue={event?.startsAt.slice(0, 16)} errors={errors.startsAt} />
      <Field label="Capacity" name="capacity" type="number" defaultValue={event?.capacity ?? 30} errors={errors.capacity} />
      <Field label="Image URL (optional)" name="imageUrl" defaultValue={event?.imageUrl} errors={errors.imageUrl} />
      {state.error && <p className="text-red-600">{state.error}</p>}
      <SubmitButton className="rounded bg-indigo-600 px-4 py-2 text-white">Save event</SubmitButton>
    </form>
  );
}
