// Hero.jsx — hero with customer portal preview
const Hero = ({ variant = 'portal' }) => {
  if (variant === 'classic') return <HeroClassic />;
  if (variant === 'data') return <HeroData />;
  return <HeroPortal />;
};

const HeroPortal = () => (
  <section id="top" className="hero">
    <div className="hero-grid container">
      <div className="hero-copy">
        <div className="eyebrow"><span className="dot"></span>PRIVATELY OWNED · ESTABLISHED 2013</div>
        <h1 className="hero-headline">
          Frac tanks,<br/>
          <span className="hero-headline-em">dispatched like clockwork.</span>
        </h1>
        <p className="hero-sub">
          Supreme Rental Services runs one of the most responsive frac tank fleets across South Texas, Midland, Pecos, and Southeast New Mexico. Track every tank from the pad — or the yard — in one portal.
        </p>
        <div className="hero-cta-row">
          <a href="#quote" className="btn btn-primary">Request a Quote <span className="arrow">→</span></a>
          <a href="#portal" className="btn btn-ghost">Explore the Portal</a>
        </div>
        <div className="hero-stats">
          <Stat n="420+" label="Tanks in fleet" />
          <Stat n="4" label="Yards operating" />
          <Stat n="24/7" label="Dispatch + delivery" />
        </div>
      </div>
      <div className="hero-visual">
        <PortalPreview />
      </div>
    </div>
    <div className="hero-marquee">
      <MarqueeStrip />
    </div>
    <style>{`
      .hero { padding-top: 56px; padding-bottom: 0; position: relative; overflow: hidden; }
      .hero::before {
        content: '';
        position: absolute;
        top: -80px; right: -180px;
        width: 640px; height: 640px;
        background: radial-gradient(circle at 30% 30%, color-mix(in oklab, var(--brand-primary) 18%, transparent), transparent 70%);
        pointer-events: none;
      }
      .hero-grid {
        display: grid;
        grid-template-columns: 1.05fr 1fr;
        gap: 64px;
        align-items: center;
        padding-top: 40px;
        padding-bottom: 80px;
        position: relative;
      }
      .hero-headline {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(44px, 6vw, 88px);
        line-height: 0.98;
        letter-spacing: -0.035em;
        margin: 18px 0 22px;
        color: var(--ink);
      }
      .hero-headline-em {
        color: var(--brand-primary);
        font-style: italic;
        font-weight: 600;
      }
      .hero-sub {
        font-size: 18px;
        line-height: 1.55;
        color: var(--muted);
        max-width: 52ch;
        margin: 0 0 28px;
      }
      .hero-cta-row { display: flex; gap: 12px; margin-bottom: 48px; flex-wrap: wrap; }
      .hero-stats {
        display: grid;
        grid-template-columns: repeat(3, auto);
        gap: 32px;
        padding-top: 28px;
        border-top: 1px solid var(--border);
        max-width: 560px;
      }
      @media (max-width: 960px) {
        .hero-grid { grid-template-columns: 1fr; gap: 40px; }
      }
      .hero-marquee {
        border-top: 1px solid var(--border);
        border-bottom: 1px solid var(--border);
        background: var(--bg-sunken);
        overflow: hidden;
      }
    `}</style>
  </section>
);

const Stat = ({ n, label }) => (
  <div>
    <div style={{
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 28,
      letterSpacing: '-0.02em',
      color: 'var(--ink)',
      lineHeight: 1,
      marginBottom: 6,
    }}>{n}</div>
    <div style={{
      fontFamily: 'var(--font-mono)',
      fontSize: 10,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'var(--muted)',
    }}>{label}</div>
  </div>
);

// --- Customer portal preview card ---
const PortalPreview = () => {
  const [tab, setTab] = React.useState('active');
  const [view, setView] = React.useState('intro'); // intro | login | fleet
  const [username, setUsername] = React.useState('BO');
  const [password, setPassword] = React.useState('1');
  const [err, setErr] = React.useState('');

  const attemptLogin = (e) => {
    e.preventDefault();
    if (username.trim().toUpperCase() === 'BO' && password === '1') {
      setErr('');
      setView('fleet');
    } else {
      setErr('Invalid credentials — try username: BO, password: 1');
    }
  };

  return (
    <div className="portal-card">
      <div className="portal-chrome">
        <div className="portal-chrome-left">
          <span className="chrome-dot" style={{ background: '#FF5F57' }}></span>
          <span className="chrome-dot" style={{ background: '#FEBC2E' }}></span>
          <span className="chrome-dot" style={{ background: '#28C840' }}></span>
        </div>
        <div className="portal-chrome-title">
          portal.srsfractanks.com {view === 'fleet' ? '/ fleet' : view === 'login' ? '/ login' : ''}
        </div>
        <div className="portal-chrome-right mono">{view === 'fleet' ? 'LIVE' : 'SECURE'}</div>
      </div>

      {view === 'intro' && (
        <div className="portal-intro">
          <div className="portal-intro-brand">
            <div className="portal-intro-logo">SRS</div>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '.16em', color: 'var(--muted)', marginTop: 10 }}>
              SUPREME RENTAL SERVICES
            </div>
          </div>
          <div className="portal-intro-title">Welcome to the SRS customer portal.</div>
          <div className="portal-intro-body">
            Privately owned frac tank rental — Eagle Ford &amp; Permian. Sign in to see your active fleet, place new orders, and pull job history.
          </div>
          <div className="portal-intro-features">
            <div><span className="mono">01</span> Live fleet view</div>
            <div><span className="mono">02</span> One-tap reorders</div>
            <div><span className="mono">03</span> Signed BOLs &amp; invoices</div>
          </div>
          <button className="portal-intro-btn" onClick={() => setView('login')}>
            Sign in to Portal <span>→</span>
          </button>
          <div className="portal-intro-foot mono">
            NOT A CUSTOMER YET?&nbsp; <a href="#quote">REQUEST A QUOTE →</a>
          </div>
        </div>
      )}

      {view === 'login' && (
        <div className="portal-login">
          <div style={{ marginBottom: 22 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: '.14em', color: 'var(--muted)', marginBottom: 8 }}>
              CUSTOMER PORTAL · SIGN IN
            </div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 26,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}>Welcome back, Bo.</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 6 }}>
              Credentials pre-filled — just hit <b>Sign in</b> or press Enter.
            </div>
          </div>
          <form onSubmit={attemptLogin} className="portal-login-form">
            <label className="mono">USERNAME</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              autoComplete="off"
            />
            <label className="mono" style={{ marginTop: 12 }}>PASSWORD</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            {err && <div className="portal-login-err mono">{err}</div>}
            <button type="submit" className="portal-login-btn" autoFocus>
              Sign in <span>→</span>
            </button>
            <button type="button" className="portal-login-back mono" onClick={() => setView('intro')}>
              ← BACK
            </button>
          </form>
        </div>
      )}

      {view === 'fleet' && (
      <div className="portal-body">
        <div className="portal-head">
          <div>
            <div className="portal-eyebrow mono">CHEVRON · KARNES PAD 14-B</div>
            <div className="portal-title">Your active fleet</div>
          </div>
          <div className="portal-tabs">
            <button className={`ptab ${tab==='active'?'active':''}`} onClick={() => setTab('active')}>Active · 12</button>
            <button className={`ptab ${tab==='inbound'?'active':''}`} onClick={() => setTab('inbound')}>Inbound · 3</button>
            <button className={`ptab ${tab==='history'?'active':''}`} onClick={() => setTab('history')}>History</button>
          </div>
        </div>

        {tab === 'active' && <PortalActive />}
        {tab === 'inbound' && <PortalInbound />}
        {tab === 'history' && <PortalHistory />}

        <div className="portal-footer">
          <button className="portal-cta-ghost">+ Request 500bbl tank</button>
          <button className="portal-cta-primary">Order equipment <span>→</span></button>
        </div>
      </div>
      )}
      <style>{`
        .portal-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          box-shadow: 0 30px 80px -30px color-mix(in oklab, var(--brand-primary) 40%, transparent),
                      0 14px 32px -14px rgba(0,0,0,.25);
          overflow: hidden;
          transform: rotate(0.2deg);
        }
        .portal-chrome {
          display: flex; align-items: center; justify-content: space-between;
          padding: 12px 14px;
          background: var(--bg-sunken);
          border-bottom: 1px solid var(--border);
        }
        .portal-chrome-left { display: flex; gap: 7px; }
        .chrome-dot { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
        .portal-chrome-title {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--muted);
        }
        .portal-chrome-right {
          font-size: 10px;
          letter-spacing: .16em;
          color: var(--ok);
          display: flex; align-items: center; gap: 6px;
        }
        .portal-chrome-right::before {
          content: ''; width: 7px; height: 7px; border-radius: 50%;
          background: var(--ok);
          box-shadow: 0 0 0 0 var(--ok);
          animation: livePulse 2s infinite;
        }
        @keyframes livePulse {
          0% { box-shadow: 0 0 0 0 color-mix(in oklab, var(--ok) 60%, transparent); }
          70% { box-shadow: 0 0 0 8px transparent; }
          100% { box-shadow: 0 0 0 0 transparent; }
        }
        .portal-body { padding: 20px 22px 18px; }
        .portal-head {
          display: flex; justify-content: space-between; align-items: flex-end;
          margin-bottom: 18px; gap: 16px; flex-wrap: wrap;
        }
        .portal-eyebrow {
          font-size: 10px;
          letter-spacing: .14em;
          color: var(--muted);
          margin-bottom: 6px;
        }
        .portal-title {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 22px;
          letter-spacing: -0.02em;
        }
        .portal-tabs { display: flex; gap: 4px; background: var(--bg-sunken); border-radius: 8px; padding: 3px; }
        .ptab {
          padding: 6px 11px;
          font-size: 11px;
          color: var(--muted);
          border-radius: 6px;
          font-weight: 500;
        }
        .ptab.active {
          background: var(--surface);
          color: var(--ink);
          box-shadow: 0 1px 3px rgba(0,0,0,.08);
        }
        .portal-footer {
          margin-top: 16px;
          padding-top: 16px;
          border-top: 1px solid var(--border);
          display: flex; justify-content: space-between; gap: 8px;
        }
        .portal-cta-ghost {
          font-size: 12px; color: var(--muted); font-weight: 500;
        }
        .portal-cta-primary {
          background: var(--ink); color: var(--bg);
          padding: 8px 14px; border-radius: 6px;
          font-size: 12px; font-weight: 600;
          display: inline-flex; align-items: center; gap: 6px;
        }
        .portal-login {
          padding: 32px 28px 28px;
          background:
            radial-gradient(circle at 100% 0%, color-mix(in oklab, var(--brand-primary) 10%, transparent), transparent 60%),
            var(--surface);
          position: relative;
        }
        .portal-login-form { display: flex; flex-direction: column; }
        .portal-login-form label {
          font-size: 10px;
          letter-spacing: .14em;
          color: var(--muted);
          margin-bottom: 6px;
        }
        .portal-login-form input {
          padding: 11px 13px;
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 6px;
          font-family: var(--font-body);
          font-size: 14px;
          color: var(--ink);
          outline: none;
          transition: border-color .2s, box-shadow .2s;
        }
        .portal-login-form input:focus {
          border-color: var(--brand-primary);
          box-shadow: 0 0 0 3px color-mix(in oklab, var(--brand-primary) 20%, transparent);
        }
        .portal-login-err {
          margin-top: 10px;
          font-size: 11px;
          letter-spacing: .06em;
          color: var(--critical);
        }
        .portal-login-btn {
          margin-top: 18px;
          padding: 12px 16px;
          background: var(--brand-primary);
          color: #fff;
          border-radius: 6px;
          font-weight: 600;
          font-size: 14px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: background .2s;
        }
        .portal-login-btn:hover { background: var(--brand-primary-deep); }
        .portal-login-demo {
          margin-top: 14px;
          padding: 10px 12px;
          background: var(--bg-sunken);
          border: 1px dashed var(--border-strong);
          border-radius: 6px;
          font-size: 10px;
          letter-spacing: .12em;
          color: var(--muted);
          text-align: center;
        }
        .portal-login-demo b { color: var(--ink); letter-spacing: .08em; }
        .portal-login-back {
          margin-top: 12px;
          font-size: 10px;
          letter-spacing: .14em;
          color: var(--muted);
          align-self: center;
          padding: 6px 10px;
        }
        .portal-login-back:hover { color: var(--ink); }

        .portal-intro {
          padding: 36px 32px 28px;
          background:
            radial-gradient(circle at 100% 0%, color-mix(in oklab, var(--brand-primary) 14%, transparent), transparent 65%),
            var(--surface);
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .portal-intro-brand {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .portal-intro-logo {
          width: 54px; height: 54px;
          background: var(--brand-primary);
          color: #fff;
          display: grid; place-items: center;
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 20px;
          font-style: italic;
          letter-spacing: -0.03em;
          border: 2px solid var(--ink);
          box-shadow: 3px 3px 0 var(--ink);
          border-radius: 8px;
        }
        .portal-intro-title {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 26px;
          letter-spacing: -0.02em;
          line-height: 1.1;
          margin-top: 6px;
        }
        .portal-intro-body {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.55;
        }
        .portal-intro-features {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 14px 0 6px;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          margin: 4px 0 8px;
        }
        .portal-intro-features > div {
          font-size: 13px;
          color: var(--ink-2);
          display: flex; align-items: center; gap: 12px;
        }
        .portal-intro-features .mono {
          font-size: 10px;
          letter-spacing: .14em;
          color: var(--accent);
          min-width: 22px;
        }
        .portal-intro-btn {
          background: var(--brand-primary);
          color: #fff;
          padding: 14px 18px;
          border-radius: 6px;
          font-weight: 600;
          font-size: 14px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: background .2s, transform .2s;
        }
        .portal-intro-btn:hover { background: var(--brand-primary-deep); transform: translateY(-1px); }
        .portal-intro-foot {
          font-size: 10px;
          letter-spacing: .14em;
          color: var(--muted);
          text-align: center;
          margin-top: 6px;
        }
        .portal-intro-foot a { color: var(--accent); }
      `}</style>
    </div>
  );
};

const PortalActive = () => {
  const rows = [
    { id: 'SRS-0412', type: '500 bbl Frac', loc: 'Pad 14-B · Position 3', days: 6, status: 'On site' },
    { id: 'SRS-0388', type: '500 bbl Frac', loc: 'Pad 14-B · Position 4', days: 6, status: 'On site' },
    { id: 'SRS-0219', type: 'Acid Tank', loc: 'Pad 14-B · Treater row', days: 3, status: 'On site' },
    { id: 'SRS-0107', type: 'Mud Tank',   loc: 'Pad 12-A · Shaker', days: 11, status: 'On site' },
    { id: 'SRS-0501', type: 'Gas Buster', loc: 'Pad 12-A · Wellhead', days: 11, status: 'Active' },
  ];
  return (
    <div className="ptable">
      <div className="ptable-head">
        <div>Tank ID</div><div>Type</div><div>Location</div><div>Days</div><div>Status</div>
      </div>
      {rows.map(r => (
        <div key={r.id} className="ptable-row">
          <div className="mono" style={{ fontWeight: 600 }}>{r.id}</div>
          <div>{r.type}</div>
          <div style={{ color: 'var(--muted)', fontSize: 12 }}>{r.loc}</div>
          <div className="mono">{r.days}d</div>
          <div>
            <span className="pill-ok">● {r.status}</span>
          </div>
        </div>
      ))}
      <style>{`
        .ptable { border: 1px solid var(--border); border-radius: 8px; overflow: hidden; background: var(--bg); }
        .ptable-head, .ptable-row {
          display: grid;
          grid-template-columns: 1.1fr 1.1fr 1.6fr 0.6fr 0.9fr;
          gap: 12px;
          padding: 10px 14px;
          font-size: 12px;
          align-items: center;
        }
        .ptable-head {
          background: var(--bg-sunken);
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .ptable-row {
          border-top: 1px solid var(--border);
        }
        .pill-ok {
          font-size: 10px;
          color: var(--ok);
          font-weight: 600;
          letter-spacing: .02em;
        }
      `}</style>
    </div>
  );
};

const PortalInbound = () => {
  const rows = [
    { id: 'SRS-0611', type: '500 bbl Frac', eta: '2h 40m', truck: 'Kenworth T800 · D. Morales' },
    { id: 'SRS-0622', type: '500 bbl Frac', eta: '3h 15m', truck: 'Peterbilt 389 · J. Cantu' },
    { id: 'SRS-0319', type: 'Containment Berm', eta: '5h 10m', truck: 'Flatbed · R. Guerrero' },
  ];
  return (
    <div className="ptable">
      <div className="ptable-head inbound">
        <div>Tank ID</div><div>Type</div><div>ETA</div><div>Driver</div>
      </div>
      {rows.map(r => (
        <div key={r.id} className="ptable-row inbound">
          <div className="mono" style={{ fontWeight: 600 }}>{r.id}</div>
          <div>{r.type}</div>
          <div className="mono" style={{ color: 'var(--accent)' }}>{r.eta}</div>
          <div style={{ color: 'var(--muted)', fontSize: 12 }}>{r.truck}</div>
        </div>
      ))}
      <style>{`
        .ptable-head.inbound, .ptable-row.inbound {
          grid-template-columns: 1.1fr 1.3fr 0.8fr 1.8fr;
        }
      `}</style>
    </div>
  );
};

const PortalHistory = () => (
  <div style={{ padding: '10px 0' }}>
    <div className="mono" style={{ fontSize: 10, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 10 }}>
      LAST 30 DAYS · 47 tanks rotated
    </div>
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(30, 1fr)',
      gap: 2,
      height: 40,
    }}>
      {Array.from({ length: 30 }).map((_, i) => {
        const v = Math.max(2, Math.round(Math.sin(i/3) * 7 + 10 + (i%5)));
        return (
          <div key={i} style={{
            background: `color-mix(in oklab, var(--brand-primary) ${40 + v*5}%, var(--bg))`,
            borderRadius: 1,
          }} title={`${v} tanks active`} />
        );
      })}
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)' }}>
      <span>MAR 20</span><span>TODAY</span>
    </div>
  </div>
);

const MarqueeStrip = () => {
  const items = [
    '500 BBL FRAC TANKS',
    'ACID TANKS',
    'GAS BUSTERS',
    'MUD TANKS',
    'CONTAINMENT BERMS',
    'TRANSPORT & SET-UP',
    'CLEAN-OUT SERVICE',
    '24/7 DISPATCH',
  ];
  const doubled = [...items, ...items];
  return (
    <div style={{ padding: '16px 0', position: 'relative' }}>
      <div className="marquee-track">
        {doubled.map((it, i) => (
          <span key={i} className="marquee-item">
            {it}
            <span className="marquee-sep">◆</span>
          </span>
        ))}
      </div>
      <style>{`
        .marquee-track {
          display: flex;
          white-space: nowrap;
          animation: marquee 50s linear infinite;
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: .14em;
          color: var(--ink-2);
          font-weight: 500;
        }
        .marquee-item { padding-right: 28px; display: flex; align-items: center; gap: 28px; text-transform: uppercase; }
        .marquee-sep { color: var(--accent); }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

// --- alternate hero variants ---
const HeroClassic = () => (
  <section id="top" className="hero-classic">
    <div className="hero-classic-bg">
      <img src="assets/about.png" alt="SRS frac tank on location" />
      <div className="hero-classic-scrim"></div>
    </div>
    <div className="container hero-classic-inner">
      <div className="eyebrow" style={{ color: 'rgba(255,255,255,.8)' }}>
        <span className="dot"></span>SUPREME RENTAL SERVICES · KARNES CITY · MIDLAND · PECOS · LOVING NM
      </div>
      <h1 className="hero-classic-title">
        Frac tanks<br/>
        <em>built for the next pad.</em>
      </h1>
      <p className="hero-classic-sub">
        Over a decade in the oilfield. Clean iron, clean service, and dispatch that actually picks up the phone.
      </p>
      <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
        <a href="#quote" className="btn btn-accent">Request a Quote <span className="arrow">→</span></a>
        <a href="#equipment" className="btn btn-ghost" style={{ borderColor: 'rgba(255,255,255,.35)', color: '#fff' }}>See equipment</a>
      </div>
    </div>
    <style>{`
      .hero-classic {
        position: relative;
        min-height: 86vh;
        display: flex;
        align-items: center;
        color: #fff;
        overflow: hidden;
      }
      .hero-classic-bg {
        position: absolute; inset: 0;
      }
      .hero-classic-bg img {
        width: 100%; height: 100%; object-fit: cover;
        filter: saturate(1.05) contrast(1.05);
      }
      .hero-classic-scrim {
        position: absolute; inset: 0;
        background: linear-gradient(105deg, rgba(10,31,69,.78) 0%, rgba(10,31,69,.45) 45%, rgba(10,31,69,.1) 100%);
      }
      .hero-classic-inner { position: relative; padding: 120px 0; }
      .hero-classic-title {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(48px, 7vw, 110px);
        line-height: 0.95;
        letter-spacing: -0.035em;
        margin: 22px 0 20px;
      }
      .hero-classic-title em {
        font-weight: 500; font-style: italic; color: var(--accent-soft);
      }
      .hero-classic-sub {
        font-size: 20px;
        max-width: 52ch;
        color: rgba(255,255,255,.82);
      }
    `}</style>
  </section>
);

const HeroData = () => (
  <section id="top" className="hero-data">
    <div className="container">
      <div className="hero-data-grid">
        <div>
          <div className="eyebrow"><span className="dot"></span>PRIVATELY OWNED FRAC TANK RENTAL</div>
          <h1 className="hero-data-title">
            Iron on the ground,<br/>
            <span style={{ color: 'var(--brand-primary)' }}>not on the books.</span>
          </h1>
          <p style={{ fontSize: 18, color: 'var(--muted)', maxWidth: '52ch', margin: '20px 0 28px' }}>
            SRS moves frac tanks, acid tanks, mud tanks, and gas busters across the Eagle Ford and Permian — with a crew that treats every pad like it matters.
          </p>
          <div style={{ display: 'flex', gap: 12 }}>
            <a href="#quote" className="btn btn-primary">Request a Quote <span className="arrow">→</span></a>
            <a href="#portal" className="btn btn-ghost">Explore the Portal</a>
          </div>
        </div>
        <div className="hero-data-board">
          <BigNum n="420+" label="Tanks in rotation" />
          <BigNum n="11" label="Years in the patch" />
          <BigNum n="4" label="Yards across TX + NM" />
          <BigNum n="< 4hr" label="Avg. dispatch time" />
        </div>
      </div>
    </div>
    <style>{`
      .hero-data { padding: 80px 0 60px; }
      .hero-data-grid {
        display: grid;
        grid-template-columns: 1.1fr 1fr;
        gap: 60px;
        align-items: center;
      }
      .hero-data-title {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(44px, 6.2vw, 92px);
        line-height: 0.98;
        letter-spacing: -0.035em;
        margin: 18px 0 0;
      }
      .hero-data-board {
        display: grid;
        grid-template-columns: 1fr 1fr;
        border-top: 2px solid var(--ink);
        border-left: 2px solid var(--ink);
      }
      @media (max-width: 960px) {
        .hero-data-grid { grid-template-columns: 1fr; }
      }
    `}</style>
  </section>
);

const BigNum = ({ n, label }) => (
  <div style={{
    padding: '28px 20px',
    borderRight: '2px solid var(--ink)',
    borderBottom: '2px solid var(--ink)',
    background: 'var(--surface)',
  }}>
    <div style={{
      fontFamily: 'var(--font-display)',
      fontSize: 56,
      fontWeight: 700,
      letterSpacing: '-0.04em',
      lineHeight: 1,
      color: 'var(--ink)',
    }}>{n}</div>
    <div style={{
      marginTop: 12,
      fontFamily: 'var(--font-mono)',
      fontSize: 10,
      letterSpacing: '.14em',
      textTransform: 'uppercase',
      color: 'var(--muted)',
    }}>{label}</div>
  </div>
);

window.Hero = Hero;
