'use client'; // hooks: usePathname and useLinkStatus only work in the browser

import Link, { useLinkStatus } from 'next/link';
import { usePathname } from 'next/navigation';

// useLinkStatus must be rendered inside a <Link>. The dot has a fixed size so the nav never jumps.
function PendingDot() {
  const { pending } = useLinkStatus();
  return <span aria-hidden className={`ml-1 inline-block size-1.5 align-middle ${pending ? 'bg-accent motion-safe:animate-pulse' : ''}`} />;
}

export default function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`underline-offset-[6px] transition-colors hover:text-foreground ${active ? 'text-foreground underline decoration-2 decoration-accent' : 'text-muted'}`}
    >
      {children}
      <PendingDot />
    </Link>
  );
}
