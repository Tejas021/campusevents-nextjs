// Skeleton for one event; shown while navigating to /events/[id].
export default function EventLoading() {
  return (
    <div role="status" className="grid gap-10 motion-safe:animate-pulse lg:grid-cols-[1fr_18rem] lg:gap-x-12">
      <span className="sr-only">Loading event…</span>
      <div className="space-y-4">
        <div className="h-3 w-16 rounded bg-border" />
        <div className="h-10 w-2/3 rounded-md bg-border" />
        <div className="aspect-[2/1] rounded-lg bg-border" />
      </div>
      <div className="space-y-3">
        <div className="h-32 rounded-md bg-border" />
        <div className="h-10 rounded-md bg-border" />
      </div>
    </div>
  );
}
