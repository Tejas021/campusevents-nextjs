import 'server-only';

// Stand-in for a real analytics call. It runs after the response is sent (see after() in events/[id]/page.tsx).
export async function logView(eventId: string, userAgent: string | null) {
  console.log(`[analytics] view event=${eventId} ua=${userAgent?.slice(0, 40) ?? 'unknown'}`);
}
