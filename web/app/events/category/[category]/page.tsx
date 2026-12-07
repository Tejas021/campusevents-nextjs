import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import EventCard from '@/components/event-card';
import { getEvents } from '@/lib/data/events';
import { CATEGORIES } from '@/lib/categories';

// A second dynamic segment: /events/category/tech
export default function CategoryPage({ params }: PageProps<'/events/category/[category]'>) {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <CategoryEvents params={params} />
    </Suspense>
  );
}

async function CategoryEvents({ params }: { params: PageProps<'/events/category/[category]'>['params'] }) {
  const { category } = await params;
  if (!CATEGORIES.some((c) => c === category)) notFound();
  const { events } = await getEvents({ category });

  return (
    <>
      <h2 className="mb-4 text-xl font-semibold capitalize">{category}</h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {events.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </ul>
    </>
  );
}
