import { Suspense } from 'react';
import { requireUser } from '@/lib/session';

export const metadata = { title: 'My account' };

export default function MePage() {
  return (
    <Suspense fallback={<p className="py-8 text-muted">Loading…</p>}>
      <Profile />
    </Suspense>
  );
}

async function Profile() {
  const session = await requireUser();
  return (
    <div className="flex items-end gap-6 border-b-[3px] border-foreground pb-6 sm:gap-10">
      <div aria-hidden className="headline grid size-24 shrink-0 place-items-center bg-accent pt-2 text-7xl text-on-accent sm:size-36 sm:text-9xl">
        {session.name.slice(0, 1)}
      </div>
      <div className="min-w-0">
        <h1 className="headline text-6xl sm:text-8xl">Hi, {session.name}</h1>
        <p className="mt-3 text-sm text-muted">You are logged in. Your JWT lives in an httpOnly cookie.</p>
      </div>
    </div>
  );
}
