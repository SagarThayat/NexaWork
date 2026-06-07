const FOOTER_LINKS = {
  Services: ['AI Career Platform', 'Digital Marketing', 'IT & Software', 'Coaching & Education'],
  Company: ['About Us', 'Portfolio', 'Testimonials', 'Careers'],
  'AI Tools': ['Mock Interview', 'Resume Builder', 'ATS Checker', 'Resume Fixer'],
};

export default function Footer({ onNavigate }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const toolPages = {
    'Mock Interview': 'mock-interview',
    'Resume Builder': 'resume-builder',
    'ATS Checker': 'ats-checker',
    'Resume Fixer': 'resume-fixer',
  };

  return (
    <footer style={{ background: 'var(--navy)', color: 'white', padding: '4rem 0 1.5rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>
          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <button onClick={() => onNavigate('home')} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-display)', fontSize: 22,
              fontWeight: 700, color: 'white', marginBottom: 14, display: 'block',
            }}>NexaWorks</button>
            <p style={{ fontSize: 13, color: '#8899aa', lineHeight: 1.75, maxWidth: 240, marginBottom: 20 }}>
              Empowering careers and businesses with AI, marketing, tech, and coaching — all under one roof.
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              {['🔗', '🐦', '📷', '▶️'].map((icon, i) => (
                <button key={i} style={{
                  width: 36, height: 36, borderRadius: 9,
                  background: '#1e2d42', border: 'none', color: 'white',
                  fontSize: 15, cursor: 'pointer', transition: 'var(--transition)',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = '#2a3f5c'}
                  onMouseLeave={e => e.currentTarget.style.background = '#1e2d42'}>
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'white', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 16 }}>
                {title}
              </div>
              {links.map(link => (
                <button key={link} onClick={() => {
                  if (toolPages[link]) { onNavigate(toolPages[link]); }
                  else if (link === 'About Us') scrollTo('about');
                  else if (link === 'Portfolio') scrollTo('portfolio');
                  else if (link === 'Testimonials') scrollTo('testimonials');
                  else if (link === 'Careers') scrollTo('contact');
                  else scrollTo('services');
                }} style={{
                  display: 'block', background: 'none', border: 'none',
                  color: '#8899aa', fontSize: 13, marginBottom: 10,
                  cursor: 'pointer', textAlign: 'left', fontFamily: 'var(--font-body)',
                  transition: 'color 0.2s', padding: 0,
                }}
                  onMouseEnter={e => e.currentTarget.style.color = 'white'}
                  onMouseLeave={e => e.currentTarget.style.color = '#8899aa'}>
                  {link}
                </button>
              ))}
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'white', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 16 }}>
              Newsletter
            </div>
            <p style={{ fontSize: 13, color: '#8899aa', lineHeight: 1.65, marginBottom: 14 }}>
              Career tips aur latest updates paayein — bilkul free.
            </p>
            <div style={{ display: 'flex', gap: 0 }}>
              <input placeholder="Email daalen..." style={{
                flex: 1, padding: '10px 13px', borderRadius: '9px 0 0 9px',
                border: '0.5px solid #2a3f5c', background: '#1e2d42',
                color: 'white', fontSize: 13, fontFamily: 'var(--font-body)', outline: 'none',
              }} />
              <button className="btn btn-primary" style={{
                borderRadius: '0 9px 9px 0', padding: '10px 14px', fontSize: 13, whiteSpace: 'nowrap',
              }}>
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '0.5px solid #1e2d42', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ fontSize: 12, color: '#556677' }}>
            © 2026 NexaWorks. All rights reserved. Made with ❤️ in India.
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
              <button key={l} style={{
                background: 'none', border: 'none', color: '#556677',
                fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font-body)',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'}
                onMouseLeave={e => e.currentTarget.style.color = '#556677'}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
