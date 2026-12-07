'use client'; // error boundaries must be Client Components

export default function EventsError({ error, retry }: { error: Error; retry: () => void }) {
  return (
    <div role="alert" className="py-10">
      <h2 className="headline border-b-[3px] border-danger pb-4 text-6xl text-danger sm:text-7xl">Something went wrong</h2>
      <p className="mt-4 max-w-prose text-muted">{error.message}</p>
      <button onClick={() => retry()} className="btn-ink mt-6">
        Try again
      </button>
    </div>
  );
}
