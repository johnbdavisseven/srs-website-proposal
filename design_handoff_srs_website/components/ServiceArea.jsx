// ServiceArea.jsx — map of TX + NM service area
const ServiceArea = () => {
  const [active, setActive] = React.useState('karnes');

  const yards = {
    karnes: { name: 'Karnes City, TX', region: 'South Texas · Eagle Ford', cx: 580, cy: 380, phone: '(830) 555-0140', tanks: 180 },
    midland: { name: 'Midland, TX', region: 'Permian Basin', cx: 380, cy: 280, phone: '(432) 555-0112', tanks: 140 },
    pecos: { name: 'Pecos, TX', region: 'Delaware Basin', cx: 300, cy: 280, phone: '(432) 555-0198', tanks: 60 },
    loving: { name: 'Loving, NM', region: 'Delaware Basin', cx: 275, cy: 250, phone: '(575) 555-0108', tanks: 40 },
  };

  const yard = yards[active];

  return (
    <section id="service-area" className="service-area-section">
      <div className="container">
        <div className="section-head">
          <div><div className="eyebrow"><span className="dot"></span>SERVICE AREA</div></div>
          <div>
            <h2>Four yards. Two basins. One number to call.</h2>
            <p style={{ marginTop: 18 }}>
              Our yards sit where the work is — Eagle Ford and the Permian. Dispatch handles every call, and we can usually have iron at your pad inside four hours.
            </p>
          </div>
        </div>

        <div className="map-grid">
          <div className="map-surface">
            <svg viewBox="0 0 720 500" className="svg-map">
              <defs>
                <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--border)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="720" height="500" fill="url(#grid)" />

              {/* Texas outline (simplified) */}
              <path
                d="M 180 230 L 180 160 L 230 155 L 260 140 L 320 140 L 360 170 L 390 165 L 420 140 L 460 135 L 490 155 L 520 145 L 560 160 L 580 200 L 600 220 L 620 250 L 640 290 L 640 340 L 620 370 L 600 410 L 560 430 L 520 440 L 480 440 L 440 450 L 400 445 L 370 430 L 340 410 L 320 390 L 280 360 L 250 330 L 230 300 L 210 270 Z"
                fill="var(--bg-sunken)"
                stroke="var(--border-strong)"
                strokeWidth="1.5"
              />
              {/* NM outline (simplified, west of TX) */}
              <path
                d="M 80 120 L 250 120 L 250 260 L 235 280 L 80 280 Z"
                fill="var(--bg-sunken)"
                stroke="var(--border-strong)"
                strokeWidth="1.5"
              />
              <text x="140" y="200" fontFamily="var(--font-mono)" fontSize="11" fill="var(--muted)" letterSpacing="2">NEW MEXICO</text>
              <text x="420" y="330" fontFamily="var(--font-mono)" fontSize="14" fill="var(--muted)" letterSpacing="3" fontWeight="500">TEXAS</text>

              {/* Basin overlays */}
              <ellipse cx="320" cy="275" rx="90" ry="50" fill="var(--brand-primary)" opacity="0.08" />
              <text x="320" y="240" fontFamily="var(--font-mono)" fontSize="9" fill="var(--brand-primary-deep)" letterSpacing="1.5" textAnchor="middle" opacity="0.9">PERMIAN BASIN</text>

              <ellipse cx="570" cy="390" rx="75" ry="40" fill="var(--accent)" opacity="0.10" />
              <text x="570" y="420" fontFamily="var(--font-mono)" fontSize="9" fill="var(--accent)" letterSpacing="1.5" textAnchor="middle" opacity="0.95">EAGLE FORD</text>

              {/* Route lines */}
              <path d={`M ${yards.midland.cx} ${yards.midland.cy} L ${yards.pecos.cx} ${yards.pecos.cy} L ${yards.loving.cx} ${yards.loving.cy}`}
                    stroke="var(--brand-primary)" strokeWidth="1" strokeDasharray="3 3" fill="none" opacity="0.4"/>

              {/* Yard markers */}
              {Object.entries(yards).map(([key, y]) => (
                <g key={key} style={{ cursor: 'pointer' }} onClick={() => setActive(key)}>
                  {active === key && (
                    <circle cx={y.cx} cy={y.cy} r="18" fill="var(--accent)" opacity="0.2">
                      <animate attributeName="r" from="14" to="26" dur="1.8s" repeatCount="indefinite"/>
                      <animate attributeName="opacity" from="0.4" to="0" dur="1.8s" repeatCount="indefinite"/>
                    </circle>
                  )}
                  <circle
                    cx={y.cx} cy={y.cy} r={active === key ? 9 : 6}
                    fill={active === key ? 'var(--accent)' : 'var(--brand-primary)'}
                    stroke="var(--surface)" strokeWidth="2"
                  />
                  <text
                    x={y.cx + 14} y={y.cy + 4}
                    fontFamily="var(--font-mono)"
                    fontSize="11"
                    fill={active === key ? 'var(--ink)' : 'var(--muted)'}
                    fontWeight={active === key ? 600 : 400}
                  >{y.name.split(',')[0].toUpperCase()}</text>
                </g>
              ))}
            </svg>
            <div className="map-legend mono">
              <div><span className="legend-dot" style={{ background: 'var(--brand-primary)' }}></span>Yard</div>
              <div><span className="legend-dot" style={{ background: 'var(--accent)' }}></span>Active dispatch</div>
            </div>
          </div>

          <div className="yard-panel">
            <div className="mono" style={{ fontSize: 10, letterSpacing: '.14em', color: 'var(--muted)', marginBottom: 10 }}>
              YARD · {Object.keys(yards).indexOf(active)+1} OF 4
            </div>
            <h3>{yard.name}</h3>
            <div className="mono" style={{ fontSize: 12, color: 'var(--accent)', letterSpacing: '.06em', marginTop: 6 }}>{yard.region}</div>
            <div className="yard-stats">
              <div>
                <div className="yn">{yard.tanks}+</div>
                <div className="yl mono">Tanks staged</div>
              </div>
              <div>
                <div className="yn">24/7</div>
                <div className="yl mono">Dispatch</div>
              </div>
              <div>
                <div className="yn">&lt; 4h</div>
                <div className="yl mono">Avg. to pad</div>
              </div>
            </div>
            <div className="yard-contact">
              <div>
                <div className="mono" style={{ fontSize: 10, letterSpacing: '.14em', color: 'var(--muted)' }}>DISPATCH</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600 }}>{yard.phone}</div>
              </div>
              <a href="#quote" className="btn btn-primary" style={{ padding: '10px 16px' }}>Request from this yard</a>
            </div>
            <hr className="hairline" style={{ margin: '24px 0' }}/>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {Object.entries(yards).map(([key, y]) => (
                <button key={key}
                  onClick={() => setActive(key)}
                  className={`yard-chip ${active === key ? 'active' : ''}`}>
                  {y.name.split(',')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .service-area-section { padding-bottom: 96px; }
        .map-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: 28px;
          align-items: stretch;
        }
        @media (max-width: 960px) { .map-grid { grid-template-columns: 1fr; } }
        .map-surface {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          position: relative;
          overflow: hidden;
          padding: 16px;
        }
        .svg-map { width: 100%; height: auto; display: block; }
        .map-legend {
          position: absolute;
          bottom: 18px; left: 18px;
          display: flex;
          gap: 18px;
          font-size: 10px;
          letter-spacing: .14em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .legend-dot {
          display: inline-block;
          width: 8px; height: 8px; border-radius: 50%;
          margin-right: 6px;
          vertical-align: middle;
        }
        .yard-panel {
          background: var(--ink);
          color: var(--bg);
          border-radius: 12px;
          padding: 28px;
          display: flex;
          flex-direction: column;
        }
        .yard-panel h3 {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 36px;
          letter-spacing: -0.025em;
          margin: 0;
          line-height: 1;
        }
        .yard-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin: 26px 0;
          padding: 20px 0;
          border-top: 1px solid rgba(255,255,255,.14);
          border-bottom: 1px solid rgba(255,255,255,.14);
        }
        .yn {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 30px;
          letter-spacing: -0.02em;
          line-height: 1;
        }
        .yl {
          font-size: 10px;
          letter-spacing: .14em;
          text-transform: uppercase;
          color: rgba(255,255,255,.6);
          margin-top: 6px;
        }
        .yard-contact {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .yard-chip {
          padding: 10px 14px;
          background: rgba(255,255,255,.06);
          border: 1px solid rgba(255,255,255,.1);
          border-radius: 6px;
          color: rgba(255,255,255,.75);
          font-size: 13px;
          text-align: left;
          font-family: var(--font-mono);
          letter-spacing: .03em;
        }
        .yard-chip.active {
          background: var(--accent);
          color: #111;
          border-color: var(--accent);
        }
      `}</style>
    </section>
  );
};

window.ServiceArea = ServiceArea;
