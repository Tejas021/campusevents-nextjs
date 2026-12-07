import Image from 'next/image';
import Link from 'next/link';
import type { Event } from '@/lib/api';

export function formatDate(iso: string) {
  return new Date(iso).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';
}

// Day over month, set like the date on a flyer. Decorative: the full date is also written out as text.
export function DatePlate({ iso, className = 'text-6xl sm:text-7xl' }: { iso: string; className?: string }) {
  const date = new Date(iso);
  return (
    <div aria-hidden className="shrink-0 leading-none">
      <div className={`headline tabular-nums ${className}`}>{String(date.getUTCDate()).padStart(2, '0')}</div>
      <div className="label mt-1 text-accent">{date.toLocaleString('en-GB', { month: 'short', weekday: 'short', timeZone: 'UTC' })}</div>
    </div>
  );
}

export function CategoryLabel({ category }: { category: string }) {
  return <span className="label inline-block border border-current px-1.5 py-0.5 text-muted">{category}</span>;
}

// A thin bar showing how full the event is.
export function CapacityMeter({ going, capacity }: { going: number; capacity: number }) {
  return (
    <span aria-hidden className="block h-1.5 w-full bg-border">
      <span className="block h-full bg-foreground" style={{ width: `${Math.min(100, (going / Math.max(1, capacity)) * 100)}%` }} />
    </span>
  );
}

// One flyer on the board: a strip ruled off from the next, date on the left, headline big.
export default function EventCard({ event }: { event: Event }) {
  const full = event.rsvpCount >= event.capacity;
  return (
    <li className="group relative grid grid-cols-[4.5rem_1fr] gap-x-4 gap-y-3 py-6 sm:grid-cols-[5.5rem_1fr_10rem] sm:gap-x-6 lg:grid-cols-[5.5rem_1fr_10rem_11rem]">
      <DatePlate iso={event.startsAt} />
      <div className="min-w-0 self-center">
        {/* the next event up gets the lead flyer's headline */}
        <h2 className="headline text-3xl group-first:text-4xl sm:text-[2.75rem] sm:group-first:text-7xl">
          {/* after:inset-0 stretches the link over the whole row, so the row is one big click target */}
          <Link href={`/events/${event._id}`} className="decoration-accent decoration-[3px] underline-offset-4 after:absolute after:inset-0 group-hover:underline">
            {event.title}
          </Link>
        </h2>
        <p className="mt-2 text-sm text-muted">
          {formatDate(event.startsAt)} · <span className="text-foreground">{event.venue}</span>
        </p>
      </div>
      <div className="col-start-2 flex items-center gap-4 self-center sm:col-start-3 sm:block sm:space-y-2 sm:text-right">
        <CategoryLabel category={event.category} />
        <p className={`text-sm tabular-nums ${full ? 'font-semibold text-foreground' : 'text-muted'}`}>
          {event.rsvpCount} / {event.capacity} going
          {full && ' · Full'}
        </p>
      </div>
      <div className="hidden aspect-[4/3] w-44 self-center overflow-hidden bg-surface lg:block">
        {event.imageUrl && (
          <Image
            src={event.imageUrl}
            alt=""
            width={800}
            height={400}
            className="size-full object-cover contrast-125 grayscale mix-blend-multiply transition-[filter] duration-300 group-hover:grayscale-0 dark:opacity-80 dark:mix-blend-normal"
          />
        )}
      </div>
    </li>
  );
}
