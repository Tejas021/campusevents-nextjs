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
    <div className="flex items-center gap-5">
      <div aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full border border-border bg-surface text-xl font-medium">
        {session.name.slice(0, 1)}
      </div>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Hi, {session.name}</h1>
        <p className="mt-1 text-sm text-muted">You are logged in. Your JWT lives in an httpOnly cookie.</p>
      </div>
    </div>
  );
}
