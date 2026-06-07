import { useRef, useEffect, useState } from 'react';

const TEAM = [
  { name: 'Rahul Verma', role: 'CEO & Founder', avatar: 'RV', bg: 'var(--blue-light)', color: 'var(--blue-mid)' },
  { name: 'Neha Gupta', role: 'Head of AI', avatar: 'NG', bg: 'var(--green-light)', color: 'var(--green-mid)' },
  { name: 'Karan Singh', role: 'Lead Developer', avatar: 'KS', bg: 'var(--amber-light)', color: 'var(--amber-mid)' },
  { name: 'Pooja Sharma', role: 'Marketing Head', avatar: 'PS', bg: 'var(--pink-light)', color: 'var(--pink-mid)' },
];

const VALUES = [
  { icon: '🚀', label: 'Innovation First' },
  { icon: '🎯', label: 'Results Driven' },
  { icon: '🤝', label: 'Client Focused' },
  { icon: '🔒', label: '100% Transparent' },
];

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.12 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(28px)',
      transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
    }}>{children}</div>
  );
}

export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3.5rem', alignItems: 'center' }}>

          {/* Left */}
          <FadeIn>
            <div className="section-eyebrow">About Us</div>
            <h2 className="section-title">Building the Future of Work & Business</h2>
            <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.82, marginBottom: 14 }}>
              NexaWorks was founded with one mission: to empower individuals and businesses with the tools, technology, and talent they need to succeed in today's fast-paced world.
            </p>
            <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.82, marginBottom: 28 }}>
              From fresh graduates landing their dream jobs with our AI career tools, to startups scaling 10x with our digital marketing strategies — we've seen it all and we're just getting started.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {VALUES.map(v => (
                <div key={v.label} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  background: 'white', padding: '12px 14px',
                  borderRadius: 12, border: '0.5px solid var(--border)',
                  fontSize: 13, fontWeight: 500,
                }}>
                  <span style={{ fontSize: 18 }}>{v.icon}</span>{v.label}
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Right — Team */}
          <FadeIn delay={0.2}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Meet the Team
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {TEAM.map(m => (
                <div key={m.name} style={{
                  background: 'white', border: '0.5px solid var(--border)',
                  borderRadius: 16, padding: '1.25rem', textAlign: 'center',
                  transition: 'var(--transition)',
                }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}>
                  <div style={{
                    width: 50, height: 50, borderRadius: '50%',
                    background: m.bg, color: m.color,
                    fontWeight: 700, fontSize: 16,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 10px',
                  }}>{m.avatar}</div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{m.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>{m.role}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
