import { Suspense } from 'react';
import { requireUser } from '@/lib/session';

export const metadata = { title: 'My account' };

export default function MePage() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <Profile />
    </Suspense>
  );
}

async function Profile() {
  const session = await requireUser();
  return (
    <>
      <h1 className="text-3xl font-bold">Hi, {session.name}</h1>
      <p className="mt-2 text-zinc-600">You are logged in. Your JWT lives in an httpOnly cookie.</p>
    </>
  );
}
