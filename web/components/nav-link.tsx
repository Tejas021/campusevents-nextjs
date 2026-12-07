'use client'; // hooks: usePathname and useLinkStatus only work in the browser

import Link, { useLinkStatus } from 'next/link';
import { usePathname } from 'next/navigation';

// useLinkStatus must be rendered inside a <Link>. The dot has a fixed size so the nav never jumps.
function PendingDot() {
  const { pending } = useLinkStatus();
  return <span aria-hidden className={`ml-1 inline-block size-2 rounded-full ${pending ? 'animate-pulse bg-indigo-500' : ''}`} />;
}

export default function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const active = usePathname().startsWith(href);
  return (
    <Link href={href} className={active ? 'font-semibold underline' : ''}>
      {children}
      <PendingDot />
    </Link>
  );
}
