import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import { api } from '@/lib/api';
import type { Category } from '@/lib/categories';

export type CategoryStat = { category: Category; events: number; rsvps: number };

// Mongo aggregation on the API side: events + RSVPs per category.
export async function getCategoryStats() {
  'use cache';
  cacheTag('events');
  cacheLife('minutes');
  return api<CategoryStat[]>('/stats/categories');
}
