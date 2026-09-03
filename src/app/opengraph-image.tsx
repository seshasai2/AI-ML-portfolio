import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#08090B',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px',
          fontFamily: 'system-ui',
        }}
      >
        <div style={{ display: 'flex', marginBottom: '16px' }}>
          <div style={{ width: '48px', height: '3px', background: '#4F9CF9' }} />
        </div>
        <p style={{ fontSize: '28px', color: '#9BA1AC', margin: '0 0 16px', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          SESHASAI
        </p>
        <h1 style={{ fontSize: '52px', color: '#E8EAED', margin: '0 0 24px', fontWeight: 700, lineHeight: 1.1, maxWidth: '800px' }}>
          AI Infrastructure Engineer
        </h1>
        <p style={{ fontSize: '24px', color: '#9BA1AC', margin: 0, maxWidth: '700px' }}>
          Building the control planes that make AI systems observable, governable, and economical.
        </p>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
