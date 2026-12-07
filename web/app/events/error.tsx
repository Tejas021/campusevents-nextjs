'use client'; // error boundaries must be Client Components

export default function EventsError({ error, retry }: { error: Error; retry: () => void }) {
  return (
    <div role="alert" className="py-10">
      <h2 className="text-xl font-semibold tracking-tight">Something went wrong</h2>
      <p className="mt-2 max-w-prose text-sm text-muted">{error.message}</p>
      <button onClick={() => retry()} className="mt-6 h-10 cursor-pointer rounded-md border border-border-strong px-4 text-sm font-medium transition-colors hover:bg-surface">
        Try again
      </button>
    </div>
  );
}
