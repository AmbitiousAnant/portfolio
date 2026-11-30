import { ImageResponse } from 'next/og';

export const alt = 'Anant Thakkur | AI/ML Developer & Backend Engineer';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background:
            'radial-gradient(circle at 75% 28%, rgba(101,231,245,0.18), transparent 46%), radial-gradient(circle at 25% 78%, rgba(136,117,255,0.16), transparent 48%), #070912',
          color: '#f5f7ff',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(148,163,184,0.18)',
            paddingBottom: '24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '9999px',
                background: '#22d3ee',
              }}
            />
            <span
              style={{
                fontSize: '18px',
                letterSpacing: '0.22em',
                color: '#93c5fd',
              }}
            >
              ENGINEERING THE INTELLIGENT WEB
            </span>
          </div>
          <span style={{ fontSize: '18px', color: '#94a3b8' }}>
            DELHI NCR, INDIA
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '76px',
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1.02,
            }}
          >
            ANANT THAKKUR.
          </div>
          <div
            style={{
              fontSize: '30px',
              color: '#cbd5e1',
              fontWeight: 500,
            }}
          >
            AI/ML Developer · Python Backend · Agentic AI
          </div>
          <div
            style={{
              fontSize: '21px',
              color: '#94a3b8',
              maxWidth: '880px',
              lineHeight: 1.45,
            }}
          >
            Building practical AI systems, LLM orchestration architectures, and full-stack software products.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(148,163,184,0.18)',
            paddingTop: '24px',
            fontSize: '18px',
            color: '#94a3b8',
          }}
        >
          <span>SENTINEL V4 · PRINT STUDIO · TRINETRA</span>
          <span style={{ color: '#22d3ee' }}>github.com/AmbitiousAnant</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
