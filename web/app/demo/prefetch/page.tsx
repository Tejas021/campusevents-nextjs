import type { Metadata } from 'next';
import { TimedLink } from './timer';

export const metadata: Metadata = { title: 'Prefetch demo' };

// Prefetch demo: both buttons open the same heavy page (two URLs, so they do not share a prefetch).
// The first <Link> downloads it in the background as soon as it is on screen. The second has prefetch={false}.
// Prefetch only runs in production: use npm start or the live site, not npm run dev.
export default function PrefetchDemoPage() {
  return (
    <div className="space-y-8">
      <h1 className="headline text-6xl">Prefetch demo</h1>
      <p className="max-w-prose text-muted">
        Both buttons open the same heavy page. Open DevTools, Network, set throttling to Slow 4G, then try each one.
      </p>
      <div className="flex flex-wrap gap-4">
        <TimedLink href="/demo/prefetch/with">With prefetch</TimedLink>
        <TimedLink href="/demo/prefetch/without" prefetch={false}>
          Without prefetch
        </TimedLink>
      </div>
    </div>
  );
}
