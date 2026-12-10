import { ImageResponse } from 'next/og';
import { SITE } from '@/lib/site';

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
// Needed so the static GitHub Pages export can include this image.
export const dynamic = 'force-static';

/** The picture shown when the link is shared: a rust-orange planet rising behind the name. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#000', position: 'relative', color: '#f6f1ea', fontFamily: 'sans-serif' }}>
        <div style={{ position: 'absolute', left: 150, top: 330, width: 900, height: 900, borderRadius: 450, background: 'radial-gradient(circle at 50% 12%, #f08a50, #a8431f 40%, #3a130a 75%)', boxShadow: '0 0 120px rgba(238,106,58,0.5)' }} />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', width: '100%', paddingTop: 110 }}>
          <div style={{ fontSize: 96, letterSpacing: 18, textTransform: 'uppercase' }}>{SITE.name}</div>
          <div style={{ marginTop: 24, fontSize: 28, letterSpacing: 10, textTransform: 'uppercase', color: '#ee6a3a' }}>Launch your business</div>
        </div>
      </div>
    ),
    size,
  );
}
