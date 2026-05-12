// Problem — "Most businesses mistake visuals for vision" interactive cascade
const Problem = () => {
  useReveal();
  const [hov, setHov] = React.useState(-1);

  const cards = [
    { n: '01', t: 'Pretty websites that load fast — but fail to connect.',          d: 'Polish without point of view. Visitors leave with no reason to return.' },
    { n: '02', t: 'Campaigns that attract attention — but don\'t inspire trust.',    d: 'Reach without resonance. Eyeballs are not the same as conversions.' },
    { n: '03', t: 'Brands that feel disconnected — beautiful, but hollow.',          d: 'Aesthetic without architecture. The message gets diluted everywhere.' },
  ];

  return (
    <Section id="problem">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
        <div className="reveal" style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '64px', alignItems: 'flex-end' }}>
          <Eyebrow num={2}>The cost of "good design"</Eyebrow>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: 'clamp(36px, 4.4vw, 60px)', fontWeight: 700,
            letterSpacing: '-0.035em', lineHeight: 1.05, color: '#F5F5F0',
            textWrap: 'balance',
          }}>
            Most businesses mistake <span className="serif-it">visuals</span> for vision. That mistake quietly costs the most.
          </h2>
        </div>

        <div className="reveal" data-delay="120" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0', borderTop: '1px solid rgba(245,245,240,0.08)' }}>
          {cards.map((c, i) => (
            <div
              key={i}
              onMouseEnter={() => setHov(i)}
              onMouseLeave={() => setHov(-1)}
              style={{
                position: 'relative',
                padding: '40px 32px 48px',
                borderRight: i < cards.length - 1 ? '1px solid rgba(245,245,240,0.08)' : 'none',
                borderBottom: '1px solid rgba(245,245,240,0.08)',
                background: hov === i ? '#111111' : 'transparent',
                transition: 'background 300ms cubic-bezier(0.16,1,0.3,1)',
                display: 'flex', flexDirection: 'column', gap: '20px',
                minHeight: '340px',
                cursor: 'none',
              }}
            >
              <div style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase',
                color: hov === i ? '#888780' : '#444340',
                transition: 'color 300ms',
              }}>[ {c.n} / Symptom ]</div>
              <div style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize: '22px', fontWeight: 600, letterSpacing: '-0.02em',
                lineHeight: 1.3, color: '#F5F5F0',
                marginTop: '4px',
              }}>{c.t}</div>
              <p style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize: '15px', color: '#888780', lineHeight: 1.65,
                maxHeight: hov === i ? '120px' : '0',
                opacity: hov === i ? 1 : 0,
                overflow: 'hidden',
                transition: 'max-height 400ms cubic-bezier(0.16,1,0.3,1), opacity 300ms',
              }}>{c.d}</p>
              <div style={{
                marginTop: 'auto',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px',
                color: '#888780',
              }}>
                <span style={{ letterSpacing: '0.06em', textTransform: 'uppercase' }}>Quietly leaks revenue</span>
                <span className="arrow-nudge" style={{
                  color: hov === i ? '#F5F5F0' : '#444340',
                  transform: hov === i ? 'translateX(4px)' : 'translateX(0)',
                  transition: 'color 250ms, transform 300ms cubic-bezier(0.16,1,0.3,1)',
                }}>→</span>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal" data-delay="240" style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px',
          alignItems: 'center', paddingTop: '24px',
        }}>
          <p style={{
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: 'clamp(20px, 2vw, 28px)', fontWeight: 500,
            color: '#888780', lineHeight: 1.5, letterSpacing: '-0.015em',
          }}>
            <span className="serif-it" style={{ color: '#F5F5F0' }}>"We're doing everything right —</span> why does it still not work?"
          </p>
          <p style={{
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: '17px', color: '#F5F5F0', lineHeight: 1.6, maxWidth: '460px',
            justifySelf: 'end', textAlign: 'right',
          }}>
            That's where experience-driven design steps in. <span style={{ color: '#888780' }}>We bridge brand and business — so users understand, trust, and act without confusion.</span>
          </p>
        </div>
      </div>
    </Section>
  );
};

Object.assign(window, { Problem });
