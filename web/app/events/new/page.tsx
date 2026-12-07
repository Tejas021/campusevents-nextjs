import EventForm from '@/components/event-form';
import { saveEvent } from '@/lib/actions/events';

export const metadata = { title: 'New event' };

export default function NewEventPage() {
  return (
    <>
      <h1 className="headline mb-10 border-b-[3px] border-foreground pb-4 text-5xl sm:text-6xl">New event</h1>
      <EventForm action={saveEvent.bind(null, undefined)} />
    </>
  );
}
