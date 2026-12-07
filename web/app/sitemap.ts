import type { MetadataRoute } from 'next';
import { connection } from 'next/server';
import { getEvents } from '@/lib/data/events';

const SITE_URL = process.env.SITE_URL ?? 'http://localhost:3000';

// connection() makes this run per request instead of at build time: the API is
// not reachable while `docker build` runs. getEvents() is cached anyway.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const first = await getEvents({});
  const rest = await Promise.all(Array.from({ length: first.pages - 1 }, (_, i) => getEvents({ page: String(i + 2) })));
  const events = [first, ...rest].flatMap((p) => p.events);
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/events` },
    ...events.map((e) => ({ url: `${SITE_URL}/events/${e._id}`, lastModified: e.startsAt })),
  ];
}
