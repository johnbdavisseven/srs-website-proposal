// Portal.jsx — portal explainer / feature section
const PortalSection = () => (
  <section id="portal" className="portal-section">
    <div className="container">
      <div className="section-head">
        <div>
          <div className="eyebrow"><span className="dot"></span>CUSTOMER PORTAL</div>
        </div>
        <div>
          <h2>A yard's worth of iron, visible from the toolpusher's trailer.</h2>
          <p style={{ marginTop: 18 }}>
            The new SRS portal puts every tank on every pad into one view. No more phone tag with dispatch, no more hand-counting tanks at shift change. See what's out, what's inbound, and what needs pulled — from any phone, truck, or office.
          </p>
        </div>
      </div>

      <div className="portal-features">
        <FeatureCard
          n="01"
          title="Live fleet view"
          body="See every tank you have deployed by pad, well, or position. Filter by equipment type, days-on-site, or status."
          icon={<IconFleet />}
        />
        <FeatureCard
          n="02"
          title="One-tap reorders"
          body="Pull your last order, change quantity, drop a pin on the map. Dispatch gets notified instantly and confirms an ETA."
          icon={<IconReorder />}
        />
        <FeatureCard
          n="03"
          title="Job history + invoices"
          body="Every ticket, every rotation, every signed BOL — archived and searchable. Pull reports by quarter, AFE, or operator."
          icon={<IconHistory />}
        />
        <FeatureCard
          n="04"
          title="Driver tracking"
          body="Inbound tank? See the truck, the driver, and the ETA. Tell the company man when iron hits the cattle guard — not after."
          icon={<IconTruck />}
        />
      </div>

      <div className="portal-request">
        <div>
          <div className="eyebrow" style={{ color: 'rgba(255,255,255,.7)' }}>
            <span className="dot"></span>NEW ORDER REQUEST
          </div>
          <h3>Request equipment in under 30 seconds.</h3>
        </div>
        <OrderRequestCard />
      </div>
    </div>
    <style>{`
      .portal-section { padding-bottom: 40px; }
      .portal-features {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 0;
        border-top: 1px solid var(--border);
        border-left: 1px solid var(--border);
      }
      @media (max-width: 1000px) { .portal-features { grid-template-columns: 1fr 1fr; } }
      @media (max-width: 600px) { .portal-features { grid-template-columns: 1fr; } }
      .portal-request {
        margin-top: 80px;
        background: var(--brand-primary-ink);
        color: #fff;
        border-radius: 16px;
        padding: 56px;
        display: grid;
        grid-template-columns: 1fr 1.2fr;
        gap: 48px;
        align-items: center;
        position: relative;
        overflow: hidden;
      }
      .portal-request::before {
        content: '';
        position: absolute;
        top: -40%; right: -20%;
        width: 500px; height: 500px;
        background: radial-gradient(circle, color-mix(in oklab, var(--brand-primary) 40%, transparent) 0%, transparent 70%);
        pointer-events: none;
      }
      .portal-request h3 {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: clamp(28px, 3.5vw, 48px);
        letter-spacing: -0.025em;
        line-height: 1.05;
        margin: 18px 0 0;
      }
      @media (max-width: 960px) {
        .portal-request { grid-template-columns: 1fr; padding: 36px; }
      }
    `}</style>
  </section>
);

const FeatureCard = ({ n, title, body, icon }) => (
  <div style={{
    padding: '32px 28px',
    borderRight: '1px solid var(--border)',
    borderBottom: '1px solid var(--border)',
    background: 'var(--surface)',
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    minHeight: 240,
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div style={{ color: 'var(--brand-primary)' }}>{icon}</div>
      <span className="mono" style={{ fontSize: 10, letterSpacing: '.14em', color: 'var(--muted)' }}>{n}</span>
    </div>
    <div>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: 20,
        letterSpacing: '-0.015em',
        marginBottom: 8,
      }}>{title}</div>
      <div style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--muted)' }}>{body}</div>
    </div>
  </div>
);

const OrderRequestCard = () => {
  const [tankType, setTankType] = React.useState('500 bbl Frac Tank');
  const [qty, setQty] = React.useState(4);
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setSubmitted(true); }, 900);
    setTimeout(() => setSubmitted(false), 3500);
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    background: 'rgba(255,255,255,.05)',
    border: '1px solid rgba(255,255,255,.15)',
    borderRadius: 6,
    color: '#fff',
    fontFamily: 'inherit',
    fontSize: 14,
    outline: 'none',
  };
  const labelStyle = {
    display: 'block',
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    letterSpacing: '.14em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,.6)',
    marginBottom: 6,
  };

  return (
    <form onSubmit={submit} style={{
      background: 'rgba(255,255,255,.04)',
      border: '1px solid rgba(255,255,255,.12)',
      borderRadius: 12,
      padding: 24,
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 16,
      position: 'relative',
    }}>
      <div style={{ gridColumn: 'span 2' }}>
        <label style={labelStyle}>Equipment</label>
        <select value={tankType} onChange={e => setTankType(e.target.value)} style={inputStyle}>
          <option>500 bbl Frac Tank</option>
          <option>Acid Tank</option>
          <option>Mud Tank</option>
          <option>Gas Buster</option>
          <option>Containment Berm</option>
        </select>
      </div>
      <div>
        <label style={labelStyle}>Quantity</label>
        <input type="number" value={qty} min="1" max="40" onChange={e => setQty(e.target.value)} style={inputStyle} />
      </div>
      <div>
        <label style={labelStyle}>On-site by</label>
        <input type="text" defaultValue="Tomorrow · 07:00" style={inputStyle} />
      </div>
      <div style={{ gridColumn: 'span 2' }}>
        <label style={labelStyle}>Location / Pad</label>
        <input type="text" defaultValue="Karnes Co · 14-B" style={inputStyle} />
      </div>
      <button type="submit" disabled={submitting} className="btn btn-accent" style={{ gridColumn: 'span 2', justifyContent: 'center', padding: '14px' }}>
        {submitted ? '✓ Request sent — dispatch will call within 20 min' : (submitting ? 'Sending…' : <>Request {qty} × {tankType.split(' ')[0]} tanks <span className="arrow">→</span></>)}
      </button>
    </form>
  );
};

// Simple line icons
const IconFleet = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="10" width="8" height="8"/>
    <rect x="13" y="6" width="8" height="12"/>
    <circle cx="7" cy="18" r="1.5"/>
    <circle cx="17" cy="18" r="1.5"/>
  </svg>
);
const IconReorder = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M21 12a9 9 0 1 1-3.3-6.95"/>
    <polyline points="21 3 21 9 15 9"/>
  </svg>
);
const IconHistory = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="9"/>
    <polyline points="12 7 12 12 15 14"/>
  </svg>
);
const IconTruck = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="1" y="6" width="13" height="10"/>
    <polygon points="14 10 20 10 23 13 23 16 14 16 14 10"/>
    <circle cx="6" cy="19" r="2"/>
    <circle cx="18" cy="19" r="2"/>
  </svg>
);

window.PortalSection = PortalSection;
