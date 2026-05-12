// Partnership — 4 cards on continuity / autonomy / longevity
const Partnership = () => {
  useReveal();

  const cards = [
    {
      n: '01', t: 'Effortless onboarding',
      d: 'A single, streamlined kickoff — tailored forms, calendars, and Notion access in one place. No chaos, no chasing updates. You\'ll know exactly what happens next, and when.',
    },
    {
      n: '02', t: 'Clear communication',
      d: 'You won\'t find me sending 20 chat messages a day. Loom videos, Framer previews, and short visual notes show progress — not just talk about it. Decisions made fast, with context.',
    },
    {
      n: '03', t: 'Design autonomy, not dependency',
      d: 'You hired me for expertise, not supervision. Once direction is clear, I take full ownership — designing, refining, aligning every decision with your goals. Less instruction. More intention.',
    },
    {
      n: '04', t: 'Seamless offboarding & longevity',
      d: 'Once live, we hand over not just files — but a living system: documentation, training, versioned backups, scalable frameworks. You\'re never left asking "what now?"',
    },
  ];

  return (
    <Section id="partnership">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '72px' }} className="reveal">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '64px', alignItems: 'flex-end' }}>
          <Eyebrow num={6}>Partnership & continuity</Eyebrow>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: 'clamp(36px, 4.4vw, 56px)', fontWeight: 700,
            letterSpacing: '-0.035em', lineHeight: 1.05, color: '#F5F5F0',
            textWrap: 'balance',
          }}>
            Building a site is only the beginning. <span className="serif-it">True value</span> comes from the relationship that follows.
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
          {cards.map((c, i) => (
            <PartnershipCard key={i} c={c} delay={i * 80} />
          ))}
        </div>

        {/* Side-effects fine print */}
        <div className="reveal" data-delay="320" style={{
          padding: '32px',
          border: '1px dashed rgba(245,245,240,0.18)',
          borderRadius: '12px',
          display: 'flex', alignItems: 'center', gap: '32px',
          flexWrap: 'wrap',
        }}>
          <span style={{
            fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '11px',
            letterSpacing: '0.14em', textTransform: 'uppercase', color: '#888780',
            flexShrink: 0,
          }}>[ Disclaimer ]</span>
          <p style={{
            fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '14px',
            color: '#888780', lineHeight: 1.65, flex: 1, minWidth: '300px',
          }}>
            We take no responsibility for any irresistible urge you may feel to work with us again (and again). Side effects may include <span style={{ color: '#F5F5F0' }}>satisfaction, success,</span> and a strong desire to come back for more.
          </p>
        </div>
      </div>
    </Section>
  );
};

const PartnershipCard = ({ c, delay }) => {
  const [hov, setHov] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="reveal"
      data-delay={delay}
      style={{
        padding: '40px',
        background: '#111111',
        border: '1px solid ' + (hov ? 'rgba(245,245,240,0.18)' : 'rgba(245,245,240,0.08)'),
        borderRadius: '12px',
        display: 'flex', flexDirection: 'column', gap: '20px',
        minHeight: '260px',
        cursor: 'none',
        transition: 'border-color 250ms, transform 500ms cubic-bezier(0.16,1,0.3,1)',
        transform: hov ? 'translateY(-2px)' : 'translateY(0)',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* spotlight on hover */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(circle at 30% 0%, rgba(245,245,240,0.06), transparent 60%)',
        opacity: hov ? 1 : 0,
        transition: 'opacity 400ms',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative', zIndex: 1,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{
          fontFamily: "'Plus Jakarta Sans',sans-serif",
          fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 800,
          letterSpacing: '-0.04em', lineHeight: 1,
          color: 'transparent', WebkitTextStroke: '1px rgba(245,245,240,0.22)',
          fontVariantNumeric: 'tabular-nums',
          transition: 'all 400ms cubic-bezier(0.16,1,0.3,1)',
          ...(hov ? { color: '#F5F5F0', WebkitTextStroke: '1px transparent' } : {}),
        }}>{c.n}</span>
        <span style={{
          fontSize: '13px', color: '#888780',
          transform: hov ? 'translateX(4px)' : 'translateX(0)',
          transition: 'transform 300ms cubic-bezier(0.16,1,0.3,1), color 200ms',
          ...(hov ? { color: '#F5F5F0' } : {}),
        }}>↗</span>
      </div>
      <div style={{
        position: 'relative', zIndex: 1,
        fontFamily: "'Plus Jakarta Sans',sans-serif",
        fontSize: 'clamp(22px, 2.2vw, 28px)', fontWeight: 600,
        letterSpacing: '-0.02em', lineHeight: 1.2, color: '#F5F5F0',
        marginTop: '8px',
      }}>{c.t}</div>
      <p style={{
        position: 'relative', zIndex: 1,
        fontFamily: "'Plus Jakarta Sans',sans-serif",
        fontSize: '15px', color: '#888780', lineHeight: 1.7,
      }}>{c.d}</p>
    </div>
  );
};

Object.assign(window, { Partnership });
