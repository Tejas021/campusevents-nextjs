"use client"; // error boundaries must be Client Components

// Catches errors thrown below it. retry() renders the segment again without a full page reload.
// In production, Server Component errors show a generic message; error.digest matches the server log.
export default function ErrorDemoError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div role="alert" className="space-y-4 py-6">
      <p className="label text-danger">error.tsx is showing</p>
      <h1 className="headline text-6xl text-danger">Something went wrong</h1>
      <p className="text-muted">{error.message}</p>
      {error.digest && <p className="text-sm text-muted">digest: {error.digest}</p>}
      <div className="flex gap-6">
        <button onClick={() => retry()} className="btn-ink">
          Try again
        </button>
        {/* plain <a>: a client navigation to the same path keeps this boundary in its error state */}
        <a href="/demo/error" className="underline decoration-accent decoration-2">
          Back to the working page
        </a>
      </div>
    </div>
  );
}
