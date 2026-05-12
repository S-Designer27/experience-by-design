// Hero — animated headline + drifting numerical markers + scroll cue
const Hero = () => {
  const progress = useScrollProgress();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  // Mouse parallax for the floating numbers
  const heroRef = React.useRef(null);
  const [px, setPx] = React.useState({ x: 0, y: 0 });
  React.useEffect(() => {
    const onMove = (e) => {
      const r = heroRef.current?.getBoundingClientRect();
      if (!r) return;
      const x = (e.clientX - r.left - r.width / 2) / r.width;
      const y = (e.clientY - r.top - r.height / 2) / r.height;
      setPx({ x, y });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Words animated in: "Turning vision into digital clarity"
  const lines = [
    ['Turning', 'vision'],
    ['into', 'digital'],
    ['clarity.'],
  ];

  return (
    <section id="top" ref={heroRef} style={{
      position: 'relative',
      minHeight: '100vh',
      padding: '120px 40px 80px',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
      borderBottom: '1px solid rgba(245,245,240,0.08)',
    }}>
      {/* Floating numbers — drift with cursor */}
      {[
        { v: '3.905', x: '88%', y: '20%', s: 100, opa: 0.05, depth: 26 },
        { v: '1.618', x: '92%', y: '60%', s: 130, opa: 0.05, depth: 22 },
        { v: '02',    x: '88%', y: '88%', s: 200, opa: 0.035, depth: 30 },
        { v: '1.14',  x: '8%',  y: '92%', s: 90,  opa: 0.05, depth: 12 },
        { v: '4.214', x: '50%', y: '94%', s: 90,  opa: 0.04, depth: 16 },
      ].map((n, i) => (
        <span key={i} style={{
          position: 'absolute', left: n.x, top: n.y,
          transform: `translate(-50%,-50%) translate(${px.x * n.depth}px, ${px.y * n.depth}px)`,
          fontFamily: "'Plus Jakarta Sans',sans-serif",
          fontSize: n.s + 'px', fontWeight: 800, letterSpacing: '-0.05em',
          color: '#F5F5F0', opacity: mounted ? n.opa : 0,
          fontVariantNumeric: 'tabular-nums',
          transition: 'opacity 1400ms cubic-bezier(0.16,1,0.3,1), transform 800ms cubic-bezier(0.16,1,0.3,1)',
          pointerEvents: 'none',
          userSelect: 'none',
        }}>{n.v}</span>
      ))}

      {/* Decorative dotted circles + cross marks */}
      <DottedCircle size={180} dots={72} spin={80} style={{ left: '6%', top: '70%', opacity: 0.5 }} />
      <DottedCircle size={120} dots={48} spin={50} style={{ right: '6%', top: '30%', opacity: 0.4 }} />
      <CrossMark size={12} style={{ left: '14%', top: '24%' }} />
      <CrossMark size={10} style={{ right: '18%', top: '78%' }} />
      <CrossMark size={14} style={{ left: '52%', top: '14%' }} />

      {/* Bottom-left + bottom-right corner marks (out of the way of headline) */}
      <div style={{
        position: 'absolute', bottom: 32, left: 40,
        display: 'flex', flexDirection: 'column', gap: '4px',
        fontFamily: "'Plus Jakarta Sans',sans-serif",
        fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase',
        color: '#444340',
        opacity: mounted ? 1 : 0,
        transition: 'opacity 800ms 200ms',
      }}>
        <span>[ 00 / Welcome ]</span>
        <span style={{ color: '#888780' }}>Studio of one — Bangalore, remote worldwide</span>
      </div>

      {/* Main content */}
      <div style={{
        position: 'relative', zIndex: 2,
        maxWidth: '1100px', width: '100%',
        display: 'flex', flexDirection: 'column', gap: '40px',
        alignItems: 'flex-start',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '12px',
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 700ms 200ms, transform 700ms 200ms',
        }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: '11px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase',
            color: '#888780',
            border: '1px solid rgba(245,245,240,0.12)',
            padding: '6px 12px', borderRadius: '999px',
            whiteSpace: 'nowrap',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: '#3D9970', boxShadow: '0 0 8px #3D9970' }} />
            Booking 1 slot for May
          </span>
        </div>

        <h1 style={{
          fontFamily: "'Plus Jakarta Sans',sans-serif",
          fontSize: 'clamp(56px, 9.2vw, 132px)',
          fontWeight: 700,
          lineHeight: 0.95,
          letterSpacing: '-0.045em',
          color: '#F5F5F0',
          margin: 0,
        }}>
          {lines.map((row, ri) => (
            <span key={ri} style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.18em', marginBottom: '-0.12em' }}>
              {row.map((w, wi) => {
                const idx = ri * 3 + wi;
                const isAccent = w === 'vision' || w === 'clarity.';
                return (
                  <span key={wi} style={{
                    display: 'inline-block',
                    transform: mounted ? 'translateY(0)' : 'translateY(110%)',
                    opacity: mounted ? 1 : 0,
                    transition: `transform 900ms cubic-bezier(0.16,1,0.3,1) ${300 + idx * 70}ms, opacity 600ms ${300 + idx * 70}ms`,
                    marginRight: wi < row.length - 1 ? '0.28em' : 0,
                    fontStyle: isAccent ? 'italic' : 'normal',
                    fontFamily: isAccent ? "'Instrument Serif', serif" : "'Plus Jakarta Sans',sans-serif",
                    fontWeight: isAccent ? 400 : 700,
                    letterSpacing: isAccent ? '-0.02em' : '-0.045em',
                  }}>{w}</span>
                );
              })}
            </span>
          ))}
        </h1>

        <p style={{
          fontFamily: "'Plus Jakarta Sans',sans-serif",
          fontSize: 'clamp(17px, 1.4vw, 20px)',
          color: '#888780', lineHeight: 1.65,
          maxWidth: '560px',
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0)' : 'translateY(10px)',
          transition: 'opacity 700ms 900ms, transform 700ms 900ms',
        }}>
          Crafted for founders, studios, and brands who value <span style={{ color: '#F5F5F0' }}>precision, personality, and purpose.</span> From strategy to launch, every stage is designed to multiply business impact — not just build beautiful screens.
        </p>

        <div style={{
          display: 'flex', gap: '12px', flexWrap: 'wrap',
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0)' : 'translateY(10px)',
          transition: 'opacity 700ms 1100ms, transform 700ms 1100ms',
        }}>
          <CTA variant="primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} {...magnetic()}>
            Start a project <ArrowR />
          </CTA>
          <CTA variant="secondary" onClick={() => document.getElementById('phases')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
            See the process
          </CTA>
        </div>

        {/* Stats row — counts up */}
        <Stats mounted={mounted} />
      </div>

      {/* Scroll cue bottom-right */}
      <div style={{
        position: 'absolute', right: 40, bottom: 32,
        display: 'flex', alignItems: 'center', gap: '12px',
        fontFamily: "'Plus Jakarta Sans',sans-serif",
        fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase',
        color: '#888780',
        opacity: mounted ? Math.max(0, 1 - progress * 8) : 0,
        transition: 'opacity 800ms 1300ms',
      }}>
        <span>Scroll to discover</span>
        <span style={{
          display: 'inline-block', width: 32, height: 1, background: '#888780',
          transformOrigin: 'left',
          animation: 'scrollDash 1800ms cubic-bezier(0.7,0,0.84,0) infinite',
        }} />
      </div>

      <style>{`
        @keyframes scrollDash {
          0%   { transform: scaleX(0.2); opacity: 0.2; }
          50%  { transform: scaleX(1);   opacity: 1; }
          100% { transform: scaleX(0.2); opacity: 0.2; transform-origin: right; }
        }
      `}</style>
    </section>
  );
};

const Stats = ({ mounted }) => {
  const [trigger, setTrigger] = React.useState(false);
  React.useEffect(() => {
    if (mounted) {
      const t = setTimeout(() => setTrigger(true), 1200);
      return () => clearTimeout(t);
    }
  }, [mounted]);

  const items = [
    { num: 40,  suf: '+',     lab: 'Launches shipped' },
    { num: 14,  suf: ' days', lab: 'Average sprint' },
    { num: 3,   suf: '×',     lab: 'Avg. lift in signup rate' },
    { num: 100, suf: '%',     lab: 'Hand-built. No templates.' },
  ];

  return (
    <div style={{
      display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px',
      paddingTop: '32px', marginTop: '8px',
      borderTop: '1px solid rgba(245,245,240,0.08)',
      width: '100%', maxWidth: '720px',
      opacity: mounted ? 1 : 0,
      transition: 'opacity 700ms 1300ms',
    }}>
      {items.map((it, i) => {
        const v = useCountUp(it.num, 1400, trigger);
        return (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontSize: '32px', fontWeight: 700, letterSpacing: '-0.03em',
              color: '#F5F5F0', fontVariantNumeric: 'tabular-nums',
            }}>
              {it.num >= 10 ? Math.round(v) : v.toFixed(it.num < 10 && it.suf !== '+' && it.suf !== '×' && it.suf !== '%' ? 0 : 0)}{it.suf}
            </span>
            <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px', color: '#888780', lineHeight: 1.5 }}>{it.lab}</span>
          </div>
        );
      })}
    </div>
  );
};

Object.assign(window, { Hero });
