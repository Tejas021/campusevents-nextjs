import { revalidateTag } from 'next/cache';
import type { NextRequest } from 'next/server';

// Webhook the Express API could call after changing data behind Next's back.
// 'max' = serve the old data while fresh data is fetched in the background.
export async function POST(request: NextRequest) {
  if (request.headers.get('x-secret') !== (process.env.REVALIDATE_SECRET ?? 'dev-secret')) {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }
  revalidateTag('events', 'max');
  return Response.json({ revalidated: true });
}
