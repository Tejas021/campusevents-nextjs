import 'server-only'; // build error if a Client Component ever imports this file

import type { Category } from './categories';

const API_URL = process.env.API_URL ?? 'http://localhost:4000';

export type Event = {
  _id: string;
  title: string;
  description: string;
  category: Category;
  venue: string;
  startsAt: string;
  capacity: number;
  imageUrl?: string;
  createdBy: { _id: string; name: string };
  rsvpCount: number;
  going?: boolean; // only when the request carried a valid token
};

export type EventPage = { events: Event[]; page: number; pages: number; total: number };

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

// Calls the Express API. Runs on the server only, so API_URL is never sent to the browser.
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, init);
  // Server log of every API call. Inside 'use cache' functions it only prints on a cache miss, so you can see caching work.
  // No timing here: Date.now() during prerender triggers Next's "unstable value" error.
  console.log(`[web → api] ${init?.method ?? 'GET'} ${path} ${res.status}`);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new ApiError(res.status, body.error ?? `API error ${res.status}`);
  }
  return res.status === 204 ? (undefined as T) : res.json();
}

// Writes to the API on behalf of the logged-in user (JWT from the session cookie).
export function send<T>(method: string, path: string, token: string, body?: unknown) {
  return api<T>(path, {
    method,
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}
