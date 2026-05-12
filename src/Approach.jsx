// Approach — animated word cycler "Clarity / Emotion / Momentum / Growth / Conversion"
const Approach = () => {
  const words = ['Clarity.', 'Emotion.', 'Momentum.', 'Growth.', 'Conversion.'];
  const [idx, setIdx] = React.useState(0);
  useReveal();

  React.useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <Section id="approach" style={{ background: '#0A0A0A' }}>
      <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '72px' }}>
        <Eyebrow num={3}>Our approach</Eyebrow>

        <h2 style={{
          fontFamily: "'Plus Jakarta Sans',sans-serif",
          fontSize: 'clamp(48px, 7vw, 100px)', fontWeight: 700,
          letterSpacing: '-0.04em', lineHeight: 1.0, color: '#F5F5F0',
          textWrap: 'balance',
        }}>
          We design to make your brand feel{' '}
          <span style={{
            display: 'inline-block', position: 'relative',
            minWidth: '4ch',
            verticalAlign: 'baseline',
          }}>
            <span style={{
              position: 'relative', display: 'inline-block',
              fontFamily: "'Instrument Serif', serif", fontStyle: 'italic',
              fontWeight: 400, color: '#F5F5F0',
              letterSpacing: '-0.02em',
            }}>
              {words.map((w, i) => (
                <span key={i} style={{
                  position: i === idx ? 'relative' : 'absolute',
                  left: 0, top: 0,
                  opacity: i === idx ? 1 : 0,
                  transform: i === idx ? 'translateY(0)' : 'translateY(20%)',
                  transition: 'opacity 600ms cubic-bezier(0.16,1,0.3,1), transform 600ms cubic-bezier(0.16,1,0.3,1)',
                  whiteSpace: 'nowrap',
                  pointerEvents: 'none',
                }}>{w}</span>
              ))}
            </span>
            <span style={{
              display: 'inline-block', width: 4, height: '0.8em', marginLeft: 6,
              background: '#F5F5F0', verticalAlign: 'middle',
              animation: 'blinkCaret 1100ms ease-in-out infinite',
            }} />
          </span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '64px', borderTop: '1px solid rgba(245,245,240,0.08)', paddingTop: '48px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Eyebrow>Friction → Removed</Eyebrow>
            <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '17px', color: '#F5F5F0', lineHeight: 1.55, fontWeight: 500 }}>
              Visually, emotionally, behaviorally. Every touchpoint becomes effortless to use and impossible to forget.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Eyebrow>Brand ↔ Business</Eyebrow>
            <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '17px', color: '#F5F5F0', lineHeight: 1.55, fontWeight: 500 }}>
              Bridging the two — so users understand, trust, and act without confusion.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Eyebrow>Intent · Rationale</Eyebrow>
            <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '17px', color: '#F5F5F0', lineHeight: 1.55, fontWeight: 500 }}>
              From landing page to ecosystem, every flow, headline, and animation has one intent and a clear reason.
            </p>
          </div>
        </div>

        {/* Word chips */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {words.map((w, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              style={{
                background: i === idx ? '#F5F5F0' : 'transparent',
                color: i === idx ? '#0A0A0A' : '#888780',
                border: '1px solid ' + (i === idx ? 'transparent' : 'rgba(245,245,240,0.14)'),
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize: '13px', fontWeight: 500,
                padding: '8px 16px', borderRadius: '999px',
                cursor: 'none',
                transition: 'all 250ms cubic-bezier(0.16,1,0.3,1)',
              }}
              onMouseEnter={e => { if (i !== idx) e.currentTarget.style.color = '#F5F5F0'; }}
              onMouseLeave={e => { if (i !== idx) e.currentTarget.style.color = '#888780'; }}
            >{w.replace('.', '')}</button>
          ))}
        </div>
      </div>
    </Section>
  );
};

Object.assign(window, { Approach });
