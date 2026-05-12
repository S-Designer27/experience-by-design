// Build — 5-pillar grid for Build & Motion + "five vs one" comparison
const Build = () => {
  useReveal();

  const pillars = [
    { n: '01', t: 'Strategy & architecture', d: 'Define what success looks like — not just how it looks.', icon: '◐' },
    { n: '02', t: 'Design systems',          d: 'Modular, scalable interfaces. Built to extend.',           icon: '◧' },
    { n: '03', t: 'Build in Framer',         d: 'Direct translation from Figma to live. No hand-off losses.', icon: '◩' },
    { n: '04', t: 'Motion layer',            d: 'Add emotion through behavior. Every easing has intent.',  icon: '◑' },
    { n: '05', t: 'Management & delivery',   d: 'One owner, one outcome. End-to-end accountability.',     icon: '●' },
  ];

  return (
    <Section id="build">
      <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '64px', alignItems: 'flex-end' }}>
          <Eyebrow num={4}>Build & Motion</Eyebrow>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: 'clamp(36px, 4.4vw, 60px)', fontWeight: 700,
            letterSpacing: '-0.035em', lineHeight: 1.05, color: '#F5F5F0',
            textWrap: 'balance',
          }}>
            When you hire <span className="serif-it">five people</span>, you get five opinions. Hire one expert — get one unified outcome.
          </h2>
        </div>

        {/* Five vs one comparison */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', borderTop: '1px solid rgba(245,245,240,0.08)' }}>
          <div style={{ padding: '32px 32px 32px 0', borderRight: '1px solid rgba(245,245,240,0.08)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <Eyebrow>The chain — five operators</Eyebrow>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                {['Strategist','Designer','Developer','PM','QA'].map((r, i) => (
                  <React.Fragment key={i}>
                    <span style={{
                      fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '13px', fontWeight: 500,
                      color: '#888780', padding: '6px 12px', borderRadius: '999px',
                      border: '1px solid rgba(245,245,240,0.12)',
                    }}>{r}</span>
                    {i < 4 && <span style={{ color: '#444340' }}>→</span>}
                  </React.Fragment>
                ))}
              </div>
              <p style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize: '15px', color: '#888780', lineHeight: 1.65, marginTop: '8px',
              }}>
                Every hand-off costs energy. Timelines stretch. Design intent gets lost. You end up paying for inefficiency, then managing chaos instead of progress.
              </p>
            </div>
          </div>
          <div style={{ padding: '32px 0 32px 32px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <Eyebrow style={{ color: '#F5F5F0' }}>The single line — one operator</Eyebrow>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '13px', fontWeight: 600,
                  color: '#0A0A0A', background: '#F5F5F0',
                  padding: '6px 14px', borderRadius: '999px',
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: 999, background: '#0A0A0A' }} />
                  Surya — strategy → design → Framer
                </span>
              </div>
              <p style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize: '15px', color: '#F5F5F0', lineHeight: 1.65, marginTop: '8px',
              }}>
                <span style={{ color: '#888780' }}>No middle layers. No hand-off losses.</span> Direct translation from vision to build, personalized for you.
              </p>
            </div>
          </div>
        </div>

        {/* Pillar grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0', borderTop: '1px solid rgba(245,245,240,0.08)' }}>
          {pillars.map((p, i) => (
            <BuildPillar key={i} p={p} last={i === pillars.length - 1} delay={i * 80} />
          ))}
        </div>
      </div>
    </Section>
  );
};

const BuildPillar = ({ p, last, delay }) => {
  const [hov, setHov] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="reveal"
      data-delay={delay}
      style={{
        padding: '32px 24px',
        borderRight: last ? 'none' : '1px solid rgba(245,245,240,0.08)',
        borderBottom: '1px solid rgba(245,245,240,0.08)',
        display: 'flex', flexDirection: 'column', gap: '16px',
        minHeight: '260px',
        background: hov ? 'rgba(245,245,240,0.03)' : 'transparent',
        transition: 'background 280ms',
        cursor: 'none',
        position: 'relative',
      }}
    >
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
      }}>
        <span style={{
          fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '11px',
          letterSpacing: '0.14em', textTransform: 'uppercase',
          color: hov ? '#888780' : '#444340',
          transition: 'color 200ms',
        }}>{p.n}</span>
        <span style={{
          fontSize: '20px', color: hov ? '#F5F5F0' : '#888780',
          transform: hov ? 'rotate(45deg)' : 'rotate(0deg)',
          transition: 'transform 500ms cubic-bezier(0.16,1,0.3,1), color 200ms',
          display: 'inline-block',
        }}>{p.icon}</span>
      </div>
      <div style={{
        fontFamily: "'Plus Jakarta Sans',sans-serif",
        fontSize: '17px', fontWeight: 600, letterSpacing: '-0.015em',
        color: '#F5F5F0', lineHeight: 1.3, marginTop: 'auto',
      }}>{p.t}</div>
      <p style={{
        fontFamily: "'Plus Jakarta Sans',sans-serif",
        fontSize: '13px', color: '#888780', lineHeight: 1.6,
      }}>{p.d}</p>
    </div>
  );
};

Object.assign(window, { Build });
