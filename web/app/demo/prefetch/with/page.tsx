import type { Metadata } from 'next';
import HeavyList from '../heavy-list';

export const metadata: Metadata = { title: 'Heavy page (prefetched)' };

export default function WithPrefetchPage() {
  return <HeavyList title="Heavy page, opened with prefetch" />;
}
