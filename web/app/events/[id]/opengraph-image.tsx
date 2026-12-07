import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { formatDate } from '@/components/event-card';
import { getEvent } from '@/lib/data/events';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'CampusEvents event';

// Generates the og:image for each event. params is a Promise here too.
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const event = await getEvent((await params).id);
  // Satori needs real TTF files (not next/font), so the two faces live in /assets.
  const [poster, text] = await Promise.all([readFile(join(process.cwd(), 'assets/BigShouldersDisplay-ExtraBold.ttf')), readFile(join(process.cwd(), 'assets/Archivo-Medium.ttf'))]);
  const date = event ? new Date(event.startsAt) : null;
  return new ImageResponse(
    (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', padding: '64px 72px', background: '#f3efe6', color: '#141311', fontFamily: 'Archivo' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '6px solid #141311', paddingBottom: 18, fontSize: 28, textTransform: 'uppercase', letterSpacing: 3 }}>
          <div style={{ display: 'flex', fontFamily: 'Big Shoulders', fontSize: 52, letterSpacing: 0 }}>
            Campus<span style={{ color: '#1f3ec4' }}>Events</span>
          </div>
          <div style={{ display: 'flex', color: '#5c574e' }}>{event?.category ?? ''}</div>
        </div>
        <div style={{ display: 'flex', flex: 1, alignItems: 'center', gap: 56 }}>
          {date && (
            <div style={{ display: 'flex', flexDirection: 'column', color: '#1f3ec4', fontFamily: 'Big Shoulders', lineHeight: 0.85 }}>
              <div style={{ display: 'flex', fontSize: 230 }}>{String(date.getUTCDate()).padStart(2, '0')}</div>
              <div style={{ display: 'flex', fontSize: 64, textTransform: 'uppercase' }}>{date.toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' })}</div>
            </div>
          )}
          <div style={{ display: 'flex', flex: 1, fontFamily: 'Big Shoulders', fontSize: 112, lineHeight: 0.9, textTransform: 'uppercase' }}>{event?.title ?? 'Event not found'}</div>
        </div>
        {event && (
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid #141311', paddingTop: 22, fontSize: 30 }}>
            <div style={{ display: 'flex' }}>
              {formatDate(event.startsAt)} · {event.venue}
            </div>
            <div style={{ display: 'flex', color: '#5c574e' }}>{`${event.rsvpCount} / ${event.capacity} going`}</div>
          </div>
        )}
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Big Shoulders', data: poster, weight: 800 },
        { name: 'Archivo', data: text, weight: 500 },
      ],
    },
  );
}
