// Launch — Validation timeline with animated progress
const Launch = () => {
  useReveal();
  const [active, setActive] = React.useState(0);

  const items = [
    { n: '01', t: 'Pre-launch validation', d: 'QA, SEO, accessibility testing. Every link, animation, and layout verified across devices before public release.' },
    { n: '02', t: 'Analytics setup',       d: 'Integrate Framer analytics. Track user journeys, click patterns, and dwell times.' },
    { n: '03', t: 'User feedback loop',    d: 'Light usability testing. Real users interact → data informs subtle refinements.' },
    { n: '04', t: 'Optimization cycle',    d: 'Continuous improvement. Refine CTAs, layout, and copy based on engagement heatmaps.' },
    { n: '05', t: 'Knowledge transfer',    d: 'A simple dashboard and Notion guide so you can manage your site confidently — independence by design.' },
  ];

  return (
    <Section id="launch">
      <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '72px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '64px', alignItems: 'flex-end' }}>
          <Eyebrow num={5}>Launch & Validation</Eyebrow>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 700,
            letterSpacing: '-0.035em', lineHeight: 1.05, color: '#F5F5F0',
            textWrap: 'balance',
          }}>
            Launch isn't the end. It's the moment <span className="serif-it">validation</span> begins.
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '64px' }}>
          {/* Left — quote panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'sticky', top: '120px', alignSelf: 'flex-start' }}>
            <p style={{
              fontFamily: "'Instrument Serif', serif", fontStyle: 'italic',
              fontSize: 'clamp(24px, 2.4vw, 32px)', lineHeight: 1.25,
              color: '#F5F5F0', letterSpacing: '-0.015em',
            }}>
              "When your website launches, you'll know <span style={{ textDecoration: 'underline', textDecorationColor: 'rgba(245,245,240,0.3)', textUnderlineOffset: '6px' }}>why</span> it works."
            </p>
            <p style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontSize: '15px', color: '#888780', lineHeight: 1.7, maxWidth: '380px',
            }}>
              You'll see your brand performing in real numbers — not guesses. This is where investment compounds: not in visuals, but in validation. Because when you can measure trust, you can multiply it.
            </p>
            <div style={{
              display: 'inline-flex', alignSelf: 'flex-start', gap: '6px', alignItems: 'center',
              padding: '8px 14px', borderRadius: '999px',
              border: '1px solid rgba(245,245,240,0.14)',
              fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px', color: '#888780',
              letterSpacing: '0.06em', textTransform: 'uppercase',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: 999, background: '#3D9970', boxShadow: '0 0 8px #3D9970' }} />
              Live monitoring · 30 days post-launch
            </div>
          </div>

          {/* Right — timeline list */}
          <div
            onMouseLeave={() => setActive(-1)}
            style={{ display: 'flex', flexDirection: 'column', borderLeft: '1px solid rgba(245,245,240,0.08)' }}
          >
            {items.map((it, i) => (
              <div
                key={i}
                onMouseEnter={() => setActive(i)}
                style={{
                  position: 'relative',
                  padding: '32px 32px 32px 56px',
                  borderBottom: '1px solid rgba(245,245,240,0.08)',
                  cursor: 'none',
                  transition: 'background 240ms, padding-left 320ms cubic-bezier(0.16,1,0.3,1)',
                  background: active === i ? 'rgba(245,245,240,0.025)' : 'transparent',
                  paddingLeft: active === i ? '64px' : '56px',
                }}
              >
                {/* Marker dot on timeline */}
                <span style={{
                  position: 'absolute', left: '-5px', top: '38px',
                  width: 9, height: 9, borderRadius: '999px',
                  background: active === i ? '#F5F5F0' : '#0A0A0A',
                  border: '1px solid ' + (active === i ? '#F5F5F0' : 'rgba(245,245,240,0.4)'),
                  transition: 'background 250ms, transform 350ms cubic-bezier(0.16,1,0.3,1)',
                  transform: active === i ? 'scale(1.4)' : 'scale(1)',
                  boxShadow: active === i ? '0 0 16px rgba(245,245,240,0.6)' : 'none',
                }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '24px', marginBottom: '8px' }}>
                  <div style={{
                    fontFamily: "'Plus Jakarta Sans',sans-serif",
                    fontSize: '20px', fontWeight: 600, letterSpacing: '-0.02em',
                    color: '#F5F5F0',
                  }}>{it.t}</div>
                  <span style={{
                    fontFamily: "'Plus Jakarta Sans',sans-serif",
                    fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase',
                    color: '#444340', fontVariantNumeric: 'tabular-nums', flexShrink: 0,
                    whiteSpace: 'nowrap',
                  }}>Step {it.n}</span>
                </div>
                <p style={{
                  fontFamily: "'Plus Jakarta Sans',sans-serif",
                  fontSize: '15px', color: '#888780', lineHeight: 1.65,
                  maxWidth: '560px',
                }}>{it.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

Object.assign(window, { Launch });
