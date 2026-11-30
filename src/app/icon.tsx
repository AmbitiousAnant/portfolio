import { ImageResponse } from 'next/og';

export const size = {
  width: 64,
  height: 64,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #070912 0%, #10182a 100%)',
          border: '2px solid rgba(101, 231, 245, 0.55)',
          borderRadius: '14px',
          color: '#f5f7ff',
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: '-0.04em',
          fontFamily: 'sans-serif',
        }}
      >
        <span style={{ color: '#f5f7ff' }}>A</span>
        <span style={{ color: '#65e7f5' }}>T</span>
      </div>
    ),
    {
      ...size,
    }
  );
}
