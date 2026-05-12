// Header — top nav with scroll progress bar + scroll-spy active section
const Header = () => {
  const progress = useScrollProgress();
  const active = useActiveSection(['top','phases','approach','build','launch','partnership','pricing','contact']);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => { setScrolled(progress > 0.005); }, [progress]);

  const links = [
    { id: 'phases',      label: 'Process' },
    { id: 'approach',    label: 'Approach' },
    { id: 'build',       label: 'Build' },
    { id: 'launch',      label: 'Launch' },
    { id: 'partnership', label: 'Partnership' },
    { id: 'pricing',     label: 'Pricing' },
  ];

  const go = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 64, behavior: 'smooth' });
  };

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      borderBottom: '1px solid ' + (scrolled ? 'rgba(245,245,240,0.08)' : 'transparent'),
      background: scrolled ? 'rgba(10,10,10,0.78)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
      transition: 'background 300ms, border-color 300ms',
    }}>
      <div style={{
        maxWidth: '1240px', margin: '0 auto', height: '64px', padding: '0 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Wordmark */}
        <a href="#top" onClick={(e) => { e.preventDefault(); go('top'); }} style={{
          display: 'flex', alignItems: 'baseline', gap: '8px',
          fontFamily: "'Plus Jakarta Sans',sans-serif",
          whiteSpace: 'nowrap',
        }}>
          <span style={{ fontSize: '15px', fontWeight: 800, letterSpacing: '-0.03em', color: '#F5F5F0' }}>EXD</span>
          <span style={{ fontSize: '12px', color: '#888780', letterSpacing: '0.04em' }}>· Surya</span>
        </a>

        {/* Nav links */}
        <nav style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
          {links.map(l => (
            <button key={l.id}
              onClick={() => go(l.id)}
              style={{
                background: 'none', border: 'none', cursor: 'none',
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize: '13px', fontWeight: 500,
                color: active === l.id ? '#F5F5F0' : '#888780',
                padding: '8px 14px', borderRadius: '6px',
                letterSpacing: '-0.005em',
                transition: 'color 180ms, background 180ms',
                position: 'relative',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = '#F5F5F0'; e.currentTarget.style.background = 'rgba(245,245,240,0.04)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = active === l.id ? '#F5F5F0' : '#888780'; e.currentTarget.style.background = 'transparent'; }}
            >
              {l.label}
              {active === l.id && (
                <span style={{
                  position: 'absolute', left: '50%', bottom: '2px',
                  width: '4px', height: '4px', marginLeft: '-2px',
                  background: '#F5F5F0', borderRadius: '999px',
                }} />
              )}
            </button>
          ))}
          <button onClick={() => go('contact')} style={{
            marginLeft: '12px',
            background: '#F5F5F0', color: '#0A0A0A', cursor: 'none',
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: '13px', fontWeight: 600,
            padding: '8px 16px', borderRadius: '6px', border: 'none',
            letterSpacing: '-0.01em', transition: 'opacity 150ms',
            whiteSpace: 'nowrap',
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >Book a call</button>
        </nav>
      </div>

      {/* Scroll progress bar */}
      <div style={{
        position: 'absolute', left: 0, bottom: 0,
        height: '1px', width: `${progress * 100}%`,
        background: '#F5F5F0',
        boxShadow: '0 0 12px rgba(245,245,240,0.6)',
        transition: 'width 80ms linear',
      }} />
    </header>
  );
};

Object.assign(window, { Header });
