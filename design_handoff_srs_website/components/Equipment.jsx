// Equipment.jsx — product catalog
const Equipment = () => {
  const [active, setActive] = React.useState(0);
  const items = [
    {
      name: '500 bbl Frac Tank',
      tag: 'Workhorse',
      desc: 'The tank that built the company. 500-barrel capacity, fully sealed, ready for produced water, flowback, or brine.',
      specs: [
        ['Capacity', '500 bbl / 21,000 gal'],
        ['Footprint', '40\' L × 8.5\' W × 12\' H'],
        ['Material', 'A36 steel, interior coated'],
        ['Fittings', '4" NPT × 4 ports'],
        ['Access', 'Dual rear ladder + top walkway'],
      ],
      img: 'assets/about.png',
      imgLabel: 'SRS 500 bbl frac tank on pad',
      tag2: 'Most requested',
      specSheet: 'assets/SRS_Frac_Tank_Spec_Sheet.pdf',
    },
    {
      name: 'Chem Tank',
      tag: 'CT-Series',
      desc: 'Purpose-built for chemical service — full-coverage interior coating, sealed seams, and a bolted-flange chem-rated valve. One 22,000-gallon trailer replaces four ISO trailers.',
      specs: [
        ['Capacity', '22,000 gallons (~4 ISO trailers)'],
        ['Interior', 'Chemical-resistant lining, full wall-to-wall'],
        ['Discharge', 'Bolted-flange ball valve, QR-tagged'],
        ['Vent', 'Pressure / vacuum relief'],
        ['Trailer', 'DOT-compliant, tandem axle'],
        ['Add-ons', 'Level telemetry, heat/insulation, 2° containment'],
      ],
      img: null,
      imgLabel: 'CHEM TANK — PHOTO TBD',
      tag2: 'Chemical service',
      specSheet: 'assets/SRS_Chem_Tank_Spec_Sheet.pdf',
    },
    {
      name: 'Acid Tank',
      tag: 'Specialty',
      desc: 'Lined tanks formulated for acid storage during frac and stimulation jobs. Fully certified, pressure-rated fittings.',
      specs: [
        ['Capacity', '200 bbl / 8,400 gal'],
        ['Lining', 'Chemical-resistant epoxy'],
        ['Venting', 'Pressure-vacuum relief'],
        ['Fittings', '3" stainless + camlock'],
        ['Handling', 'Forklift pockets + rigging eyes'],
      ],
      img: 'assets/acid.png',
      imgLabel: 'SRS green acid tank',
      tag2: 'Chemical service',
      specSheet: 'assets/SRS_Acid_Tank_Spec_Sheet.pdf',
    },
    {
      name: 'Gas Buster',
      tag: 'Specialty',
      desc: 'Mud-gas separators sized for drilling operations. Separates gas from returning drilling fluid safely and efficiently.',
      specs: [
        ['Type', 'Atmospheric mud-gas separator'],
        ['Gas capacity', '75 MMscfd'],
        ['Inlet', '10" flanged'],
        ['Flare line', '8" ANSI 150'],
        ['Stairs', 'OSHA-compliant platforms'],
      ],
      img: 'assets/specialty.jpg',
      imgLabel: 'SRS gas buster on location',
      tag2: 'Drilling operations',
      specSheet: 'assets/SRS_Gas_Buster_Spec_Sheet.pdf',
    },
    {
      name: 'Mud Tank',
      tag: 'Drilling',
      desc: 'Rectangular steel tanks for drilling fluid storage and mixing, compatible with industry-standard shaker layouts.',
      specs: [
        ['Capacity', '400 bbl / 16,800 gal'],
        ['Compartments', '2–3 section configurable'],
        ['Shaker', 'Top-deck ready'],
        ['Agitator', 'Optional, dual-axis'],
        ['Walkway', 'Hot-dipped galvanized'],
      ],
      img: null,
      imgLabel: 'MUD TANK — PHOTO TBD',
      tag2: 'Drilling service',
      specSheet: 'assets/SRS_Mud_Tank_Spec_Sheet.pdf',
    },
    {
      name: 'Containment Berm',
      tag: 'Safety',
      desc: 'Secondary containment for any tank on the pad. Fast to deploy, compliant with EPA SPCC requirements.',
      specs: [
        ['Material', 'Reinforced XR-5 membrane'],
        ['Sizing', 'Custom to pad footprint'],
        ['Drain', 'Integrated sump + pump port'],
        ['Deploy time', '< 2 hours per tank'],
        ['Certification', '40 CFR 112 compliant'],
      ],
      img: null,
      imgLabel: 'CONTAINMENT BERM — PHOTO TBD',
      tag2: 'Compliance',
      specSheet: 'assets/SRS_Containment_Berm_Spec_Sheet.pdf',
    },
  ];
  const eq = items[active];

  return (
    <section id="equipment" className="equipment-section">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow"><span className="dot"></span>EQUIPMENT CATALOG</div>
          </div>
          <div>
            <h2>Tanks, berms, and iron — every piece runs through our own yards.</h2>
            <p style={{ marginTop: 18 }}>
              We own, inspect, and maintain every unit in our fleet. No sub-leased iron, no mystery service history. Pick the piece you need — we'll stage and deliver.
            </p>
          </div>
        </div>

        <div className="equipment-tabs">
          {items.map((it, i) => (
            <button
              key={it.name}
              className={`eq-tab ${active === i ? 'active' : ''}`}
              onClick={() => setActive(i)}
            >
              <span className="eq-tab-n mono">0{i+1}</span>
              <span className="eq-tab-name">{it.name}</span>
              <span className="eq-tab-tag mono">{it.tag}</span>
            </button>
          ))}
        </div>

        <div className="equipment-panel">
          <div className="equipment-image">
            {eq.img ? (
              <img src={eq.img} alt={eq.imgLabel} />
            ) : (
              <div className="photo-placeholder" style={{ width: '100%', height: '100%', minHeight: 360 }}>
                {eq.imgLabel}
              </div>
            )}
            <div className="equipment-image-tag">{eq.tag2}</div>
          </div>
          <div className="equipment-details">
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, flexWrap: 'wrap' }}>
              <h3>{eq.name}</h3>
              <span className="mono" style={{ fontSize: 11, letterSpacing: '.14em', color: 'var(--accent)', textTransform: 'uppercase' }}>
                ● IN STOCK
              </span>
            </div>
            <p style={{ fontSize: 17, color: 'var(--muted)', margin: '14px 0 28px', lineHeight: 1.55 }}>{eq.desc}</p>
            <div className="spec-table">
              {eq.specs.map(([k, v]) => (
                <div key={k} className="spec-row">
                  <div className="spec-k mono">{k}</div>
                  <div className="spec-v">{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 28 }}>
              <a href="#quote" className="btn btn-primary">Request this unit <span className="arrow">→</span></a>
              {eq.specSheet ? (
                <a href={eq.specSheet} target="_blank" rel="noopener" className="btn btn-ghost">
                  Download spec sheet ↓
                </a>
              ) : (
                <button className="btn btn-ghost" disabled style={{ opacity: 0.55, cursor: 'not-allowed' }}>
                  Spec sheet — coming soon
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .equipment-section { padding-bottom: 96px; }
        .equipment-tabs {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 0;
          border-top: 1px solid var(--ink);
          border-bottom: 1px solid var(--border);
          margin-bottom: 40px;
        }
        @media (max-width: 900px) { .equipment-tabs { grid-template-columns: 1fr 1fr; } }
        .eq-tab {
          text-align: left;
          padding: 20px 18px;
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          gap: 4px;
          position: relative;
          background: var(--surface);
          transition: background .2s;
        }
        .eq-tab:last-child { border-right: 0; }
        .eq-tab:hover { background: var(--bg-sunken); }
        .eq-tab.active {
          background: var(--ink);
          color: var(--bg);
        }
        .eq-tab.active .eq-tab-n,
        .eq-tab.active .eq-tab-tag { color: var(--accent); }
        .eq-tab-n {
          font-size: 10px;
          letter-spacing: .14em;
          color: var(--muted);
        }
        .eq-tab-name {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 17px;
          letter-spacing: -0.01em;
        }
        .eq-tab-tag {
          font-size: 10px;
          letter-spacing: .14em;
          text-transform: uppercase;
          color: var(--muted);
          margin-top: 4px;
        }

        .equipment-panel {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 40px;
          align-items: start;
        }
        @media (max-width: 900px) { .equipment-panel { grid-template-columns: 1fr; } }

        .equipment-image {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid var(--border);
          background: var(--bg-sunken);
          aspect-ratio: 4 / 3;
        }
        .equipment-image img {
          width: 100%; height: 100%; object-fit: cover;
        }
        .equipment-image-tag {
          position: absolute;
          bottom: 14px; left: 14px;
          background: rgba(10,31,69,.92);
          color: #fff;
          padding: 6px 12px;
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: .14em;
          text-transform: uppercase;
          border-radius: 4px;
        }

        .equipment-details h3 {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(28px, 3.5vw, 44px);
          letter-spacing: -0.025em;
          margin: 0;
          line-height: 1.04;
        }

        .spec-table {
          border-top: 1px solid var(--border);
        }
        .spec-row {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          padding: 13px 0;
          border-bottom: 1px solid var(--border);
          font-size: 14px;
        }
        .spec-k {
          font-size: 11px;
          letter-spacing: .14em;
          text-transform: uppercase;
          color: var(--muted);
          align-self: center;
        }
        .spec-v {
          color: var(--ink);
          font-weight: 500;
        }
      `}</style>
    </section>
  );
};

window.Equipment = Equipment;
