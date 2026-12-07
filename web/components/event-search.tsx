import Form from 'next/form';
import { CATEGORIES } from '@/lib/categories';

// next/form: a GET form that navigates on the client (no full reload) and puts the fields in the URL.
// It is a Server Component, so searching needs no client JavaScript of our own.
export default function EventSearch({ q = '', category = '' }: { q?: string; category?: string }) {
  return (
    <Form action="/events" className="flex flex-wrap gap-2">
      <input name="q" defaultValue={q} placeholder="Search events…" aria-label="Search events" className="rounded border px-3 py-2" />
      <select name="category" defaultValue={category} aria-label="Category" className="rounded border px-3 py-2">
        <option value="">All categories</option>
        {CATEGORIES.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <button className="rounded bg-indigo-600 px-4 py-2 text-white">Search</button>
    </Form>
  );
}
