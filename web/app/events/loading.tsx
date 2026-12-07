// Shown while the /events segment loads (instant on client navigation).
export default function Loading() {
  return (
    <div role="status" className="motion-safe:animate-pulse">
      <span className="sr-only">Loading…</span>
      <div className="h-10 max-w-xl rounded-md bg-border" />
      <ul className="mt-6 divide-y divide-border">
        {[1, 2, 3, 4].map((n) => (
          <li key={n} className="flex items-center gap-4 py-4 sm:gap-6">
            <div className="h-10 w-12 rounded-md bg-border" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-1/2 rounded bg-border" />
              <div className="h-3 w-1/3 rounded bg-border" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
