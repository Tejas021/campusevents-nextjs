import Link from 'next/link';

// Rendered when EventDetail calls notFound() (the API returned 404).
export default function EventNotFound() {
  return (
    <div className="py-6">
      <h2 className="text-xl font-semibold tracking-tight">Event not found</h2>
      <p className="mt-2 text-muted">It may have been deleted.</p>
      <Link href="/events" className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border-strong px-4 text-sm font-medium transition-colors hover:bg-surface">
        Back to events
      </Link>
    </div>
  );
}
