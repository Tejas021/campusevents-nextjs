import type { Metadata } from 'next';
import PartyButton from './party-button';

export const metadata: Metadata = { title: 'Lazy loading demo' };

// Lazy loading demo: the page loads without the confetti code. Press the button and it downloads then.
export default function LazyDemoPage() {
  return (
    <div className="space-y-8">
      <h1 className="headline text-6xl">Lazy loading demo</h1>
      <p className="max-w-prose text-muted">
        Open DevTools, Network, filter JS. Nothing for the confetti has loaded yet. Press the button and watch a new file
        arrive.
      </p>
      <PartyButton />
    </div>
  );
}
