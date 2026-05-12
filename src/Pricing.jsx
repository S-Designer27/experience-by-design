// Pricing — value-led pricing band + booking note
const Pricing = () => {
  useReveal();
  return (
    <Section id="pricing">
      <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '64px', alignItems: 'flex-end' }}>
          <Eyebrow num={7}>Investment</Eyebrow>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: 'clamp(36px, 4.4vw, 56px)', fontWeight: 700,
            letterSpacing: '-0.035em', lineHeight: 1.05, color: '#F5F5F0',
            textWrap: 'balance',
          }}>
            I believe in being <span className="serif-it">upfront</span> about value. Each project is uniquely scoped — not templated.
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
          <div style={{
            background: '#111111',
            border: '1px solid rgba(245,245,240,0.08)',
            borderRadius: '12px',
            padding: '48px',
            display: 'flex', flexDirection: 'column', gap: '32px',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
              <span style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '14px', color: '#888780',
              }}>Most clients invest from</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize: 'clamp(72px, 9vw, 128px)', fontWeight: 800,
                letterSpacing: '-0.05em', lineHeight: 0.9, color: '#F5F5F0',
                fontVariantNumeric: 'tabular-nums',
              }}>$1,500</span>
              <span style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize: '24px', fontWeight: 600, color: '#888780',
              }}>+</span>
            </div>
            <p style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '16px',
              color: '#888780', lineHeight: 1.7, maxWidth: '480px',
            }}>
              Depending on the scope, strategy, and scale of your build. This isn't a one-time deliverable — it's <span style={{ color: '#F5F5F0' }}>creating an asset that works 24/7</span> for your business.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid rgba(245,245,240,0.08)', paddingTop: '24px' }}>
              {[
                'Strategy, design, build & motion in one',
                'Direct line to me — no account managers',
                'Documentation + 30-day post-launch support',
              ].map((it, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{
                    width: 16, height: 16, borderRadius: 999,
                    border: '1px solid rgba(245,245,240,0.3)',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '10px', color: '#F5F5F0',
                  }}>✓</span>
                  <span style={{
                    fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '14px',
                    color: '#F5F5F0',
                  }}>{it}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Capacity card */}
          <div style={{
            background: 'transparent',
            border: '1px solid rgba(245,245,240,0.12)',
            borderRadius: '12px',
            padding: '48px',
            display: 'flex', flexDirection: 'column', gap: '24px',
            justifyContent: 'space-between',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <Eyebrow>Capacity</Eyebrow>
              <div style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize: 'clamp(28px, 2.8vw, 36px)', fontWeight: 600,
                letterSpacing: '-0.02em', lineHeight: 1.2, color: '#F5F5F0',
              }}>
                <span className="serif-it">2–3 projects</span> per month, max.
              </div>
              <p style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '15px',
                color: '#888780', lineHeight: 1.7,
              }}>
                Your brand requires close attention — and that's the only way I work. Quality at scale isn't real; quality at small batch is.
              </p>
            </div>

            {/* slot meter */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#888780' }}>
                <span>May availability</span>
                <span>1 / 3 open</span>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                {[true, false, false].map((open, i) => (
                  <div key={i} style={{
                    flex: 1, height: '6px', borderRadius: '999px',
                    background: open ? '#F5F5F0' : 'rgba(245,245,240,0.12)',
                    boxShadow: open ? '0 0 12px rgba(245,245,240,0.4)' : 'none',
                    animation: open ? 'pulseSlot 2200ms ease-in-out infinite' : 'none',
                  }} />
                ))}
              </div>
            </div>

            <CTA variant="primary" {...magnetic()} onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
              Claim the slot <ArrowR />
            </CTA>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulseSlot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
      `}</style>
    </Section>
  );
};

Object.assign(window, { Pricing });
