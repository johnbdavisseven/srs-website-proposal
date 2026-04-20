// About.jsx — About section: company numbers, culture, safety, careers
const About = () => (
  <section id="about" className="about-section">
    <div className="container">
      <div className="section-head">
        <div><div className="eyebrow"><span className="dot"></span>ABOUT SRS</div></div>
        <div>
          <h2>Privately owned, pride-powered, and built in the patch.</h2>
          <p style={{ marginTop: 18 }}>
            Supreme Rental Services was founded to do one thing better than the big guys: show up. Every tank we rent comes with more than a decade of combined oilfield experience and a crew that treats every job like the only job.
          </p>
        </div>
      </div>

      <div className="about-grid">
        <div className="about-photo">
          <img src="assets/about.png" alt="SRS tank on location with drilling rig"/>
          <div className="about-photo-caption mono">
            <span>ESTABLISHED 2013</span>
            <span>KARNES CITY · MIDLAND · PECOS · LOVING NM</span>
          </div>
        </div>
        <div className="about-pillars">
          <Pillar n="01" title="Private ownership"
            body="Every call ends with a decision-maker. No regional VP, no red tape. If something needs to happen, we make it happen."/>
          <Pillar n="02" title="Iron we trust"
            body="Every tank is inspected on return, pressure-tested, and repainted on a schedule. The equipment leaving our yard matches the equipment in the spec sheet."/>
          <Pillar n="03" title="Crew that stays"
            body="Low turnover means the driver who dropped your tank last spring probably still works here. Experience compounds. So does trust."/>
        </div>
      </div>

      <FleetStats />

      <CultureBlock />
    </div>

    <style>{`
      .about-section { padding-bottom: 96px; }
      .about-grid {
        display: grid;
        grid-template-columns: 1.1fr 1fr;
        gap: 48px;
        align-items: stretch;
        margin-bottom: 80px;
      }
      @media (max-width: 900px) { .about-grid { grid-template-columns: 1fr; } }
      .about-photo {
        position: relative;
        border-radius: 14px;
        overflow: hidden;
        border: 1px solid var(--border);
        background: #000;
      }
      .about-photo img {
        width: 100%; height: 100%; object-fit: cover;
        filter: saturate(1.05);
      }
      .about-photo-caption {
        position: absolute;
        left: 0; right: 0; bottom: 0;
        padding: 14px 20px;
        background: linear-gradient(to top, rgba(0,0,0,.8), transparent);
        color: #fff;
        display: flex; justify-content: space-between;
        font-size: 10px; letter-spacing: .14em; text-transform: uppercase;
      }
      .about-pillars { display: flex; flex-direction: column; gap: 0; }
    `}</style>
  </section>
);

const Pillar = ({ n, title, body }) => (
  <div style={{
    padding: '28px 0',
    borderTop: '1px solid var(--border)',
    display: 'grid',
    gridTemplateColumns: 'auto 1fr',
    gap: 28,
    alignItems: 'start',
  }}>
    <div className="mono" style={{
      fontSize: 11, letterSpacing: '.14em', color: 'var(--accent)', paddingTop: 4,
    }}>{n}</div>
    <div>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: 24,
        letterSpacing: '-0.02em',
        marginBottom: 8,
      }}>{title}</div>
      <div style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.55, maxWidth: '52ch' }}>{body}</div>
    </div>
  </div>
);

const FleetStats = () => (
  <div className="fleet-stats">
    <StatBig n="420+" label="Tanks in fleet" sub="500 bbl + specialty"/>
    <StatBig n="11" label="Years operating" sub="Family-owned since 2013"/>
    <StatBig n="4" label="Active yards" sub="TX + NM"/>
    <StatBig n="38" label="Crew members" sub="Drivers, dispatch, mechanics"/>
    <StatBig n="99.1%" label="On-time dispatch" sub="Last 12 months"/>
    <StatBig n="0" label="Lost-time incidents" sub="2025 YTD"/>
    <style>{`
      .fleet-stats {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        border-top: 2px solid var(--ink);
        border-left: 2px solid var(--ink);
      }
      @media (max-width: 900px) { .fleet-stats { grid-template-columns: repeat(3, 1fr); } }
      @media (max-width: 600px) { .fleet-stats { grid-template-columns: repeat(2, 1fr); } }
    `}</style>
  </div>
);

const StatBig = ({ n, label, sub }) => (
  <div style={{
    padding: '28px 20px',
    borderRight: '2px solid var(--ink)',
    borderBottom: '2px solid var(--ink)',
    background: 'var(--surface)',
  }}>
    <div style={{
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 44,
      letterSpacing: '-0.035em',
      lineHeight: 1,
      color: 'var(--ink)',
    }}>{n}</div>
    <div style={{
      marginTop: 16,
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 15,
      color: 'var(--ink-2)',
    }}>{label}</div>
    <div style={{
      marginTop: 4,
      fontFamily: 'var(--font-mono)',
      fontSize: 10,
      letterSpacing: '.1em',
      textTransform: 'uppercase',
      color: 'var(--muted)',
    }}>{sub}</div>
  </div>
);

const CultureBlock = () => (
  <div id="careers" className="culture">
    <div className="culture-left">
      <div className="eyebrow"><span className="dot"></span>CREW & CULTURE</div>
      <h3>We're hiring folks who want a long career — not another job.</h3>
      <p>
        SRS runs on a crew of drivers, yard hands, mechanics, and dispatchers who take pride in the iron they move. We pay competitive, we train up, and we promote from within.
      </p>
      <div className="culture-tags">
        <span className="tag">CDL Drivers</span>
        <span className="tag">Yard Hands</span>
        <span className="tag">Mechanics</span>
        <span className="tag">Dispatchers</span>
      </div>
      <a href="#" className="btn btn-primary" style={{ marginTop: 22 }}>
        See open positions <span className="arrow">→</span>
      </a>
    </div>
    <div className="culture-right">
      <div className="photo-placeholder" style={{ aspectRatio: '4/5' }}>CREW PHOTO — TBD</div>
      <div className="photo-placeholder" style={{ aspectRatio: '4/5', marginTop: 24 }}>YARD PHOTO — TBD</div>
    </div>
    <style>{`
      .culture {
        margin-top: 96px;
        display: grid;
        grid-template-columns: 1.2fr 1fr;
        gap: 56px;
        align-items: start;
      }
      @media (max-width: 900px) { .culture { grid-template-columns: 1fr; } }
      .culture h3 {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(30px, 3.6vw, 52px);
        letter-spacing: -0.025em;
        line-height: 1.03;
        margin: 18px 0 20px;
      }
      .culture p {
        font-size: 18px;
        color: var(--muted);
        max-width: 52ch;
        line-height: 1.55;
      }
      .culture-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
      .tag {
        padding: 8px 14px;
        border: 1px solid var(--border-strong);
        border-radius: 999px;
        font-size: 13px;
        font-weight: 500;
      }
      .culture-right {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
      }
      .culture-right > *:first-child { transform: translateY(-10px); }
      .culture-right > *:last-child { transform: translateY(40px); }
    `}</style>
  </div>
);

window.About = About;
