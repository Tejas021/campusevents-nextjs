import Image from 'next/image';
import Link from 'next/link';
import type { Event } from '@/lib/api';

export function formatDate(iso: string) {
  return new Date(iso).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';
}

export default function EventCard({ event }: { event: Event }) {
  return (
    <li className="rounded-lg border border-zinc-200 p-4 hover:shadow dark:border-zinc-800">
      {event.imageUrl && (
        <Image src={event.imageUrl} alt="" width={800} height={400} className="mb-3 h-32 w-full rounded object-cover" />
      )}
      <span className="rounded bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-800">{event.category}</span>
      <h2 className="mt-2 text-lg font-semibold">
        <Link href={`/events/${event._id}`} className="hover:underline">
          {event.title}
        </Link>
      </h2>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {formatDate(event.startsAt)} · {event.venue}
      </p>
      <p className="mt-1 text-sm">
        {event.rsvps.length} / {event.capacity} going
      </p>
    </li>
  );
}
