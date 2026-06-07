import { useRef, useEffect, useState } from 'react';

const PROJECTS = [
  { title: 'AI Resume Platform', cat: 'AI Product', bg: 'var(--blue-light)', accent: 'var(--blue-mid)', desc: 'Full-stack AI tool with ATS scoring, mock interviews, and resume builder.' },
  { title: 'E-commerce Growth', cat: 'Digital Marketing', bg: 'var(--green-light)', accent: 'var(--green-mid)', desc: '320% traffic increase in 6 months using SEO, SEM, and content strategy.' },
  { title: 'FinTech Dashboard', cat: 'IT / Software', bg: 'var(--amber-light)', accent: 'var(--amber-mid)', desc: 'Real-time financial analytics dashboard for a leading NBFC in India.' },
  { title: 'EdTech LMS', cat: 'Coaching', bg: 'var(--pink-light)', accent: 'var(--pink-mid)', desc: 'Learning management system with live classes, quizzes, and certificates.' },
  { title: 'Healthcare Portal', cat: 'IT / Software', bg: 'var(--teal-light)', accent: 'var(--teal-mid)', desc: 'Patient management system with appointment booking and telemedicine.' },
  { title: 'Brand Revamp', cat: 'Digital Marketing', bg: '#FCEBEB', accent: 'var(--danger)', desc: 'Complete brand identity overhaul leading to 2x brand recall improvement.' },
];

const CATEGORIES = ['All', 'AI Product', 'Digital Marketing', 'IT / Software', 'Coaching'];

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
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(24px)',
      transition: `opacity 0.55s ease ${delay}s, transform 0.55s ease ${delay}s`,
    }}>{children}</div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? PROJECTS : PROJECTS.filter(p => p.cat === active);

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <FadeIn>
          <div className="section-head text-center">
            <div className="section-eyebrow">Our Work</div>
            <h2 className="section-title">Projects We're Proud Of</h2>
            <p className="section-sub">Real results for real clients across industries.</p>
          </div>
        </FadeIn>

        {/* Filter tabs */}
        <FadeIn delay={0.1}>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setActive(cat)} style={{
                padding: '8px 18px', borderRadius: 20, fontSize: 13, fontWeight: 500,
                border: '0.5px solid',
                borderColor: active === cat ? 'var(--blue-mid)' : 'var(--border)',
                background: active === cat ? 'var(--blue-light)' : 'white',
                color: active === cat ? 'var(--blue-mid)' : 'var(--text-secondary)',
                cursor: 'pointer', transition: 'var(--transition)',
              }}>{cat}</button>
            ))}
          </div>
        </FadeIn>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          {filtered.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.08}>
              <div style={{
                background: p.bg, borderRadius: 18,
                padding: '2rem 1.5rem', minHeight: 170,
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                cursor: 'pointer', transition: 'var(--transition)',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: p.accent, textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: 10 }}>{p.cat}</div>
                  <div style={{ fontSize: 19, fontWeight: 500, color: p.accent, marginBottom: 10 }}>{p.title}</div>
                  <p style={{ fontSize: 13, color: p.accent, opacity: 0.75, lineHeight: 1.6 }}>{p.desc}</p>
                </div>
                <div style={{ marginTop: 16, fontSize: 13, color: p.accent, fontWeight: 500 }}>View Case Study →</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
