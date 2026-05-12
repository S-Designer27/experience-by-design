// Hands — Michelangelo creation hands at top of hero. Hover/proximity → touch + spark + page wave
const Hands = () => {
  const wrapRef = React.useRef(null);
  const [active, setActive] = React.useState(false); // touching state
  const [near, setNear] = React.useState(0); // 0..1 closeness based on cursor
  const [sparks, setSparks] = React.useState([]); // {id,x,y,a}

  // Track cursor proximity to fingertip-meeting point
  React.useEffect(() => {
    const onMove = (e) => {
      const el = wrapRef.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.62; // touch point slightly below center
      const d = Math.hypot(e.clientX - cx, e.clientY - cy);
      const radius = Math.max(r.width, 280);
      const k = Math.max(0, 1 - d / radius);
      setNear(k);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // When near > threshold, mark active + emit sparks + page wave
  React.useEffect(() => {
    if (near > 0.65 && !active) {
      setActive(true);
      // emit sparks
      const burst = Array.from({ length: 14 }).map((_, i) => ({
        id: Math.random(),
        a: (i / 14) * Math.PI * 2 + Math.random() * 0.5,
        v: 60 + Math.random() * 80,
        born: performance.now(),
      }));
      setSparks((s) => [...s, ...burst]);
      // dispatch global wave
      window.dispatchEvent(new CustomEvent('exd:wave'));
      setTimeout(() => setSparks((s) => s.filter(sp => performance.now() - sp.born < 1100)), 1100);
    }
    if (near < 0.4 && active) {
      setActive(false);
    }
  }, [near, active]);

  // animate sparks via raf
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    if (!sparks.length) return;
    let raf;
    const loop = () => { setTick((t) => t + 1); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [sparks.length]);

  // closeness eases the gap
  const gap = 24 - near * 24; // px
  const lift = active ? -2 : 0;

  return (
    <div ref={wrapRef} style={{
      position: 'absolute', top: '8%', left: '50%', transform: 'translateX(-50%)',
      width: 'min(720px, 70vw)', aspectRatio: '736 / 380',
      pointerEvents: 'none',
      zIndex: 1,
      mixBlendMode: 'screen',
      filter: 'contrast(1.05) brightness(0.95)',
    }}>
      {/* Left hand */}
      <img src="assets/hand-left.png" alt="" style={{
        position: 'absolute', left: '0', top: '0',
        width: '54%', height: 'auto',
        opacity: 0.55,
        transform: `translateX(${gap * 0.5}px) translateY(${lift}px)`,
        transition: 'transform 600ms cubic-bezier(0.16,1,0.3,1)',
        filter: 'grayscale(0.9) sepia(0.2)',
      }} />
      {/* Right hand */}
      <img src="assets/hand-right.png" alt="" style={{
        position: 'absolute', right: '0', top: '6%',
        width: '50%', height: 'auto',
        opacity: 0.55,
        transform: `translateX(${-gap * 0.5}px) translateY(${lift}px)`,
        transition: 'transform 600ms cubic-bezier(0.16,1,0.3,1)',
        filter: 'grayscale(0.9) sepia(0.2)',
      }} />

      {/* Glow at fingertip on near */}
      <div style={{
        position: 'absolute', left: '50%', top: '62%',
        width: '160px', height: '160px',
        marginLeft: '-80px', marginTop: '-80px',
        borderRadius: '999px',
        background: 'radial-gradient(circle, rgba(245,245,240,' + (near * 0.45) + ') 0%, transparent 65%)',
        opacity: near,
        transition: 'opacity 200ms',
        pointerEvents: 'none',
      }} />

      {/* Touch flash */}
      {active && (
        <div style={{
          position: 'absolute', left: '50%', top: '62%',
          width: '6px', height: '6px',
          marginLeft: '-3px', marginTop: '-3px',
          borderRadius: '999px', background: '#F5F5F0',
          boxShadow: '0 0 24px rgba(245,245,240,0.9), 0 0 60px rgba(245,245,240,0.5)',
          animation: 'sparkPulse 800ms cubic-bezier(0.16,1,0.3,1)',
        }} />
      )}

      {/* Sparks */}
      {sparks.map((sp) => {
        const elapsed = (performance.now() - sp.born) / 1000;
        const dist = sp.v * Math.min(elapsed * 1.5, 1);
        const x = Math.cos(sp.a) * dist;
        const y = Math.sin(sp.a) * dist;
        const op = Math.max(0, 1 - elapsed);
        return (
          <span key={sp.id} style={{
            position: 'absolute', left: '50%', top: '62%',
            width: 2, height: 2, borderRadius: '999px',
            background: '#F5F5F0',
            transform: `translate(${x - 1}px, ${y - 1}px)`,
            opacity: op * 0.9,
            boxShadow: '0 0 6px rgba(245,245,240,0.8)',
          }} />
        );
      })}

      <style>{`
        @keyframes sparkPulse {
          0% { transform: scale(0.3); opacity: 0.2; }
          40% { transform: scale(2.2); opacity: 1; }
          100% { transform: scale(0.6); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

// PageWaves — listens for exd:wave events, draws expanding rings full-page
const PageWaves = () => {
  const [waves, setWaves] = React.useState([]);
  React.useEffect(() => {
    const onWave = () => {
      const id = Math.random();
      setWaves((w) => [...w, { id, born: performance.now() }]);
      setTimeout(() => setWaves((w) => w.filter((wv) => wv.id !== id)), 2400);
    };
    window.addEventListener('exd:wave', onWave);
    return () => window.removeEventListener('exd:wave', onWave);
  }, []);
  return (
    <div style={{
      position: 'fixed', inset: 0, pointerEvents: 'none',
      zIndex: 50, overflow: 'hidden',
    }}>
      {waves.map((w) => (
        <span key={w.id} style={{
          position: 'absolute', left: '50%', top: '20%',
          width: '40px', height: '40px',
          marginLeft: '-20px', marginTop: '-20px',
          borderRadius: '999px',
          border: '1px solid rgba(245,245,240,0.4)',
          animation: 'pageWave 2200ms cubic-bezier(0.16,1,0.3,1) forwards',
        }} />
      ))}
      <style>{`
        @keyframes pageWave {
          0%   { transform: scale(0.2); opacity: 0.9; border-width: 1.5px; }
          100% { transform: scale(60); opacity: 0; border-width: 0.5px; }
        }
      `}</style>
    </div>
  );
};

// DottedCircle — decorative dotted-circle illustration from PDF
const DottedCircle = ({ size = 200, dots = 60, style = {}, spin = 60 }) => {
  const els = [];
  for (let i = 0; i < dots; i++) {
    const a = (i / dots) * Math.PI * 2;
    els.push(
      <span key={i} style={{
        position: 'absolute', left: '50%', top: '50%',
        width: 2, height: 2, borderRadius: '999px',
        background: 'rgba(245,245,240,0.4)',
        transform: `rotate(${(i / dots) * 360}deg) translateY(-${size / 2}px)`,
        transformOrigin: '0 0',
      }} />
    );
  }
  return (
    <div style={{
      position: 'absolute', width: size, height: size,
      animation: `slowSpin ${spin}s linear infinite`,
      pointerEvents: 'none',
      ...style,
    }}>
      {els}
      <style>{`
        @keyframes slowSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

// CrossMark — small + decorative mark
const CrossMark = ({ size = 14, style = {} }) => (
  <span style={{
    position: 'absolute', display: 'inline-block',
    width: size, height: size, color: 'rgba(245,245,240,0.35)',
    pointerEvents: 'none',
    ...style,
  }}>
    <svg viewBox="0 0 14 14" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1">
      <line x1="7" y1="0" x2="7" y2="14" />
      <line x1="0" y1="7" x2="14" y2="7" />
    </svg>
  </span>
);

Object.assign(window, { Hands, PageWaves, DottedCircle, CrossMark });
