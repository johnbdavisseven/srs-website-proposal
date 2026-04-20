// Nav.jsx — top navigation
const Nav = () => {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navStyle = {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: scrolled ? 'color-mix(in oklab, var(--bg) 85%, transparent)' : 'transparent',
    backdropFilter: scrolled ? 'blur(16px) saturate(140%)' : 'none',
    WebkitBackdropFilter: scrolled ? 'blur(16px) saturate(140%)' : 'none',
    borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
    transition: 'background .3s, border-color .3s',
  };

  const rowStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 72,
  };

  const linkWrap = {
    display: 'flex', gap: 28, alignItems: 'center',
    fontSize: 14, color: 'var(--ink-2)', fontWeight: 500,
  };

  const ctaWrap = { display: 'flex', gap: 10, alignItems: 'center' };

  return (
    <nav style={navStyle}>
      <div className="container" style={rowStyle}>
        <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <LogoMark />
          <span style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            letterSpacing: '-0.01em',
            fontSize: 15,
          }}>Supreme Rental Services</span>
        </a>
        <div style={linkWrap} className="nav-links">
          <a href="#equipment" className="nav-link">Equipment</a>
          <a href="#portal" className="nav-link">Customer Portal</a>
          <a href="#service-area" className="nav-link">Service Area</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#careers" className="nav-link">Careers</a>
        </div>
        <div style={ctaWrap}>
          <a href="#contact" className="btn btn-ghost" style={{ padding: '10px 16px', fontSize: 13 }}>
            <PhoneIcon /> 24/7 Dispatch
          </a>
          <a href="#quote" className="btn btn-primary" style={{ padding: '10px 18px', fontSize: 13 }}>
            Request Quote <span className="arrow">→</span>
          </a>
        </div>
      </div>
      <style>{`
        @media (max-width: 1060px) {
          .nav-links { display: none !important; }
        }
      `}</style>
    </nav>
  );
};

const LogoMark = () => (
  <div style={{
    width: 34, height: 34,
    borderRadius: 6,
    background: 'var(--brand-primary)',
    display: 'grid', placeItems: 'center',
    color: '#fff',
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: 13,
    letterSpacing: '-0.02em',
    border: '2px solid var(--ink)',
    boxShadow: '2px 2px 0 var(--ink)',
    fontStyle: 'italic',
  }}>SRS</div>
);

const PhoneIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

window.Nav = Nav;
window.LogoMark = LogoMark;
