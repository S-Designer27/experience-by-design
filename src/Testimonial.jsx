// Testimonial — single quote band
const Testimonial = () => {
  useReveal();
  return (
    <Section id="testimonial" style={{ padding: '120px 40px' }}>
      <div className="reveal" style={{
        display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '64px', alignItems: 'center',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Eyebrow>Client voice</Eyebrow>
          <div style={{
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontSize: '13px', color: '#888780',
          }}>
            <div style={{ color: '#F5F5F0', fontWeight: 600 }}>Aasuri</div>
            <div>CEO · 2024 engagement</div>
          </div>
        </div>
        <blockquote style={{
          fontFamily: "'Instrument Serif', serif", fontStyle: 'italic',
          fontSize: 'clamp(28px, 3.4vw, 44px)', lineHeight: 1.25,
          letterSpacing: '-0.015em', color: '#F5F5F0',
          margin: 0,
        }}>
          <span style={{ color: '#888780' }}>"His design sense, technical expertise, and ability to translate ideas into a</span> clean, functional, and visually appealing website <span style={{ color: '#888780' }}>truly impressed me."</span>
        </blockquote>
      </div>
    </Section>
  );
};

Object.assign(window, { Testimonial });
