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
  const v = state.values; // submitted values win over the saved event, so errors never wipe input

  return (
    <form action={formAction} className="max-w-xl space-y-6">
      <Field label="Title" name="title" defaultValue={v?.title ?? event?.title} errors={errors.title} />
      <label className="block">
        <span className="text-sm font-medium">Description</span>
        <textarea name="description" defaultValue={v?.description ?? event?.description} rows={5} className="mt-1.5 w-full rounded-md border border-border-strong bg-background px-3 py-2 text-base hover:border-muted sm:text-sm" />
        {errors.description?.map((e) => (
          <span key={e} className="mt-1.5 block text-sm text-danger">
            {e}
          </span>
        ))}
      </label>
      <label className="block">
        <span className="text-sm font-medium">Category</span>
        <select name="category" defaultValue={v?.category ?? event?.category} className="mt-1.5 w-full rounded-md border border-border-strong bg-background px-3 text-base capitalize hover:border-muted sm:text-sm h-10">
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Venue" name="venue" defaultValue={v?.venue ?? event?.venue} errors={errors.venue} />
        <Field label="Starts at (UTC)" name="startsAt" type="datetime-local" defaultValue={v?.startsAt ?? event?.startsAt.slice(0, 16)} errors={errors.startsAt} />
      </div>
      <div className="sm:w-1/2 sm:pr-3">
        <Field label="Capacity" name="capacity" type="number" defaultValue={v?.capacity ?? event?.capacity ?? 30} errors={errors.capacity} />
      </div>
      <Field label="Image URL (optional)" name="imageUrl" defaultValue={v?.imageUrl ?? event?.imageUrl} errors={errors.imageUrl} />
      {state.error && <p className="text-sm text-danger">{state.error}</p>}
      <SubmitButton className="h-10 rounded-md bg-accent px-5 text-sm font-medium text-white transition-opacity hover:opacity-90">Save event</SubmitButton>
    </form>
  );
}
