import { timingSafeEqual } from 'node:crypto';
import { revalidateTag } from 'next/cache';
import type { NextRequest } from 'next/server';

// Read per request, not at import: `next build` imports this file with NODE_ENV=production and no secret.
// So production fails closed (every call throws, 500) instead of failing at startup.
function getSecret() {
  const secret = process.env.REVALIDATE_SECRET || 'dev-secret';
  if (process.env.NODE_ENV === 'production' && secret.length < 32)
    throw new Error('REVALIDATE_SECRET must be set (32+ characters) when NODE_ENV=production');
  return secret;
}

const matches = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

// Webhook the Express API could call after changing data behind Next's back.
// 'max' = serve the old data while fresh data is fetched in the background.
export async function POST(request: NextRequest) {
  if (!matches(request.headers.get('x-secret') ?? '', getSecret())) {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }
  revalidateTag('events', 'max');
  return Response.json({ revalidated: true });
}
