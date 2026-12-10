import Link from 'next/link';
import { ArrivedIn } from './timer';

// A deliberately big page (3,000 rows, a few hundred KB) so the download time is easy to see.
export default function HeavyList({ title }: { title: string }) {
  const rows = Array.from({ length: 3000 }, (_, i) => i + 1);
  return (
    <div className="space-y-6">
      <ArrivedIn />
      <h1 className="headline text-5xl">{title}</h1>
      <Link href="/demo/prefetch" className="label underline">
        ← Back to the prefetch demo
      </Link>
      <ol className="divide-y divide-border border-y border-border text-sm">
        {rows.map((n) => (
          <li key={n} className="py-1">
            Row {n}: a club event with a long description, so this page has plenty of text to download.
          </li>
        ))}
      </ol>
    </div>
  );
}
