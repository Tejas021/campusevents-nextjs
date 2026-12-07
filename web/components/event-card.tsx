import Image from 'next/image';
import Link from 'next/link';
import type { Event } from '@/lib/api';

export function formatDate(iso: string) {
  return new Date(iso).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';
}

// Month over day, like a calendar page. Decorative: the full date is also written out as text.
export function DatePlate({ iso }: { iso: string }) {
  const date = new Date(iso);
  return (
    <div aria-hidden className="w-12 shrink-0 text-center leading-none">
      <div className="text-xs font-medium uppercase tracking-wide text-muted">{date.toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' })}</div>
      <div className="mt-1 text-2xl font-semibold tabular-nums tracking-tight">{date.getUTCDate()}</div>
    </div>
  );
}

export function CategoryLabel({ category }: { category: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm capitalize text-muted">
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {category}
    </span>
  );
}

// A thin bar showing how full the event is.
export function CapacityMeter({ going, capacity }: { going: number; capacity: number }) {
  return (
    <span aria-hidden className="block h-1 w-full overflow-hidden rounded-full bg-border">
      <span className="block h-full rounded-full bg-muted" style={{ width: `${Math.min(100, (going / Math.max(1, capacity)) * 100)}%` }} />
    </span>
  );
}

export default function EventCard({ event }: { event: Event }) {
  const full = event.rsvpCount >= event.capacity;
  return (
    <li className="group relative grid grid-cols-[3rem_1fr] items-center gap-x-4 gap-y-2 py-4 transition-colors hover:bg-surface sm:grid-cols-[3rem_1fr_8rem_6rem] sm:gap-x-6 sm:px-2">
      <DatePlate iso={event.startsAt} />
      <div className="min-w-0">
        <h2 className="font-medium">
          {/* after:inset-0 stretches the link over the whole row, so the row is one big click target */}
          <Link href={`/events/${event._id}`} className="after:absolute after:inset-0">
            {event.title}
          </Link>
        </h2>
        <p className="mt-0.5 truncate text-sm text-muted">
          {formatDate(event.startsAt)} · {event.venue}
        </p>
      </div>
      <div className="col-start-2 space-y-1.5 sm:col-start-3 sm:text-right">
        <div className="flex items-center gap-3 sm:block">
          <CategoryLabel category={event.category} />
          <p className={`text-sm tabular-nums ${full ? 'font-medium text-foreground' : 'text-muted'}`}>
            {event.rsvpCount} / {event.capacity} going
            {full && ' · Full'}
          </p>
        </div>
      </div>
      <div className="hidden aspect-[3/2] w-24 overflow-hidden rounded-md bg-surface sm:block">
        {event.imageUrl && <Image src={event.imageUrl} alt="" width={800} height={400} className="size-full object-cover" />}
      </div>
    </li>
  );
}
