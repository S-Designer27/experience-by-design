// Marquee — infinite scrolling band with the four-phase mantra
const Marquee = () => {
  const items = [
    'Discovery & Direction',
    'Design & Experience',
    'Build & Motion',
    'Launch & Validation',
  ];
  // duplicate twice for seamless loop
  const stream = [...items, ...items, ...items, ...items];

  return (
    <section style={{
      borderTop: '1px solid rgba(245,245,240,0.08)',
      borderBottom: '1px solid rgba(245,245,240,0.08)',
      overflow: 'hidden',
      padding: '32px 0',
      background: '#0A0A0A',
    }}>
      <div style={{
        display: 'flex', gap: '64px',
        whiteSpace: 'nowrap',
        animation: 'marquee 38s linear infinite',
        width: 'max-content',
      }}>
        {stream.map((s, i) => (
          <div key={i} style={{
            display: 'inline-flex', alignItems: 'center', gap: '32px',
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em',
            color: i % 2 === 0 ? '#F5F5F0' : 'transparent',
            WebkitTextStroke: i % 2 === 0 ? 'none' : '1px rgba(245,245,240,0.4)',
          }}>
            <span>{s}</span>
            <span style={{ fontSize: '20px', color: '#444340' }}>✦</span>
          </div>
        ))}
      </div>
    </section>
  );
};

Object.assign(window, { Marquee });
