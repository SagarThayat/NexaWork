import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Home', id: 'home', section: null },
  { label: 'Services', id: 'services', section: 'services' },
  { label: 'About', id: 'about', section: 'about' },
  { label: 'Portfolio', id: 'portfolio', section: 'portfolio' },
  { label: 'Testimonials', id: 'testimonials', section: 'testimonials' },
  { label: 'Contact', id: 'contact', section: 'contact' },
];

export default function Navbar({ onNavigate, activePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (link) => {
    setMenuOpen(false);
    if (activePage !== 'home') {
      onNavigate('home');
      setTimeout(() => {
        if (link.section) {
          const el = document.getElementById(link.section);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      if (link.section) {
        const el = document.getElementById(link.section);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '0.5px solid #e8e8e8' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        {/* Logo */}
        <button onClick={() => onNavigate('home')} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700,
          color: 'var(--blue-deep)', letterSpacing: '-0.5px',
        }}>
          NexaWorks
        </button>

        {/* Desktop Links */}
        <div className="desktop-only" style={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {NAV_LINKS.map(link => (
            <button key={link.id} onClick={() => handleNav(link)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '8px 13px', borderRadius: 8,
              fontSize: 14, fontWeight: 400,
              color: 'var(--text-secondary)',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--blue-deep)'; e.currentTarget.style.background = 'var(--blue-light)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.background = 'none'; }}>
              {link.label}
            </button>
          ))}
          <div style={{ display: 'flex', gap: 8, marginLeft: 8 }}>
            <button onClick={() => onNavigate('mock-interview')} className="btn btn-outline" style={{ padding: '8px 16px', fontSize: 13 }}>
              🎤 Mock Interview
            </button>
            <button onClick={() => handleNav({ section: 'contact' })} className="btn btn-primary" style={{ padding: '8px 18px', fontSize: 13 }}>
              Get Started
            </button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: 'white', borderTop: '0.5px solid #e8e8e8',
          padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: 4,
        }}>
          {NAV_LINKS.map(link => (
            <button key={link.id} onClick={() => handleNav(link)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '12px 14px', borderRadius: 8, fontSize: 15,
              color: 'var(--text-primary)', textAlign: 'left',
              fontFamily: 'var(--font-body)',
            }}>
              {link.label}
            </button>
          ))}
          <button onClick={() => { onNavigate('mock-interview'); setMenuOpen(false); }}
            className="btn btn-outline" style={{ marginTop: 8 }}>🎤 Mock Interview</button>
          <button onClick={() => { handleNav({ section: 'contact' }); }}
            className="btn btn-primary" style={{ marginTop: 6 }}>Get Started</button>
        </div>
      )}
    </nav>
  );
}
