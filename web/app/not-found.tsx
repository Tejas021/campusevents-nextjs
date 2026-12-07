import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">Not found</h1>
      <p>We couldn&apos;t find that page or event.</p>
      <Link href="/events" className="underline">
        Back to events
      </Link>
    </div>
  );
}
