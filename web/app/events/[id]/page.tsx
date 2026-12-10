import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { after, connection } from "next/server";
import { deleteEvent, toggleRsvp } from "@/lib/actions/events";
import ActionForm from "@/components/action-form";
import LiveGoing from "@/components/live-going";
import SubmitButton from "@/components/submit-button";
import {
  CapacityMeter,
  CategoryLabel,
  DatePlate,
  formatDate,
} from "@/components/event-card";
import { CheckIcon } from "@/components/icons";
import { api, type Event } from "@/lib/api";
import { logView } from "@/lib/analytics";
import { getEvent } from "@/lib/data/events";
import { getSession } from "@/lib/session";

// Title + Open Graph tags for sharing. getEvent() is cached, so this adds no extra API call.
export async function generateMetadata({
  params,
}: PageProps<"/events/[id]">): Promise<Metadata> {
  const event = await getEvent((await params).id);
  if (!event) return { title: "Event not found" };
  const description = event.description.slice(0, 150);
  return {
    title: event.title,
    description,
    openGraph: { title: event.title, description },
  }; // the image comes from opengraph-image.tsx
}

export default function EventPage({ params }: PageProps<"/events/[id]">) {
  return (
    <Suspense fallback={<p className="py-8 text-muted">Loading event h…</p>}>
      <EventDetail params={params} />
    </Suspense>
  );
}

async function EventDetail({
  params,
}: {
  params: PageProps<"/events/[id]">["params"];
}) {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) notFound();

  return (
    <article className="grid gap-10 lg:grid-cols-[1fr_19rem] lg:gap-x-14">
      <Suspense>
        <LogView id={id} />
      </Suspense>
      <header className="flex items-end gap-5 border-b-[3px] border-foreground pb-6 sm:gap-8 lg:col-start-1">
        <div className="text-accent">
          <DatePlate iso={event.startsAt} className="text-8xl sm:text-9xl" />
        </div>
        <h1 className="headline min-w-0 flex-1 text-5xl sm:text-7xl">
          {event.title}
        </h1>
      </header>
      <div className="lg:col-start-1">
        {event.imageUrl && (
          <Image
            src={event.imageUrl}
            alt={event.title}
            width={800}
            height={400}
            preload
            className="aspect-[2/1] w-full bg-surface object-cover contrast-125 grayscale mix-blend-multiply dark:opacity-85 dark:mix-blend-normal"
          />
        )}
        <p className="mt-8 max-w-prose text-lg leading-relaxed">
          {event.description}
        </p>
      </div>
      {/* When, where, who and how full, with the actions underneath. On phones it comes right after the title. */}
      <aside className="order-first row-start-2 self-start lg:sticky lg:top-8 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <div className="mb-4">
          <CategoryLabel category={event.category} />
        </div>
        <dl className="divide-y divide-border border-t-[3px] border-b border-t-foreground border-b-border text-sm">
          <div className="flex justify-between gap-4 py-3">
            <dt className="label pt-0.5 text-muted">When</dt>
            <dd className="text-right tabular-nums">
              {formatDate(event.startsAt)}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="label pt-0.5 text-muted">Where</dt>
            <dd className="text-right">{event.venue}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="label pt-0.5 text-muted">Organiser</dt>
            <dd className="text-right">{event.createdBy.name}</dd>
          </div>
        </dl>
        <p className="mt-6 font-display text-2xl font-extrabold uppercase tabular-nums">
          <LiveGoing id={event._id} initial={event.rsvpCount} capacity={event.capacity} />
        </p>
        <div className="mt-2">
          <CapacityMeter going={event.rsvpCount} capacity={event.capacity} />
        </div>
        {/* The event above is cached; what the viewer can do depends on their cookie, so it streams in. */}
        <div className="mt-6">
          <Suspense>
            <Actions event={event} />
          </Suspense>
        </div>
      </aside>
    </article>
  );
}

// after() runs once the response is sent, so logging never slows the page down. Request data (headers) is read
// before after() and passed in. It lives in its own component so the call never shares an async context with other request reads.
async function LogView({ id }: { id: string }) {
  await connection(); // only a real request logs a view, never a prerender pass
  const userAgent = (await headers()).get("user-agent");
  after(() => logView(id, userAgent));
  return null;
}

async function Actions({ event }: { event: Event }) {
  const session = await getSession();
  if (!session)
    return (
      <Link href={`/login?next=/events/${event._id}`} className="btn w-full">
        Log in to RSVP
      </Link>
    );

  // The cached event is the same for everyone, so ask the API (with the token) whether this viewer is going.
  const { going } = await api<Event>(`/events/${event._id}`, {
    headers: { authorization: `Bearer ${session.token}` },
  });
  return (
    <div className="space-y-3">
      {going && (
        <p className="label flex items-center gap-1.5 text-foreground">
          <CheckIcon className="size-4 text-accent" />
          You&apos;re going
        </p>
      )}
      <ActionForm action={toggleRsvp.bind(null, event._id)}>
        <SubmitButton className={`w-full ${going ? "btn-ink" : "btn"}`}>
          {going ? "Cancel RSVP" : "RSVP"}
        </SubmitButton>
      </ActionForm>
      {event.createdBy._id === session.userId && (
        <div className="flex gap-2 pt-3">
          <Link href={`/events/${event._id}/edit`} className="btn-ink flex-1">
            Edit
          </Link>
          <div className="flex-1">
            <ActionForm action={deleteEvent.bind(null, event._id)}>
              <SubmitButton className="btn-ink w-full border-danger! text-danger hover:bg-danger! hover:text-background!">
                Delete
              </SubmitButton>
            </ActionForm>
          </div>
        </div>
      )}
    </div>
  );
}
