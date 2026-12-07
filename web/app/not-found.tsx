import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="py-10 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Not found</h1>
      <p className="mt-2 text-muted">We couldn&apos;t find that page or event.</p>
      <Link href="/events" className="mt-8 inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border-strong px-4 text-sm font-medium transition-colors hover:bg-surface">
        Back to events
      </Link>
    </div>
  );
}
