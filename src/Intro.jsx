// Intro — "Welcome / 01" — large editorial paragraph with word-by-word fade
const Intro = () => {
  useReveal();

  return (
    <Section id="intro" top={false}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '64px', alignItems: 'start' }}>
        <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Eyebrow num={0}>Welcome</Eyebrow>
          <p style={{
            fontFamily: "'Instrument Serif', serif", fontStyle: 'italic',
            fontSize: '34px', lineHeight: 1.15, color: '#F5F5F0',
            letterSpacing: '-0.02em',
            marginTop: '8px'
          }}>
            "A good design can never be completed."
          </p>
          <span style={{
            fontSize: '12px',
            color: '#444340', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: "serif"
          }}>— Studio note, 2024</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <p className="reveal" data-delay="80" style={{
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: 'clamp(28px, 3vw, 44px)', fontWeight: 500,
            lineHeight: 1.25, letterSpacing: '-0.025em',
            color: '#F5F5F0',
            textWrap: 'pretty'
          }}>
            Every brand begins with an idea. But turning that idea into a meaningful digital presence demands <span className="serif-it" style={{ color: '#F5F5F0' }}>structure, taste,</span> and strategic clarity.
          </p>
          <p className="reveal" data-delay="200" style={{
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: '18px', lineHeight: 1.7, color: '#888780',
            maxWidth: '620px',
            textWrap: 'pretty'
          }}>
            From strategy to launch, every stage is designed to multiply business impact — not just build beautiful screens. This is the system behind that work.
          </p>
        </div>
      </div>
    </Section>);

};

Object.assign(window, { Intro });