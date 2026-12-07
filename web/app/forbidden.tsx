import Link from 'next/link';

// Rendered (HTTP status is still 200: it renders inside <Suspense>, after PPR sent the shell) when a logged-in user opens an edit page for an event they do not own.
export default function Forbidden() {
  return (
    <div className="py-6 sm:py-12">
      <h1 className="headline border-b-[3px] border-foreground pb-5 text-7xl sm:text-9xl">Not allowed</h1>
      <p className="mt-5 text-lg text-muted">Only the organiser can edit this event.</p>
      <Link href="/events" className="btn-ink mt-8">
        Back to events
      </Link>
    </div>
  );
}
