'use client'; // error boundaries must be Client Components

export default function EventsError({ error, retry }: { error: Error; retry: () => void }) {
  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Something went wrong</h2>
      <p className="text-zinc-600">{error.message}</p>
      <button onClick={() => retry()} className="rounded bg-indigo-600 px-4 py-2 text-white">
        Try again
      </button>
    </div>
  );
}
