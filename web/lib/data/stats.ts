import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import { api } from '@/lib/api';
import { logCache, markMiss } from '@/lib/cache-log';
import type { Category } from '@/lib/categories';

export type CategoryStat = { category: Category; events: number; rsvps: number };

// Mongo aggregation on the API side: events + RSVPs per category.
export function getCategoryStats() {
  return logCache('getCategoryStats', cachedCategoryStats);
}

async function cachedCategoryStats() {
  'use cache';
  cacheTag('events');
  cacheLife('minutes');
  markMiss('getCategoryStats'); // only runs on a cache miss
  return api<CategoryStat[]>('/stats/categories');
}
