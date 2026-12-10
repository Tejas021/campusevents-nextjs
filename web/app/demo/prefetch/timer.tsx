'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

// Shared by the demo page and the two target pages. A client-side navigation keeps this module in memory,
// so the target page can read the time of the click.
let clickedAt = 0;

export function TimedLink({ href, prefetch, children }: { href: string; prefetch?: false; children: React.ReactNode }) {
  return (
    <Link href={href} prefetch={prefetch} className="btn" onClick={() => (clickedAt = performance.now())}>
      {children}
    </Link>
  );
}

export function ArrivedIn() {
  const ref = useRef<HTMLParagraphElement>(null);
  // Measured after the page is on screen; written straight into the DOM (no re-render needed).
  useEffect(() => {
    if (clickedAt) ref.current!.textContent = `Arrived in ${Math.round(performance.now() - clickedAt)} ms`;
    clickedAt = 0;
  }, []);
  return (
    <p ref={ref} className="headline text-7xl text-accent">
      Open this page from /demo/prefetch to see the time
    </p>
  );
}
