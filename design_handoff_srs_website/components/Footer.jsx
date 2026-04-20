// Safety.jsx + ContactBanner.jsx + Footer.jsx bundled
const SafetyBand = () => (
  <section id="safety" className="safety-band">
    <div className="container">
      <div className="safety-grid">
        <div>
          <div className="eyebrow" style={{ color: 'rgba(255,255,255,.7)' }}>
            <span className="dot"></span>SAFETY & COMPLIANCE
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(32px, 4vw, 56px)',
            letterSpacing: '-0.025em',
            lineHeight: 1.05,
            margin: '18px 0 20px',
            color: '#fff',
          }}>
            Safety isn't a poster on the wall.<br/>
            <span style={{ color: 'var(--accent-soft)', fontStyle: 'italic' }}>It's how we keep the phone ringing.</span>
          </h2>
          <p style={{ fontSize: 18, color: 'rgba(255,255,255,.75)', maxWidth: '52ch', lineHeight: 1.55, margin: 0 }}>
            We run a documented program — daily tailgates, pre-trip inspections, tank cert tracking, and incident reporting — that holds up to the toughest operator audit.
          </p>
        </div>
        <div className="safety-grid-right">
          <Cert label="ISNetworld" sub="Grade A" n="ISN"/>
          <Cert label="PEC Premier" sub="Current" n="PEC"/>
          <Cert label="Veriforce" sub="Compliant" n="VER"/>
          <Cert label="SafeLand USA" sub="All drivers" n="SL"/>
          <Cert label="DOT Rating" sub="Satisfactory" n="DOT"/>
          <Cert label="TCEQ" sub="Registered" n="TCEQ"/>
        </div>
      </div>
    </div>
    <style>{`
      .safety-band {
        background: var(--brand-primary-ink);
        padding: 96px 0;
        color: #fff;
        position: relative;
        overflow: hidden;
      }
      .safety-band::before {
        content: '';
        position: absolute;
        inset: 0;
        background:
          repeating-linear-gradient(45deg, rgba(255,255,255,0) 0, rgba(255,255,255,0) 30px, rgba(255,255,255,.015) 30px, rgba(255,255,255,.015) 31px);
        pointer-events: none;
      }
      .safety-grid {
        display: grid;
        grid-template-columns: 1.3fr 1fr;
        gap: 56px;
        position: relative;
        align-items: center;
      }
      @media (max-width: 900px) { .safety-grid { grid-template-columns: 1fr; } }
      .safety-grid-right {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0;
        border-top: 1px solid rgba(255,255,255,.12);
        border-left: 1px solid rgba(255,255,255,.12);
      }
    `}</style>
  </section>
);

const Cert = ({ label, sub, n }) => (
  <div style={{
    padding: '20px 18px',
    borderRight: '1px solid rgba(255,255,255,.12)',
    borderBottom: '1px solid rgba(255,255,255,.12)',
    background: 'rgba(255,255,255,.025)',
  }}>
    <div style={{
      fontFamily: 'var(--font-mono)',
      fontSize: 10,
      letterSpacing: '.14em',
      color: 'var(--accent-soft)',
    }}>{n}</div>
    <div style={{
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 20,
      marginTop: 10,
      color: '#fff',
    }}>{label}</div>
    <div style={{
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'rgba(255,255,255,.6)',
      marginTop: 4,
    }}>{sub}</div>
  </div>
);

const ContactBanner = () => (
  <section id="contact" className="contact-banner">
    <div className="container">
      <div className="contact-grid">
        <div>
          <div className="eyebrow"><span className="dot"></span>24/7 DISPATCH</div>
          <h2>When the pad needs iron, call the number that actually picks up.</h2>
        </div>
        <div className="contact-lines">
          <ContactLine region="Eagle Ford · South TX" phone="(830) 555-0140" hours="24/7 · Karnes City"/>
          <ContactLine region="Permian · Midland" phone="(432) 555-0112" hours="24/7 · Midland"/>
          <ContactLine region="Delaware Basin · TX + NM" phone="(432) 555-0198" hours="24/7 · Pecos + Loving"/>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 20, marginTop: 10, borderTop: '1px solid var(--border-strong)' }}>
            <div className="mono" style={{ fontSize: 11, letterSpacing: '.14em', color: 'var(--muted)' }}>
              EMAIL DISPATCH
            </div>
            <a href="mailto:dispatch@srsfractanks.com" style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 500 }}>
              dispatch@srsfractanks.com
            </a>
          </div>
        </div>
      </div>
    </div>
    <style>{`
      .contact-banner {
        background: var(--bg-sunken);
        padding: 96px 0;
        border-top: 1px solid var(--border);
      }
      .contact-banner h2 {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(32px, 4.5vw, 64px);
        letter-spacing: -0.03em;
        line-height: 1.02;
        margin: 18px 0 0;
      }
      .contact-grid {
        display: grid;
        grid-template-columns: 1.05fr 1fr;
        gap: 56px;
        align-items: end;
      }
      @media (max-width: 900px) { .contact-grid { grid-template-columns: 1fr; } }
      .contact-lines { display: flex; flex-direction: column; gap: 4px; }
    `}</style>
  </section>
);

const ContactLine = ({ region, phone, hours }) => (
  <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr auto',
    padding: '20px 0',
    borderTop: '1px solid var(--border-strong)',
    alignItems: 'center',
    gap: 16,
  }}>
    <div>
      <div className="mono" style={{ fontSize: 11, letterSpacing: '.14em', color: 'var(--muted)', marginBottom: 4 }}>
        {region}
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700, letterSpacing: '-0.01em' }}>
        {phone}
      </div>
    </div>
    <div className="mono" style={{ fontSize: 11, letterSpacing: '.14em', color: 'var(--muted)', textAlign: 'right' }}>
      {hours}
    </div>
  </div>
);

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <LogoMark />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, letterSpacing: '-0.01em' }}>
                Supreme Rental Services
              </div>
              <div className="mono" style={{ fontSize: 11, letterSpacing: '.1em', color: 'rgba(255,255,255,.5)' }}>
                FRAC TANKS · EST. 2013
              </div>
            </div>
          </div>
          <p style={{ marginTop: 22, color: 'rgba(255,255,255,.6)', fontSize: 14, lineHeight: 1.6, maxWidth: '36ch' }}>
            Privately owned frac tank rental serving the Eagle Ford and Permian basins since 2013.
          </p>
        </div>
        <FooterCol title="Equipment" links={['500 bbl Frac Tank', 'Acid Tank', 'Mud Tank', 'Gas Buster', 'Containment Berms']}/>
        <FooterCol title="Company" links={['About', 'Careers', 'Safety & Compliance', 'Locations', 'News']}/>
        <FooterCol title="Contact" links={['Dispatch 24/7', 'Quote Request', 'Portal Login', 'Billing', 'Email']}/>
      </div>
      <div className="footer-bottom">
        <div className="mono" style={{ fontSize: 11, letterSpacing: '.14em', color: 'rgba(255,255,255,.5)' }}>
          © 2026 SUPREME RENTAL SERVICES · KARNES CITY, TX
        </div>
        <div className="mono" style={{ fontSize: 11, letterSpacing: '.14em', color: 'rgba(255,255,255,.5)', display: 'flex', gap: 20 }}>
          <a href="#" style={{ color: 'rgba(255,255,255,.5)' }}>PRIVACY</a>
          <a href="#" style={{ color: 'rgba(255,255,255,.5)' }}>TERMS</a>
        </div>
      </div>
    </div>
    <style>{`
      .footer {
        background: #0A0B0E;
        color: #fff;
        padding: 80px 0 40px;
      }
      .footer-grid {
        display: grid;
        grid-template-columns: 1.4fr 1fr 1fr 1fr;
        gap: 48px;
        padding-bottom: 56px;
        border-bottom: 1px solid rgba(255,255,255,.1);
      }
      @media (max-width: 900px) {
        .footer-grid { grid-template-columns: 1fr 1fr; }
      }
      .footer-bottom {
        padding-top: 28px;
        display: flex;
        justify-content: space-between;
        gap: 16px;
        flex-wrap: wrap;
      }
    `}</style>
  </footer>
);

const FooterCol = ({ title, links }) => (
  <div>
    <div className="mono" style={{ fontSize: 10, letterSpacing: '.14em', color: 'rgba(255,255,255,.5)', marginBottom: 16 }}>
      {title.toUpperCase()}
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {links.map(l => (
        <a key={l} href="#" style={{ color: 'rgba(255,255,255,.85)', fontSize: 14, transition: 'color .2s' }}
          onMouseEnter={e => e.target.style.color = 'var(--accent-soft)'}
          onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,.85)'}>
          {l}
        </a>
      ))}
    </div>
  </div>
);

window.SafetyBand = SafetyBand;
window.ContactBanner = ContactBanner;
window.Footer = Footer;
