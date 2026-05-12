// App — root composition + Tweaks panel
const TWEAKS = /*EDITMODE-BEGIN*/{
  "accent": "#F5F5F0",
  "bg": "#0A0A0A",
  "showCursor": true,
  "showGrain": true,
  "headlineMode": "italic",
  "marqueeOn": true
}/*EDITMODE-END*/;

const App = () => {
  const [tweaks, setTweak] = useTweaks(TWEAKS);

  // Apply tweaks live to body
  React.useEffect(() => {
    document.body.style.background = tweaks.bg;
    document.body.style.cursor = tweaks.showCursor ? 'none' : 'auto';
    const grain = document.querySelector('style#__grain');
    if (!grain) {
      const s = document.createElement('style');
      s.id = '__grain';
      document.head.appendChild(s);
    }
    document.querySelector('style#__grain').textContent =
      `body::before { opacity: ${tweaks.showGrain ? 0.025 : 0} !important; }`;
  }, [tweaks]);

  return (
    <React.Fragment>
      {tweaks.showCursor && <Cursor />}
      <PageWaves />
      <Header />
      <main>
        <Hero />
        <Intro />
        {tweaks.marqueeOn && <Marquee />}
        <Phases />
        <Problem />
        <Approach />
        <Build />
        <Launch />
        <Partnership />
        <Testimonial />
        <Pricing />
        <Footer />
      </main>

      <TweaksPanel title="Tweaks">
        <TweakSection title="Visuals">
          <TweakColor   label="Background"     value={tweaks.bg}        onChange={(v) => setTweak('bg', v)} />
          <TweakColor   label="Accent"         value={tweaks.accent}    onChange={(v) => setTweak('accent', v)} />
          <TweakToggle  label="Film grain"     value={tweaks.showGrain} onChange={(v) => setTweak('showGrain', v)} />
        </TweakSection>
        <TweakSection title="Behaviour">
          <TweakToggle  label="Custom cursor"  value={tweaks.showCursor} onChange={(v) => setTweak('showCursor', v)} />
          <TweakToggle  label="Phase marquee"  value={tweaks.marqueeOn}  onChange={(v) => setTweak('marqueeOn', v)} />
        </TweakSection>
      </TweaksPanel>
    </React.Fragment>
  );
};

// External recompile always wins — unmount any prior root from the inline cached bundle, then mount fresh
const __exdEl = document.getElementById('root');
if (__exdEl) {
  if (__exdEl.__exdRoot) {
    try { __exdEl.__exdRoot.unmount(); } catch (e) {}
  }
  const root = ReactDOM.createRoot(__exdEl);
  __exdEl.__exdRoot = root;
  __exdEl.__exdRooted = true;
  root.render(<App />);
}
