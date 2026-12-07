import Link from 'next/link';
import { ArrowIcon } from '@/components/icons';
import { CATEGORIES } from '@/lib/categories';

// Fully static: no data, no request APIs.
export default function Home() {
  return (
    <>
      <section className="max-w-2xl pt-6 sm:pt-16">
        <h1 className="text-5xl font-semibold tracking-tighter text-balance sm:text-6xl">What&apos;s on at campus?</h1>
        <p className="mt-5 text-lg text-muted">Find tech talks, cultural nights, sports and workshops run by student clubs.</p>
        <div className="mt-8">
          <Link href="/events" className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-white transition-opacity hover:opacity-90">
            Browse events
            <ArrowIcon className="size-4" />
          </Link>
        </div>
      </section>
      <nav aria-label="Categories" className="mt-20 sm:mt-28">
        <h2 className="text-sm font-medium text-muted">Browse by category</h2>
        <ul className="mt-4 grid grid-cols-2 border-t border-border sm:grid-cols-4">
          {CATEGORIES.map((c) => (
            <li key={c}>
              <Link href={`/events/category/${c}`} className="group flex items-center justify-between border-b border-border py-4 pr-4 font-medium capitalize sm:border-b-0">
                {c}
                <ArrowIcon className="size-4 text-muted group-hover:text-foreground motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
