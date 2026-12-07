import Link from 'next/link';
import { logout } from '@/lib/actions/auth';
import SubmitButton from './submit-button';
import { getSession } from '@/lib/session';

// Reads the cookie, so the layout renders this inside <Suspense>.
export default async function NavUser() {
  const session = await getSession();
  if (!session)
    return (
      <>
        <Link href="/login">Log in</Link>
        <Link href="/register">Register</Link>
      </>
    );
  return (
    <>
      <Link href="/events/new">New event</Link>
      <Link href="/me">{session.name}</Link>
      <form action={logout}>
        <SubmitButton>Log out</SubmitButton>
      </form>
    </>
  );
}
