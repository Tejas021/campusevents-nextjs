import { api, type Event } from '@/lib/api';

// Server-Sent Events: the browser opens this URL once and the server keeps the line open,
// sending a new "going" count whenever it changes. The browser side is new EventSource(url).
// Each Vercel request may run on a different server, so there is no shared memory to push from:
// we ask the API every 2 s and only send when the number changed.
export async function GET(request: Request, { params }: RouteContext<'/events/[id]/live'>) {
  const { id } = await params;
  const encoder = new TextEncoder();
  let timer: ReturnType<typeof setInterval>;

  const stream = new ReadableStream({
    start(controller) {
      let last = -1;
      const check = async () => {
        try {
          const { rsvpCount } = await api<Event>(`/events/${id}`, { cache: 'no-store' });
          if (rsvpCount !== last) {
            last = rsvpCount;
            controller.enqueue(encoder.encode(`data: ${rsvpCount}\n\n`)); // one SSE message
          }
        } catch {
          // API hiccup: skip this round, the next one tries again
        }
      };
      check();
      timer = setInterval(check, 2000);
      // The tab closed or navigated away: stop asking the API.
      request.signal.addEventListener('abort', () => {
        clearInterval(timer);
        controller.close();
      });
    },
    cancel() {
      clearInterval(timer);
    },
  });

  return new Response(stream, {
    headers: { 'content-type': 'text/event-stream', 'cache-control': 'no-cache, no-transform' },
  });
}
