// Footer — contact form + giant wordmark + meta
const Footer = () => {
  useReveal();
  const [submitted, setSubmitted] = React.useState(false);
  const [hoveredField, setHoveredField] = React.useState(null);

  const inputStyle = (active) => ({
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid ' + (active ? '#F5F5F0' : 'rgba(245,245,240,0.14)'),
    color: '#F5F5F0',
    fontFamily: "'Plus Jakarta Sans',sans-serif",
    fontSize: '17px',
    padding: '14px 0',
    width: '100%',
    outline: 'none',
    transition: 'border-color 250ms cubic-bezier(0.16,1,0.3,1)',
  });

  return (
    <footer id="contact" style={{
      borderTop: '1px solid rgba(245,245,240,0.08)',
      padding: '120px 40px 32px',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '120px' }}>
        {/* Contact prompt */}
        <div className="reveal" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <Eyebrow num={8}>Contact</Eyebrow>
            <h2 style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              fontSize: 'clamp(40px, 5vw, 72px)', fontWeight: 700,
              letterSpacing: '-0.04em', lineHeight: 1.0, color: '#F5F5F0',
            }}>
              Looking for a Framer expert who thinks like a <span className="serif-it">strategist</span>, delivers like a partner?
            </h2>
            <p style={{
              fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '17px',
              color: '#888780', lineHeight: 1.7, maxWidth: '460px',
            }}>
              I'd love to help you design what's next. Reply within 24 hours, every time.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '11px', color: '#444340', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Email</span>
                <a href="mailto:surya27704@gmail.com" className="ul-link" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '20px', color: '#F5F5F0', alignSelf: 'flex-start' }}>surya27704@gmail.com</a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '11px', color: '#444340', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Phone</span>
                <a href="tel:+918015156804" className="ul-link" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '20px', color: '#F5F5F0', alignSelf: 'flex-start' }}>+91 80151 56804</a>
              </div>
              <div style={{ display: 'flex', gap: '24px', marginTop: '8px' }}>
                <a href="#" className="ul-link" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '14px', color: '#888780' }}>LinkedIn — suryadoesdesign</a>
                <a href="#" className="ul-link" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '14px', color: '#888780' }}>Instagram — me.suryaa_</a>
              </div>
            </div>
          </div>

          {/* Form */}
          {submitted ? (
            <div style={{
              padding: '48px',
              border: '1px solid rgba(245,245,240,0.14)',
              borderRadius: '12px',
              display: 'flex', flexDirection: 'column', gap: '12px',
              alignSelf: 'flex-start',
              animation: 'panelIn 600ms cubic-bezier(0.16,1,0.3,1) both',
            }}>
              <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#3D9970' }}>Sent</span>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '28px', fontWeight: 600, color: '#F5F5F0', letterSpacing: '-0.02em' }}>Got it. Talk soon.</h3>
              <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '15px', color: '#888780', lineHeight: 1.6 }}>You'll hear from me within 24 hours, usually less.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { id: 'name', label: '01 — Your name',  type: 'text',  placeholder: 'Surya Pratap' },
                { id: 'email', label: '02 — Email',      type: 'email', placeholder: 'you@studio.com' },
                { id: 'company', label: '03 — Company',  type: 'text',  placeholder: 'What are you building?' },
                { id: 'budget', label: '04 — Budget',    type: 'text',  placeholder: '$1,500 — $10k+' },
              ].map((f) => (
                <div key={f.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '20px' }}>
                  <label style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#444340' }}>{f.label}</label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    onFocus={() => setHoveredField(f.id)}
                    onBlur={() => setHoveredField(null)}
                    style={inputStyle(hoveredField === f.id)}
                  />
                </div>
              ))}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '24px' }}>
                <label style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#444340' }}>05 — What are you building?</label>
                <textarea
                  rows={3}
                  placeholder="One paragraph. Goals, audience, where you're stuck."
                  onFocus={() => setHoveredField('msg')}
                  onBlur={() => setHoveredField(null)}
                  style={{ ...inputStyle(hoveredField === 'msg'), resize: 'vertical', minHeight: '64px' }}
                />
              </div>
              <CTA variant="primary" {...magnetic()} style={{ alignSelf: 'flex-start' }}>
                Send enquiry <ArrowR />
              </CTA>
            </form>
          )}
        </div>

        {/* Giant wordmark */}
        <div className="reveal" style={{
          fontFamily: "'Plus Jakarta Sans',sans-serif",
          fontSize: 'clamp(120px, 22vw, 320px)', fontWeight: 800,
          letterSpacing: '-0.06em', lineHeight: 0.85,
          color: '#F5F5F0', textAlign: 'center',
          background: 'linear-gradient(180deg, #F5F5F0 0%, #444340 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          backgroundClip: 'text', userSelect: 'none',
        }}>
          EXD<span style={{ verticalAlign: 'super', fontSize: '0.25em', WebkitTextFillColor: '#444340' }}>®</span>
        </div>

        {/* Meta row */}
        <div style={{
          paddingTop: '24px',
          borderTop: '1px solid rgba(245,245,240,0.08)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '16px',
          fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '12px', color: '#888780',
          letterSpacing: '0.04em',
        }}>
          <span>© 2026 Experience By Design — Surya Pratap</span>
          <span style={{ display: 'inline-flex', gap: '6px', alignItems: 'center' }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: '#3D9970', boxShadow: '0 0 8px #3D9970' }} />
            Booking 1 slot for May 2026
          </span>
          <span>Bangalore — remote worldwide</span>
        </div>
      </div>
    </footer>
  );
};

Object.assign(window, { Footer });
