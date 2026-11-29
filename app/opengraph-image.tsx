import { ImageResponse } from 'next/og';

// Static Open Graph image generated at build time by next/og. Next.js wires
// this into the site metadata automatically as the og:image for shared links.
export const alt = 'Sacrament Meeting Planner for Maple Creek 3rd Ward';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#1e3a8a',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 40,
            letterSpacing: 4,
            textTransform: 'uppercase',
            opacity: 0.85,
          }}
        >
          Maple Creek 3rd Ward
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 88,
            fontWeight: 700,
            marginTop: 24,
            padding: '0 80px',
            textAlign: 'center',
          }}
        >
          Sacrament Meeting Planner
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 34,
            marginTop: 28,
            opacity: 0.8,
          }}
        >
          Plan and view sacrament meeting agendas
        </div>
      </div>
    ),
    { ...size },
  );
}
