// Shown while the /events segment loads (instant on client navigation).
export default function Loading() {
  return (
    <div role="status" className="motion-safe:animate-pulse">
      <span className="sr-only">Loading…</span>
      <div className="h-11 max-w-xl border-b-2 border-border" />
      <ul className="mt-8 divide-y divide-border border-t-[3px] border-foreground">
        {[1, 2, 3, 4].map((n) => (
          <li key={n} className="grid grid-cols-[4.5rem_1fr] items-center gap-x-4 py-6 sm:grid-cols-[6.5rem_1fr] sm:gap-x-8">
            <div className="h-16 w-14 bg-surface" />
            <div className="space-y-3">
              <div className="h-8 w-2/3 bg-surface" />
              <div className="h-3 w-1/3 bg-surface" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
