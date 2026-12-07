import { ImageResponse } from 'next/og';
import { formatDate } from '@/components/event-card';
import { getEvent } from '@/lib/data/events';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'CampusEvents event';

// Generates the og:image for each event. params is a Promise here too.
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const event = await getEvent((await params).id);
  return new ImageResponse(
    (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 24, width: '100%', height: '100%', padding: 80, background: '#4338ca', color: 'white' }}>
        <div style={{ fontSize: 36, textTransform: 'uppercase' }}>{event?.category ?? 'CampusEvents'}</div>
        <div style={{ fontSize: 80, fontWeight: 700 }}>{event?.title ?? 'Event not found'}</div>
        {event && <div style={{ fontSize: 36 }}>{formatDate(event.startsAt)}</div>}
      </div>
    ),
    size,
  );
}
