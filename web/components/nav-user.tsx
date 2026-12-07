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
        <Link href="/login" className="text-muted transition-colors hover:text-foreground">
          Log in
        </Link>
        <Link href="/register" className="border-2 border-foreground px-2.5 py-1 transition-colors hover:bg-foreground hover:text-background">
          Register
        </Link>
      </>
    );
  return (
    <>
      <Link href="/me" className="text-muted transition-colors hover:text-foreground">
        {session.name}
      </Link>
      <form action={logout} className="flex">
        <SubmitButton className="uppercase tracking-[inherit] text-muted transition-colors hover:text-foreground">Log out</SubmitButton>
      </form>
      <Link href="/events/new" className="border-2 border-foreground px-2.5 py-1 transition-colors hover:bg-foreground hover:text-background">
        New event
      </Link>
    </>
  );
}
