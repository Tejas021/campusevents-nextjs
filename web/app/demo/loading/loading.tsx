// Next.js wraps page.tsx in <Suspense fallback={<Loading />}> for you.
// Shown instantly on a link click, and in the first bytes of a full page load.
export default function Loading() {
  return (
    <div role="status" className="space-y-6 motion-safe:animate-pulse">
      <p className="label text-accent">loading.tsx is showing</p>
      <div className="h-14 w-2/3 bg-surface" />
      <ul className="divide-y divide-border border-y border-border">
        {[1, 2, 3, 4, 5].map((n) => (
          <li key={n} className="py-4">
            <div className="h-5 w-1/2 bg-surface" />
          </li>
        ))}
      </ul>
    </div>
  );
}
