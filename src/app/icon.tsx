import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#08090B',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '4px',
        }}
      >
        <span style={{ fontSize: '20px', color: '#4F9CF9', fontWeight: 700, fontFamily: 'system-ui' }}>S</span>
      </div>
    ),
    { width: 32, height: 32 }
  );
}
