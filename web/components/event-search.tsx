import Form from 'next/form';
import { CATEGORIES } from '@/lib/categories';

// next/form: a GET form that navigates on the client (no full reload) and puts the fields in the URL.
// It is a Server Component, so searching needs no client JavaScript of our own.
export default function EventSearch({ q = '', category = '' }: { q?: string; category?: string }) {
  return (
    <Form action="/events" className="flex flex-wrap items-end gap-x-6 gap-y-4">
      <input
        name="q"
        defaultValue={q}
        placeholder="Search events…"
        aria-label="Search events"
        className="input min-w-0 basis-full text-lg placeholder:text-muted sm:flex-1 sm:basis-60"
      />
      <select name="category" defaultValue={category} aria-label="Category" className="input flex-1 cursor-pointer capitalize sm:w-48 sm:flex-none">
        <option value="">All categories</option>
        {CATEGORIES.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <button className="btn-ink">Search</button>
    </Form>
  );
}
