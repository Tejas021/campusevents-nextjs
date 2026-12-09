'use client';

import { useOptimistic, useTransition } from 'react';
import { toggleRsvp } from '@/lib/actions/events';

type Rsvp = { count: number; going: boolean };

// useOptimistic shows the expected result at once. When the action finishes, the page re-renders with the
// real count from the server and the optimistic value is dropped (so a failed RSVP snaps back by itself).
export default function OptimisticRsvp({ id, count, going }: { id: string } & Rsvp) {
  const [rsvp, flip] = useOptimistic<Rsvp, void>({ count, going }, (s) => ({ count: s.count + (s.going ? -1 : 1), going: !s.going }));
  const [pending, startTransition] = useTransition();
  return (
    <div className="space-y-4">
      <p className="font-display text-5xl font-extrabold tabular-nums">{rsvp.count} going</p>
      <button
        className={rsvp.going ? 'btn-ink' : 'btn'}
        onClick={() =>
          startTransition(async () => {
            flip(); // show the new count now
            await toggleRsvp(id); // then ask the server
          })
        }
      >
        {rsvp.going ? 'Cancel RSVP' : 'RSVP'}
      </button>
      <p className="label text-muted">{pending ? 'Server is still working…' : 'Server agrees'}</p>
    </div>
  );
}
