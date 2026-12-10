import type { Metadata } from 'next';
import HeavyList from '../heavy-list';

export const metadata: Metadata = { title: 'Heavy page (not prefetched)' };

export default function WithoutPrefetchPage() {
  return <HeavyList title="Heavy page, opened without prefetch" />;
}
