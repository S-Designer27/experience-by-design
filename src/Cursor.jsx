// Custom cursor — small dot + larger ring that lags + grows over interactive elements
const Cursor = () => {
  const dotRef = React.useRef(null);
  const ringRef = React.useRef(null);
  const labelRef = React.useRef(null);
  const stateRef = React.useRef({ x: 0, y: 0, tx: 0, ty: 0, scale: 1, label: '' });

  React.useEffect(() => {
    const s = stateRef.current;
    const onMove = (e) => {
      s.tx = e.clientX; s.ty = e.clientY;
      const dot = dotRef.current;
      if (dot) {
        dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };
    const onOver = (e) => {
      let target = e.target;
      let kind = null;
      let label = '';
      while (target && target !== document.body) {
        if (target.dataset && target.dataset.cursor) {
          kind = target.dataset.cursor;
          label = target.dataset.cursorLabel || '';
          break;
        }
        const tag = (target.tagName || '').toLowerCase();
        if (tag === 'a' || tag === 'button' || target.role === 'button') {
          kind = 'link'; break;
        }
        target = target.parentNode;
      }
      s.scale = kind === 'magnet' ? 2.2 : kind === 'link' ? 1.6 : 1;
      s.label = label;
      if (labelRef.current) {
        labelRef.current.textContent = label;
        labelRef.current.style.opacity = label ? '1' : '0';
      }
    };
    let raf;
    const tick = () => {
      s.x += (s.tx - s.x) * 0.16;
      s.y += (s.ty - s.y) * 0.16;
      const ring = ringRef.current;
      if (ring) {
        ring.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) scale(${s.scale})`;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, []);

  // Hide on touch devices
  if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(hover: none)').matches) return null;

  return (
    <React.Fragment>
      <div ref={ringRef} style={{
        position: 'fixed', top: 0, left: 0, width: '32px', height: '32px',
        marginLeft: '-16px', marginTop: '-16px',
        border: '1px solid rgba(245,245,240,0.5)', borderRadius: '999px',
        pointerEvents: 'none', zIndex: 9999,
        transition: 'transform 250ms cubic-bezier(0.16,1,0.3,1)',
        mixBlendMode: 'difference',
      }} />
      <div ref={dotRef} style={{
        position: 'fixed', top: 0, left: 0, width: '4px', height: '4px',
        marginLeft: '-2px', marginTop: '-2px',
        background: '#F5F5F0', borderRadius: '999px',
        pointerEvents: 'none', zIndex: 10000,
        mixBlendMode: 'difference',
      }} />
    </React.Fragment>
  );
};

Object.assign(window, { Cursor });
