import { Suspense } from 'react';
import { forbidden, notFound } from 'next/navigation';
import EventForm from '@/components/event-form';
import { saveEvent } from '@/lib/actions/events';
import { getEvent } from '@/lib/data/events';
import { requireUser } from '@/lib/session';

export const metadata = { title: 'Edit event' };

export default function EditEventPage({ params }: PageProps<'/events/[id]/edit'>) {
  return (
    <Suspense fallback={<p className="py-8 text-muted">Loading…</p>}>
      <Editor params={params} />
    </Suspense>
  );
}

async function Editor({ params }: { params: PageProps<'/events/[id]/edit'>['params'] }) {
  const { id } = await params;
  const [session, event] = await Promise.all([requireUser(), getEvent(id)]);
  if (!event) notFound();
  if (event.createdBy._id !== session.userId) forbidden(); // owners only; the API enforces it too

  return (
    <>
      <h1 className="headline mb-10 border-b-[3px] border-foreground pb-4 text-5xl sm:text-6xl">Edit event</h1>
      <EventForm action={saveEvent.bind(null, id)} event={event} />
    </>
  );
}
