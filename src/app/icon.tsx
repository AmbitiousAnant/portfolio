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
          background: 'linear-gradient(135deg, #030508 0%, #0b1426 100%)',
          border: '2px solid rgba(34, 211, 238, 0.55)',
          borderRadius: '14px',
          color: '#f8fafc',
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: '-0.04em',
          fontFamily: 'sans-serif',
        }}
      >
        <span style={{ color: '#f8fafc' }}>A</span>
        <span style={{ color: '#22d3ee' }}>T</span>
      </div>
    ),
    {
      ...size,
    }
  );
}
