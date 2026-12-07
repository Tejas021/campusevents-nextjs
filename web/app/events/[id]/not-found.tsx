import Link from 'next/link';

// Rendered when EventDetail calls notFound() (the API returned 404).
export default function EventNotFound() {
  return (
    <div className="py-6">
      <h2 className="headline border-b-[3px] border-foreground pb-4 text-6xl sm:text-7xl">Event not found</h2>
      <p className="mt-4 text-lg text-muted">It may have been deleted.</p>
      <Link href="/events" className="btn-ink mt-6">
        Back to events
      </Link>
    </div>
  );
}
