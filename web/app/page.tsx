import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { CATEGORIES } from "@/lib/categories";

// Fully static: no data, no request APIs.
export default function Home() {
  return (
    <>
      <section className="grid gap-x-12 gap-y-8 border-b-[3px] border-foreground pb-10 lg:grid-cols-[1fr_17rem] lg:items-end">
        <h1 className="headline text-[clamp(4rem,13vw,8.5rem)]">
          What&apos;s on <span className="text-accent">at campus?</span>
        </h1>
        <div className="max-w-sm lg:border-l lg:border-border lg:pl-6">
          <p className="text-lg leading-snug">
            Find tech talks, cultural nights, sports and workshops run by
            student clubs.
          </p>
          <Link href="/events" className="btn mt-6">
            Browse events
            <ArrowIcon className="size-4" />
          </Link>
        </div>
      </section>
      <nav aria-label="Categories" className="mt-10 sm:mt-14">
        <h2 className="label text-muted">Browse by category</h2>
        <ul className="mt-3 grid border-t border-foreground sm:grid-cols-2">
          {CATEGORIES.map((c) => (
            <li
              key={c}
              className="border-b border-border sm:odd:border-r sm:odd:pr-8 sm:even:pl-8"
            >
              <Link
                href={`/events/category/${c}`}
                className="group flex items-center justify-between py-5"
              >
                <span className="headline text-5xl transition-colors group-hover:text-accent sm:text-6xl">
                  {c}
                </span>
                <ArrowIcon className="size-6 text-muted group-hover:text-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
