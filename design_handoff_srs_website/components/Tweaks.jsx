// Tweaks.jsx — tweaks panel
const Tweaks = ({ settings, setSettings }) => {
  const [active, setActive] = React.useState(false);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onMsg = (e) => {
      const d = e.data || {};
      if (d.type === '__activate_edit_mode') { setActive(true); setVisible(true); }
      if (d.type === '__deactivate_edit_mode') { setActive(false); setVisible(false); }
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const update = (key, val) => {
    const next = { ...settings, [key]: val };
    setSettings(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [key]: val } }, '*');
  };

  if (!visible) return null;

  return (
    <div className="tweaks-panel">
      <h4>
        <span>TWEAKS</span>
        <button onClick={() => setVisible(false)} style={{ color: 'inherit', fontSize: 14 }}>×</button>
      </h4>
      <TweakGroup label="Hero layout">
        <TweakOptions value={settings.heroVariant} onChange={v => update('heroVariant', v)}
          options={[['portal', 'Portal'], ['classic', 'Image'], ['data', 'Data']]}/>
      </TweakGroup>
      <TweakGroup label="Palette">
        <TweakOptions value={settings.palette} onChange={v => update('palette', v)}
          options={[['signal', 'Signal blue'], ['steel', 'Steel'], ['highvis', 'High-vis']]}/>
      </TweakGroup>
      <TweakGroup label="Typography">
        <TweakOptions value={settings.type} onChange={v => update('type', v)}
          options={[['default', 'Archivo'], ['technical', 'Plex'], ['editorial', 'Fraunces']]}/>
      </TweakGroup>
      <TweakGroup label="Theme">
        <TweakOptions value={settings.theme} onChange={v => update('theme', v)}
          options={[['light', 'Light'], ['dark', 'Dark']]}/>
      </TweakGroup>
    </div>
  );
};

const TweakGroup = ({ label, children }) => (
  <div className="group">
    <label>{label}</label>
    {children}
  </div>
);

const TweakOptions = ({ value, onChange, options }) => (
  <div className="options">
    {options.map(([k, v]) => (
      <button key={k} className={`opt ${value === k ? 'active' : ''}`} onClick={() => onChange(k)}>
        {v}
      </button>
    ))}
  </div>
);

window.Tweaks = Tweaks;
