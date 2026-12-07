import Link from 'next/link';

// Fully static: no data, no request APIs.
export default function Home() {
  return (
    <section className="space-y-4">
      <h1 className="text-4xl font-bold">What&apos;s on at campus?</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">Find tech talks, cultural nights, sports and workshops run by student clubs.</p>
      <Link href="/events" className="inline-block rounded bg-indigo-600 px-4 py-2 text-white">
        Browse events
      </Link>
    </section>
  );
}
