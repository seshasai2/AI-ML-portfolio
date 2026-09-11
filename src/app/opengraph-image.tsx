import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#060708',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ display: 'flex', width: '80px', height: '2px', background: '#c4b59a', marginBottom: '28px' }} />
        <p style={{ fontSize: '18px', color: '#6b7380', letterSpacing: '0.28em', textTransform: 'uppercase', margin: '0 0 20px' }}>
          Dara Seshasai
        </p>
        <h1 style={{ fontSize: '56px', color: '#eef1f4', margin: '0 0 12px', fontWeight: 500, lineHeight: 1.1 }}>
          AI / ML Engineer
        </h1>
        <h2 style={{ fontSize: '40px', color: '#9aa3ad', margin: '0 0 28px', fontWeight: 400 }}>
          Systems Builder
        </h2>
        <p style={{ fontSize: '22px', color: '#9aa3ad', margin: 0, maxWidth: '780px', lineHeight: 1.4 }}>
          Reliability · Security · Inference · Research — with evidence you can inspect.
        </p>
      </div>
    ),
    { ...size }
  );
}
