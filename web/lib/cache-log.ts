import 'server-only';

// Demo logging for 'use cache': prints "[cache] HIT …" or "[cache] MISS …" for each cached read.
// A cached function's body only runs on a miss, so the body calls markMiss(key) and the caller checks for it.
// shortcut: in-process Set, fine for one server and a classroom demo; remove it (or use cacheHandlers metrics) in a real app.
const misses = new Set<string>();

export function markMiss(key: string) {
  misses.add(key);
}

export async function logCache<T>(key: string, read: () => Promise<T>): Promise<T> {
  const result = await read();
  const miss = misses.delete(key);
  console.log(`[cache] ${miss ? 'MISS → called the API' : 'HIT  → no API call'}  ${key}`);
  return result;
}
