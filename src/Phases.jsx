// Phases — interactive 4-phase process with vertical sticky nav + animated panel
const Phases = () => {
  const [active, setActive] = React.useState(0);
  const [progress, setProgress] = React.useState(0); // 0..1 auto-advance progress
  const [paused, setPaused] = React.useState(false);
  useReveal();

  const phases = [
    {
      num: '01',
      title: 'Discovery & Direction',
      timeline: 'Day 1–3',
      tag: 'Strategy',
      tagline: 'Before we design, we diagnose.',
      body: 'We align goals, audience behavior, and brand intent into a unified strategy. Every conversation, audit, and data point helps uncover what truly drives the business — turning assumptions into insight.',
      steps: [
        { k: '01', t: 'Understand the business', d: 'Purpose, audience, tone, growth goals — all aligned with what moves revenue.' },
        { k: '02', t: 'Decode the audience',     d: 'Map emotional triggers, motivations, expectations. Empathy work that makes the message intuitive.' },
        { k: '03', t: 'Map the opportunity',     d: 'Define the white space — the area where your brand stands apart. The compass for every creative decision after.' },
      ],
    },
    {
      num: '02',
      title: 'Design & Experience',
      timeline: 'Day 4–7',
      tag: 'Design',
      tagline: 'Where clarity becomes emotion, and emotion becomes growth.',
      body: 'Strategy translates into design systems that feel effortless. Layouts, hierarchy, and motion are refined to communicate trust, clarity, and effortless navigation. The result: a visual language that feels intuitive and brand-authentic.',
      steps: [
        { k: '01', t: 'Brand character',  d: 'A personality that holds up across every touchpoint, not just the homepage.' },
        { k: '02', t: 'Messaging tone',   d: 'Words that arrive with the same weight as the visuals — measured, deliberate, human.' },
        { k: '03', t: 'Visual language',  d: 'Layouts, hierarchy, and rhythm engineered for scannability and recall.' },
        { k: '04', t: 'Content structure',d: 'Information designed in service of one outcome: the action you need them to take.' },
      ],
    },
    {
      num: '03',
      title: 'Build & Motion',
      timeline: 'Day 8–11',
      tag: 'Engineering',
      tagline: 'Where ideas evolve into precision-built experiences.',
      body: 'Built directly inside Framer (or Figma if needed), every transition, scroll, and animation serves a purpose and a clear rationale. No handoffs lost in translation — only clean, responsive builds optimized for speed, accessibility, and impact.',
      steps: [
        { k: '01', t: 'Strategy & architecture', d: 'Define what success looks like — not just how it looks.' },
        { k: '02', t: 'Design systems',          d: 'Modular, scalable interfaces. Components your team can extend.' },
        { k: '03', t: 'Build in Framer',         d: 'Direct translation from Figma to live. No hand-off losses.' },
        { k: '04', t: 'Motion layer',            d: 'Add emotion through behavior. Every easing curve has intent.' },
        { k: '05', t: 'Management & delivery',   d: 'One owner end-to-end. One unified outcome.' },
      ],
    },
    {
      num: '04',
      title: 'Launch & Validation',
      timeline: 'Day 12–14',
      tag: 'Operations',
      tagline: "Launch isn't the end. It's the moment validation begins.",
      body: 'From device testing to SEO readiness and performance validation, this final phase ensures your brand feels premium everywhere — fast, fluid, and flawless. We don\'t just ship; we measure, learn, and evolve.',
      steps: [
        { k: '01', t: 'Pre-launch validation', d: 'QA, SEO, accessibility — every link, animation, and layout verified across devices.' },
        { k: '02', t: 'Analytics setup',       d: 'Track user journeys, click patterns, dwell times. Truth, not vibes.' },
        { k: '03', t: 'User feedback loop',    d: 'Light usability testing. Real users → data → subtle refinements.' },
        { k: '04', t: 'Optimization cycle',    d: 'Refine CTAs, spacing, copy based on engagement heatmaps.' },
        { k: '05', t: 'Knowledge transfer',    d: 'Simple dashboard + Notion guide so you manage your site confidently.' },
      ],
    },
  ];

  // Auto-advance progress bar
  React.useEffect(() => {
    if (paused) return;
    const DURATION = 8000;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / DURATION);
      setProgress(t);
      if (t >= 1) {
        setActive((a) => (a + 1) % phases.length);
        setProgress(0);
      } else {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, paused]);

  const cur = phases[active];

  return (
    <Section id="phases">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '72px' }} className="reveal">
        {/* Section header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '32px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '720px' }}>
            <Eyebrow num={1}>The four-phase system</Eyebrow>
            <h2 style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 700,
              letterSpacing: '-0.035em', lineHeight: 1.05, color: '#F5F5F0',
            }}>
              From strategy to launch — <span className="serif-it">14 days</span>, four phases, one operator.
            </h2>
          </div>
          <div style={{
            fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '13px',
            color: '#888780', maxWidth: '320px', lineHeight: 1.6,
          }}>
            <span style={{ color: '#F5F5F0' }}>The way we work is not an accident.</span> No endless follow-ups. No chaos. A system that lets you focus on your business while I build your design foundation with calm.
          </div>
        </div>

        {/* Tabs row */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0', borderTop: '1px solid rgba(245,245,240,0.08)' }}
        >
          {phases.map((p, i) => {
            const isActive = i === active;
            return (
              <button
                key={i}
                className="phase-tab"
                data-active={isActive}
                onClick={() => { setActive(i); setProgress(0); }}
                style={{
                  background: 'none', border: 'none', cursor: 'none',
                  padding: '24px 24px 20px', textAlign: 'left',
                  borderRight: i < phases.length - 1 ? '1px solid rgba(245,245,240,0.08)' : 'none',
                  display: 'flex', flexDirection: 'column', gap: '12px',
                  position: 'relative',
                  transition: 'background 240ms',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,245,240,0.02)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                {/* Progress bar */}
                <div style={{
                  position: 'absolute', top: -1, left: 0, right: 0, height: '1px',
                  background: 'transparent', overflow: 'hidden',
                }}>
                  <div style={{
                    height: '100%',
                    width: isActive ? `${progress * 100}%` : '0%',
                    background: '#F5F5F0',
                    transition: isActive ? 'none' : 'width 200ms',
                  }} />
                </div>
                <div style={{
                  fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '11px',
                  letterSpacing: '0.14em', textTransform: 'uppercase',
                  color: isActive ? '#888780' : '#444340',
                  display: 'flex', justifyContent: 'space-between',
                  transition: 'color 240ms',
                  whiteSpace: 'nowrap',
                }}>
                  <span>{p.num}</span>
                  <span style={{ whiteSpace: 'nowrap' }}>{p.timeline}</span>
                </div>
                <div style={{
                  fontFamily: "'Plus Jakarta Sans',sans-serif",
                  fontSize: '20px', fontWeight: 600, letterSpacing: '-0.02em',
                  color: isActive ? '#F5F5F0' : '#888780',
                  transition: 'color 240ms',
                }}>{p.title}</div>
              </button>
            );
          })}
        </div>

        {/* Active panel */}
        <div key={active} style={{
          display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '64px',
          animation: 'panelIn 700ms cubic-bezier(0.16,1,0.3,1) both',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {/* Giant phase number */}
            <div style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontSize: 'clamp(120px, 14vw, 220px)', fontWeight: 800,
              letterSpacing: '-0.06em', lineHeight: 0.9,
              color: 'transparent',
              WebkitTextStroke: '1px rgba(245,245,240,0.18)',
              fontVariantNumeric: 'tabular-nums',
            }}>{cur.num}</div>
            <div style={{
              display: 'inline-flex', alignSelf: 'flex-start',
              padding: '6px 12px', borderRadius: '999px',
              border: '1px solid rgba(245,245,240,0.14)',
              fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '11px',
              letterSpacing: '0.14em', textTransform: 'uppercase',
              color: '#888780',
            }}>{cur.tag}</div>
            <h3 style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontSize: 'clamp(36px, 3.6vw, 48px)', fontWeight: 700,
              letterSpacing: '-0.03em', lineHeight: 1.1, color: '#F5F5F0',
              maxWidth: '420px',
            }}>
              <span className="serif-it" style={{ color: '#F5F5F0' }}>{cur.tagline}</span>
            </h3>
            <p style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontSize: '17px', color: '#888780', lineHeight: 1.7,
              maxWidth: '460px',
            }}>{cur.body}</p>
          </div>

          {/* Steps list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0, borderTop: '1px solid rgba(245,245,240,0.08)' }}>
            {cur.steps.map((s, i) => (
              <PhaseStep key={i} step={s} delay={i * 80} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes panelIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </Section>
  );
};

const PhaseStep = ({ step, delay }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'grid', gridTemplateColumns: '60px 1fr 24px',
        gap: '24px', alignItems: 'flex-start',
        padding: '28px 8px',
        borderBottom: '1px solid rgba(245,245,240,0.08)',
        cursor: 'none',
        transition: 'background 200ms, padding 300ms cubic-bezier(0.16,1,0.3,1)',
        background: hover ? 'rgba(245,245,240,0.02)' : 'transparent',
        paddingLeft: hover ? '20px' : '8px',
        animation: `panelIn 600ms ${delay}ms cubic-bezier(0.16,1,0.3,1) both`,
      }}
    >
      <span style={{
        fontFamily: "'Plus Jakarta Sans',sans-serif",
        fontSize: '13px', fontWeight: 500, letterSpacing: '0.06em',
        color: '#444340', fontVariantNumeric: 'tabular-nums',
        marginTop: '6px',
      }}>[{step.k}]</span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{
          fontFamily: "'Plus Jakarta Sans',sans-serif",
          fontSize: '20px', fontWeight: 600, letterSpacing: '-0.02em',
          color: '#F5F5F0',
        }}>{step.t}</div>
        <p style={{
          fontFamily: "'Plus Jakarta Sans',sans-serif",
          fontSize: '15px', color: '#888780', lineHeight: 1.6,
          maxWidth: '520px',
        }}>{step.d}</p>
      </div>
      <span className="arrow-nudge" style={{
        marginTop: '8px',
        fontSize: '14px', color: hover ? '#F5F5F0' : '#444340',
        transform: hover ? 'translateX(4px)' : 'translateX(0)',
        transition: 'color 200ms, transform 250ms cubic-bezier(0.16,1,0.3,1)',
      }}>→</span>
    </div>
  );
};

Object.assign(window, { Phases });
