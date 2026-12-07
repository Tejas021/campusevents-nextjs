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
  rsvps: string[];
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
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new ApiError(res.status, body.error ?? `API error ${res.status}`);
  }
  return res.status === 204 ? (undefined as T) : res.json();
}
