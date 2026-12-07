import { Suspense } from 'react';
import { connection } from 'next/server';
import { notFound } from 'next/navigation';
import EventCard from '@/components/event-card';
import { getEvents } from '@/lib/data/events';
import { CATEGORIES } from '@/lib/categories';

// A second dynamic segment: /events/category/tech
// generateStaticParams lists the values to prerender at build time; the event list itself still loads at request time.
export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

export default function CategoryPage({ params }: PageProps<'/events/category/[category]'>) {
  return (
    <Suspense fallback={<p className="py-8 text-muted">Loading…</p>}>
      <CategoryEvents params={params} />
    </Suspense>
  );
}

async function CategoryEvents({ params }: { params: PageProps<'/events/category/[category]'>['params'] }) {
  const { category } = await params;
  if (!CATEGORIES.some((c) => c === category)) notFound();
  return (
    <>
      <h2 className="headline text-4xl text-accent sm:text-5xl">{category}</h2>
      <Suspense fallback={<p className="py-8 text-muted">Loading events…</p>}>
        <CategoryList category={category} />
      </Suspense>
    </>
  );
}

async function CategoryList({ category }: { category: string }) {
  await connection(); // keeps the API call out of `next build` (no API is running in docker build)
  const { events } = await getEvents({ category });
  return (
    <ul className="mt-6 divide-y divide-border border-t-[3px] border-b border-t-foreground border-b-border">
      {events.map((event) => (
        <EventCard key={event._id} event={event} />
      ))}
    </ul>
  );
}
