import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="py-6 sm:py-12">
      <h1 className="headline border-b-[3px] border-foreground pb-5 text-7xl sm:text-9xl">Not found</h1>
      <p className="mt-5 text-lg text-muted">We couldn&apos;t find that page or event.</p>
      <Link href="/events" className="btn-ink mt-8">
        Back to events
      </Link>
    </div>
  );
}
