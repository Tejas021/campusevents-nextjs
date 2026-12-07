// Skeleton for one event; shown while navigating to /events/[id].
export default function EventLoading() {
  return (
    <div role="status" className="grid gap-10 motion-safe:animate-pulse lg:grid-cols-[1fr_19rem] lg:gap-x-14">
      <span className="sr-only">Loading event…</span>
      <div className="space-y-8">
        <div className="flex items-end gap-6 border-b-[3px] border-foreground pb-6">
          <div className="h-28 w-24 bg-surface" />
          <div className="h-16 flex-1 bg-surface" />
        </div>
        <div className="aspect-[2/1] bg-surface" />
      </div>
      <div className="space-y-4">
        <div className="h-40 border-t-[3px] border-foreground bg-surface" />
        <div className="h-11 bg-surface" />
      </div>
    </div>
  );
}
