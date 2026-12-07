import { z } from 'zod';

const idSchema = z.string().regex(/^[a-f\d]{24}$/i); // Mongo ObjectId
export const isId = (id: string) => idSchema.safeParse(id).success;

// Only same-site paths: `/\evil.example` and `//evil.example` parse as another origin and fall back to /events.
export function safeNext(next: string) {
  try {
    const url = new URL(next, 'http://x');
    if (next && url.origin === 'http://x') return url.pathname + url.search;
  } catch {}
  return '/events';
}
