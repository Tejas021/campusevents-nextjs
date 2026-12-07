import Form from 'next/form';
import { CATEGORIES } from '@/lib/categories';

// next/form: a GET form that navigates on the client (no full reload) and puts the fields in the URL.
// It is a Server Component, so searching needs no client JavaScript of our own.
export default function EventSearch({ q = '', category = '' }: { q?: string; category?: string }) {
  return (
    <Form action="/events" className="flex flex-wrap gap-2">
      <input
        name="q"
        defaultValue={q}
        placeholder="Search events…"
        aria-label="Search events"
        className="h-10 min-w-0 flex-1 basis-60 rounded-md border border-border-strong bg-background px-3 text-base placeholder:text-muted sm:text-sm hover:border-muted"
      />
      <select name="category" defaultValue={category} aria-label="Category" className="h-10 flex-1 rounded-md border border-border-strong bg-background px-3 text-base hover:border-muted sm:flex-none sm:text-sm">
        <option value="">All categories</option>
        {CATEGORIES.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <button className="h-10 cursor-pointer rounded-md border border-border-strong px-4 text-sm font-medium transition-colors hover:bg-surface">Search</button>
    </Form>
  );
}
