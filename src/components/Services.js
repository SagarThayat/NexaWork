import { useRef, useEffect, useState } from 'react';

const SERVICES = [
  {
    icon: '🤖', title: 'AI Career Platform', page: 'mock-interview',
    desc: 'Mock interviews, ATS resume builder, and career coaching powered by cutting-edge AI.',
    features: ['Mock Interviews', 'ATS Resume Builder', 'Career Coaching', 'Job Matching'],
    bg: 'var(--blue-light)', accent: 'var(--blue-mid)', deep: 'var(--blue-deep)',
  },
  {
    icon: '📈', title: 'Digital Marketing', page: null,
    desc: 'Data-driven strategies to grow your brand, increase traffic, and maximize ROI.',
    features: ['SEO & SEM', 'Social Media Marketing', 'Content Marketing', 'PPC Campaigns'],
    bg: 'var(--green-light)', accent: 'var(--green-mid)', deep: 'var(--green-deep)',
  },
  {
    icon: '💻', title: 'IT & Software', page: null,
    desc: 'Custom web & mobile apps, cloud solutions, and enterprise tech built to scale.',
    features: ['Web Development', 'Mobile Apps', 'Cloud Solutions', 'API Integration'],
    bg: 'var(--amber-light)', accent: 'var(--amber-mid)', deep: 'var(--amber-deep)',
  },
  {
    icon: '🎓', title: 'Coaching & Education', page: null,
    desc: 'Expert-led courses, workshops, and mentorship to upskill you or your team.',
    features: ['Live Workshops', '1-on-1 Mentorship', 'Online Courses', 'Corporate Training'],
    bg: 'var(--pink-light)', accent: 'var(--pink-mid)', deep: 'var(--pink-deep)',
  },
];

function FadeCard({ children, delay = 0 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(28px)',
      transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

export default function Services({ onNavigate }) {
  return (
    <section id="services" className="section">
      <div className="container">
        <FadeCard>
          <div className="section-head text-center">
            <div className="section-eyebrow">What We Offer</div>
            <h2 className="section-title">Services That Drive Results</h2>
            <p className="section-sub">Four powerful service pillars, one unified platform — everything you need to grow.</p>
          </div>
        </FadeCard>

        <div className="grid-auto">
          {SERVICES.map((s, i) => (
            <FadeCard key={s.title} delay={i * 0.1}>
              <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = s.accent; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}>

                <div style={{
                  width: 54, height: 54, borderRadius: 15,
                  background: s.bg, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 27, marginBottom: 16,
                }}>
                  {s.icon}
                </div>

                <h3 style={{ fontSize: 17, fontWeight: 500, marginBottom: 10, color: 'var(--text-primary)' }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 16, flex: 1 }}>{s.desc}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 18 }}>
                  {s.features.map(f => (
                    <span key={f} style={{
                      background: s.bg, color: s.accent,
                      fontSize: 11, fontWeight: 500, padding: '4px 10px', borderRadius: 20,
                    }}>{f}</span>
                  ))}
                </div>

                {s.page && (
                  <button onClick={() => onNavigate(s.page)} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Try Now →
                  </button>
                )}
                {!s.page && (
                  <button onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                    className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                    Get a Quote →
                  </button>
                )}
              </div>
            </FadeCard>
          ))}
        </div>
      </div>
    </section>
  );
}
