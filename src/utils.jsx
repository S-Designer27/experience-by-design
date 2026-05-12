// Shared hooks + utilities

// IntersectionObserver-based reveal — adds .in to elements with .reveal
function useReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // optional stagger via data-delay
          const d = parseInt(entry.target.dataset.delay || '0', 10);
          setTimeout(() => entry.target.classList.add('in'), d);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}

// Hook: returns scroll progress 0..1 of the document
function useScrollProgress() {
  const [p, setP] = React.useState(0);
  React.useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? h.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return p;
}

// Hook: track section in view by id list (for scroll-spy)
function useActiveSection(ids) {
  const [active, setActive] = React.useState(ids[0]);
  React.useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.4;
      let cur = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= mid) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids]);
  return active;
}

// Hook: animated number on view (counts to target)
function useCountUp(target, durationMs = 1400, trigger = true) {
  const [v, setV] = React.useState(0);
  React.useEffect(() => {
    if (!trigger) return;
    let raf;
    const start = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const tick = (now) => {
      const t = Math.min(1, (now - start) / durationMs);
      setV(target * ease(t));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [trigger, target, durationMs]);
  return v;
}

// Reusable section eyebrow
function Eyebrow({ children, num, style = {} }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '12px',
      fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '11px',
      fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase',
      color: '#888780',
      ...style,
    }}>
      {num !== undefined && <span style={{ color: '#444340', fontVariantNumeric: 'tabular-nums' }}>[ {String(num).padStart(2,'0')} ]</span>}
      <span>{children}</span>
    </div>
  );
}

// Section wrapper with shared padding
function Section({ id, children, style = {}, top = true, bottom = true }) {
  return (
    <section id={id} style={{
      padding: '120px 40px',
      borderTop: top ? '1px solid rgba(245,245,240,0.08)' : 'none',
      borderBottom: bottom ? '1px solid rgba(245,245,240,0.08)' : 'none',
      position: 'relative',
      ...style,
    }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', position: 'relative' }}>
        {children}
      </div>
    </section>
  );
}

// CTA button (primary/secondary)
function CTA({ variant = 'primary', children, onClick, href, style = {} }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: '8px',
    fontFamily: "'Plus Jakarta Sans',sans-serif",
    fontSize: '14px', fontWeight: 600, letterSpacing: '-0.01em',
    padding: '13px 22px', borderRadius: '6px',
    border: 'none', cursor: 'none',
    transition: 'opacity 180ms cubic-bezier(0.16,1,0.3,1), border-color 180ms, transform 80ms ease-out',
    textDecoration: 'none',
  };
  const variants = {
    primary:   { background: '#F5F5F0', color: '#0A0A0A' },
    secondary: { background: 'transparent', color: '#F5F5F0', border: '1px solid rgba(245,245,240,0.22)' },
    ghost:     { background: 'transparent', color: '#F5F5F0', padding: '8px 0' },
  };
  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      href={href}
      onClick={onClick}
      className="has-nudge"
      style={{ ...base, ...variants[variant], ...style }}
      onMouseEnter={e => {
        if (variant === 'primary') e.currentTarget.style.opacity = '0.85';
        if (variant === 'secondary') e.currentTarget.style.borderColor = 'rgba(245,245,240,0.4)';
      }}
      onMouseLeave={e => {
        if (variant === 'primary') e.currentTarget.style.opacity = '1';
        if (variant === 'secondary') e.currentTarget.style.borderColor = 'rgba(245,245,240,0.22)';
      }}
      onMouseDown={e => e.currentTarget.style.transform = 'scale(0.98)'}
      onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      {children}
    </Tag>
  );
}

// Animated arrow that nudges right on hover (caller adds .has-nudge)
function ArrowR({ size = 14 }) {
  return <span className="arrow-nudge">→</span>;
}

// Cursor magnet hint — adds a data attr to elements opted-in
function magnetic(props = {}) {
  return { 'data-cursor': 'magnet', ...props };
}

Object.assign(window, { useReveal, useScrollProgress, useActiveSection, useCountUp, Eyebrow, Section, CTA, ArrowR, magnetic });
