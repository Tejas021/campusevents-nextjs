import Link from 'next/link';

// Rendered when EventDetail calls notFound() (the API returned 404).
export default function EventNotFound() {
  return (
    <div className="space-y-3">
      <h2 className="text-2xl font-bold">Event not found</h2>
      <p>It may have been deleted.</p>
      <Link href="/events" className="underline">
        Back to events
      </Link>
    </div>
  );
}
