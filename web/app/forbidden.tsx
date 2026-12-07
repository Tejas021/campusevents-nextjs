import Link from 'next/link';

// Rendered (HTTP status is still 200: it renders inside <Suspense>, after PPR sent the shell) when a logged-in user opens an edit page for an event they do not own.
export default function Forbidden() {
  return (
    <div className="py-10 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Not allowed</h1>
      <p className="mt-2 text-muted">Only the organiser can edit this event.</p>
      <Link href="/events" className="mt-8 inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border-strong px-4 text-sm font-medium transition-colors hover:bg-surface">
        Back to events
      </Link>
    </div>
  );
}
