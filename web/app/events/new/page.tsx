import EventForm from '@/components/event-form';
import { saveEvent } from '@/lib/actions/events';

export const metadata = { title: 'New event' };

export default function NewEventPage() {
  return (
    <>
      <h1 className="mb-8 text-xl font-semibold tracking-tight">New event</h1>
      <EventForm action={saveEvent.bind(null, undefined)} />
    </>
  );
}
