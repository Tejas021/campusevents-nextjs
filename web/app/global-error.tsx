'use client';

// Catches errors in the root layout itself, so it must render its own <html> and <body>.
export default function GlobalError({ retry }: { error: Error; retry: () => void }) {
  return (
    <html lang="en">
      <body className="p-8">
        <h1 className="text-2xl font-bold">Something went badly wrong</h1>
        <button onClick={() => retry()} className="mt-4 rounded bg-indigo-600 px-4 py-2 text-white">
          Try again
        </button>
      </body>
    </html>
  );
}
