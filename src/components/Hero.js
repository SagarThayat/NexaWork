import { useEffect, useRef, useState } from 'react';

const STATS = [
  { value: '500+', label: 'Happy Clients' },
  { value: '1200+', label: 'Projects Done' },
  { value: '98%', label: 'Satisfaction' },
  { value: '8+ Yrs', label: 'Experience' },
];

export default function Hero({ onNavigate }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fbff 0%, #EAF3DE 50%, #f8fbff 100%)',
      display: 'flex', alignItems: 'center',
      padding: '80px 0 3rem',
    }}>
      <div className="container" style={{ width: '100%' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '3.5rem', alignItems: 'center',
        }}>
          {/* Left */}
          <div style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.7s ease',
          }}>
            <div className="badge" style={{ background: 'var(--blue-light)', color: 'var(--blue-mid)', marginBottom: 22 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--blue-mid)', display: 'inline-block' }}></span>
              India's #1 Multi-Service Platform
            </div>

            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(34px, 5vw, 56px)',
              fontWeight: 700, lineHeight: 1.12, marginBottom: 20, color: '#0a0a0a',
            }}>
              Grow Your Career &<br />
              <span style={{ color: 'var(--blue-mid)' }}>Business</span> With AI
            </h1>

            <p style={{ fontSize: 17, color: 'var(--text-secondary)', lineHeight: 1.78, marginBottom: 32, maxWidth: 480 }}>
              AI-powered career tools, digital marketing, IT solutions, and professional coaching — everything under one roof to help you succeed.
            </p>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 40 }}>
              <button className="btn btn-primary btn-lg" onClick={() => scrollTo('services')}>
                Explore Services →
              </button>
              <button className="btn btn-outline btn-lg" onClick={() => onNavigate('mock-interview')}>
                🎤 Try Mock Interview
              </button>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
              {STATS.map((s, i) => (
                <div key={s.label} style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(20px)',
                  transition: `all 0.6s ease ${0.2 + i * 0.1}s`,
                }}>
                  <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--blue-deep)' }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — floating card */}
          <div style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease 0.2s',
          }}>
            <div style={{
              background: 'white', borderRadius: 24,
              padding: '1.75rem', boxShadow: 'var(--shadow-lg)',
              border: '0.5px solid var(--border)',
            }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 14 }}>Our Services</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
                {[
                  { icon: '🤖', label: 'AI Career Platform', bg: 'var(--blue-light)', color: 'var(--blue-mid)' },
                  { icon: '📈', label: 'Digital Marketing', bg: 'var(--green-light)', color: 'var(--green-mid)' },
                  { icon: '💻', label: 'IT & Software', bg: 'var(--amber-light)', color: 'var(--amber-mid)' },
                  { icon: '🎓', label: 'Coaching', bg: 'var(--pink-light)', color: 'var(--pink-mid)' },
                ].map(item => (
                  <div key={item.label} style={{
                    background: item.bg, borderRadius: 14, padding: '14px 12px',
                    cursor: 'pointer', transition: 'transform 0.2s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
                    <div style={{ fontSize: 24, marginBottom: 6 }}>{item.icon}</div>
                    <div style={{ fontSize: 12, fontWeight: 500, color: item.color, lineHeight: 1.3 }}>{item.label}</div>
                  </div>
                ))}
              </div>

              {/* ATS Score bar */}
              <div style={{ background: 'var(--bg-soft)', borderRadius: 12, padding: '12px 14px', border: '0.5px solid var(--blue-light)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Your AI Resume ATS Score</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--success)' }}>87/100</span>
                </div>
                <div style={{ height: 8, background: '#e0e0e0', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ width: '87%', height: '100%', background: 'var(--success)', borderRadius: 4 }}></div>
                </div>
                <div style={{ fontSize: 11, color: 'var(--success)', marginTop: 5 }}>✓ ATS Optimized Resume</div>
              </div>
            </div>

            {/* Floating badges */}
            <div style={{
              display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap', justifyContent: 'center',
            }}>
              {['Mock Interview', 'Resume Builder', 'ATS Checker', 'Resume Fixer'].map(t => (
                <span key={t} style={{
                  background: 'white', border: '0.5px solid var(--border)',
                  borderRadius: 20, padding: '6px 14px', fontSize: 12,
                  fontWeight: 500, color: 'var(--text-secondary)',
                  boxShadow: 'var(--shadow-sm)',
                }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
