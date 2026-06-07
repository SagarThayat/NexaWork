import { useRef, useEffect, useState } from 'react';

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)',
      transition: `opacity 0.55s ease ${delay}s, transform 0.55s ease ${delay}s`,
    }}>{children}</div>
  );
}

const inputStyle = {
  width: '100%', padding: '11px 14px', borderRadius: 10,
  border: '0.5px solid #d0d8e8', background: 'white',
  fontSize: 14, fontFamily: 'var(--font-body)',
  outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s',
};

export default function Contact({ showToast }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Naam zaroori hai';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email daalen';
    if (!form.service) e.service = 'Service chunein';
    if (!form.message.trim() || form.message.length < 10) e.message = 'Message thoda lamba likhein';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      showToast('✅ Message send ho gaya! 24 ghante mein reply milega.');
    }, 1800);
  };

  const Field = ({ id, label, children, error }) => (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</label>
      {children}
      {error && <div style={{ fontSize: 11, color: 'var(--danger)', marginTop: 4 }}>⚠ {error}</div>}
    </div>
  );

  return (
    <section id="contact" className="section">
      <div className="container">
        <FadeIn>
          <div className="section-head text-center">
            <div className="section-eyebrow">Get In Touch</div>
            <h2 className="section-title">Let's Work Together</h2>
            <p className="section-sub">Tell us what you need — we reply within 24 hours, guaranteed.</p>
          </div>
        </FadeIn>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', alignItems: 'start' }}>
          {/* Info */}
          <FadeIn>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, marginBottom: 16 }}>Ready to grow?</h3>
              <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 28 }}>
                Whether you want to ace your next interview, scale your business, or build something new — we're here to help.
              </p>

              {[
                { icon: '📧', label: 'Email', val: 'hello@nexaworks.in' },
                { icon: '📞', label: 'Phone', val: '+91 98765 43210' },
                { icon: '📍', label: 'Location', val: 'Meerut, Uttar Pradesh, India' },
                { icon: '⏰', label: 'Hours', val: 'Mon–Sat, 9 AM – 7 PM IST' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', gap: 14, marginBottom: 18, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: 12, flexShrink: 0,
                    background: 'var(--blue-light)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontSize: 18,
                  }}>{item.icon}</div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>{item.label}</div>
                    <div style={{ fontSize: 14, color: 'var(--text-primary)' }}>{item.val}</div>
                  </div>
                </div>
              ))}

              {/* Social */}
              <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                {[['LinkedIn', '🔗'], ['Twitter', '🐦'], ['Instagram', '📷'], ['YouTube', '▶️']].map(([name, icon]) => (
                  <button key={name} title={name} style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: 'var(--bg-soft)', border: '0.5px solid var(--border)',
                    fontSize: 16, cursor: 'pointer', transition: 'var(--transition)',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--blue-light)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-soft)'; }}>
                    {icon}
                  </button>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={0.15}>
            <div style={{ background: 'var(--bg-soft)', border: '0.5px solid #e0eaf5', borderRadius: 20, padding: '2rem' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
                  <div style={{ fontSize: 52, marginBottom: 16 }}>🎉</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--blue-deep)', marginBottom: 10 }}>
                    Message Sent!
                  </h3>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 24 }}>
                    Shukriya! Hum 24 ghante mein aapko contact karenge.
                  </p>
                  <button className="btn btn-outline" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', service: '', message: '' }); }}>
                    Dobara bhejein
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <Field label="Aapka naam" error={errors.name}>
                      <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="Rahul Sharma" style={{ ...inputStyle, borderColor: errors.name ? 'var(--danger)' : '#d0d8e8' }}
                        onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'}
                        onBlur={e => e.target.style.borderColor = errors.name ? 'var(--danger)' : '#d0d8e8'} />
                    </Field>
                    <Field label="Phone" error={errors.phone}>
                      <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210" style={inputStyle}
                        onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'}
                        onBlur={e => e.target.style.borderColor = '#d0d8e8'} />
                    </Field>
                  </div>
                  <Field label="Email" error={errors.email}>
                    <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="rahul@email.com" style={{ ...inputStyle, borderColor: errors.email ? 'var(--danger)' : '#d0d8e8' }}
                      onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'}
                      onBlur={e => e.target.style.borderColor = errors.email ? 'var(--danger)' : '#d0d8e8'} />
                  </Field>
                  <Field label="Service chahiye" error={errors.service}>
                    <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}
                      style={{ ...inputStyle, borderColor: errors.service ? 'var(--danger)' : '#d0d8e8' }}>
                      <option value="">Service chunein...</option>
                      <option>AI Career Platform</option>
                      <option>Digital Marketing</option>
                      <option>IT & Software Development</option>
                      <option>Coaching & Education</option>
                      <option>Multiple Services</option>
                    </select>
                  </Field>
                  <Field label="Aapka message" error={errors.message}>
                    <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                      placeholder="Apni requirement batayein — hum poori koshish karenge madad karne ki..."
                      style={{ ...inputStyle, minHeight: 100, resize: 'vertical', borderColor: errors.message ? 'var(--danger)' : '#d0d8e8' }}
                      onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'}
                      onBlur={e => e.target.style.borderColor = errors.message ? 'var(--danger)' : '#d0d8e8'} />
                  </Field>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px', fontSize: 15, opacity: loading ? 0.7 : 1 }} disabled={loading}>
                    {loading ? '⏳ Bhejna ho raha hai...' : 'Message Bhejein →'}
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
