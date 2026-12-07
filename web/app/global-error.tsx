'use client';

import './globals.css'; // this replaces the root layout, so it loads the styles itself

// Catches errors in the root layout itself, so it must render its own <html> and <body>.
export default function GlobalError({ retry }: { error: Error; retry: () => void }) {
  return (
    <html lang="en">
      <body className="grid min-h-screen place-items-center p-8 font-sans">
        <div className="text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Something went badly wrong</h1>
          <button onClick={() => retry()} className="mt-6 cursor-pointer inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border-strong px-4 text-sm font-medium transition-colors hover:bg-surface">
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
