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
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', padding: 80, background: '#0a0a0a', color: '#ededed' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, color: '#a1a1a1', textTransform: 'capitalize' }}>
          <div style={{ display: 'flex', width: 10, height: 10, borderRadius: 5, background: '#a1a1a1' }} />
          {event?.category ?? 'CampusEvents'}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ display: 'flex', fontSize: 84, fontWeight: 600, lineHeight: 1.05, letterSpacing: -3 }}>{event?.title ?? 'Event not found'}</div>
          {event && (
            <div style={{ display: 'flex', fontSize: 34, color: '#a1a1a1' }}>
              {formatDate(event.startsAt)} · {event.venue}
            </div>
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #2e2e2e', paddingTop: 32, fontSize: 30 }}>
          <div style={{ display: 'flex', fontWeight: 600 }}>CampusEvents</div>
          {event && <div style={{ display: 'flex', color: '#a1a1a1' }}>{`${event.rsvpCount} / ${event.capacity} going`}</div>}
        </div>
      </div>
    ),
    size,
  );
}
