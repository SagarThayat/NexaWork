import { useRef, useEffect, useState } from 'react';

const TESTIMONIALS = [
  { name: 'Priya Sharma', role: 'Product Manager, TechCorp', avatar: 'PS', bg: 'var(--blue-light)', color: 'var(--blue-mid)', stars: 5, text: 'Their AI Career Platform completely transformed my job search. I landed my dream job in just 3 weeks after using the mock interview feature. The feedback was incredibly accurate!' },
  { name: 'Arjun Mehta', role: 'Founder, StartupX', avatar: 'AM', bg: 'var(--green-light)', color: 'var(--green-mid)', stars: 5, text: 'The digital marketing team tripled our organic traffic in 4 months. Incredible results, professional team, and fully transparent reporting. Best agency we have worked with.' },
  { name: 'Sneha Patel', role: 'CTO, InnovateCo', avatar: 'SP', bg: 'var(--amber-light)', color: 'var(--amber-mid)', stars: 5, text: 'Best IT partner we have ever worked with. They delivered our mobile app on time, on budget, and it works flawlessly. The team is responsive and highly skilled.' },
  { name: 'Vikram Nair', role: 'HR Director, GlobalCorp', avatar: 'VN', bg: 'var(--pink-light)', color: 'var(--pink-mid)', stars: 5, text: 'We used the corporate training program for 50 employees. The results were outstanding — measurable skill improvement within 30 days. Highly recommend their coaching services.' },
  { name: 'Anjali Gupta', role: 'Software Engineer, Amazon', avatar: 'AG', bg: 'var(--teal-light)', color: 'var(--teal-mid)', stars: 5, text: 'The ATS resume checker helped me understand exactly why I was not getting callbacks. After fixing my resume with their AI tool, I got 4 interview calls in one week!' },
];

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

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % TESTIMONIALS.length), 4500);
    return () => clearInterval(t);
  }, []);

  const t = TESTIMONIALS[active];

  return (
    <section id="testimonials" className="section section-alt">
      <div className="container">
        <FadeIn>
          <div className="section-head text-center">
            <div className="section-eyebrow">Client Love</div>
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="section-sub">Over 500 happy clients across India and beyond.</p>
          </div>
        </FadeIn>

        {/* Featured carousel */}
        <FadeIn delay={0.15}>
          <div style={{
            background: 'white', border: '0.5px solid var(--border)',
            borderRadius: 24, padding: '2.5rem', maxWidth: 700,
            margin: '0 auto 2rem', textAlign: 'center',
            boxShadow: 'var(--shadow-md)', transition: 'var(--transition)',
          }}>
            <div style={{ fontSize: 36, color: t.color, fontFamily: 'Georgia,serif', marginBottom: 10 }}>"</div>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 24, minHeight: 80 }}>{t.text}</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: t.bg, color: t.color,
                fontWeight: 700, fontSize: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{t.avatar}</div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{t.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.role}</div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: 20 }}>
              {'★★★★★'.split('').map((s, i) => (
                <span key={i} style={{ color: '#F5A623', fontSize: 16 }}>{s}</span>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: '2.5rem' }}>
          {TESTIMONIALS.map((_, i) => (
            <button key={i} onClick={() => setActive(i)} style={{
              width: active === i ? 24 : 8, height: 8, borderRadius: 4,
              background: active === i ? 'var(--blue-mid)' : 'var(--border)',
              border: 'none', cursor: 'pointer', transition: 'all 0.3s ease', padding: 0,
            }} />
          ))}
        </div>

        {/* Mini cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
          {TESTIMONIALS.map((tm, i) => (
            <div key={tm.name} onClick={() => setActive(i)} style={{
              background: 'white', border: `0.5px solid ${i === active ? 'var(--blue-mid)' : 'var(--border)'}`,
              borderRadius: 14, padding: '14px', cursor: 'pointer',
              transition: 'var(--transition)',
              transform: i === active ? 'scale(1.02)' : 'none',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: tm.bg, color: tm.color,
                  fontWeight: 700, fontSize: 12,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>{tm.avatar}</div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 500 }}>{tm.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{tm.role.split(',')[0]}</div>
                </div>
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.55, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{tm.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
