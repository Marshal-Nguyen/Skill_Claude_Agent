/* global React */
const { useState: useCFState } = React;

// ============================================================
// CiteFlow — shared primitives & styles
// ============================================================

const CF = {
  canvas: "#131313",
  sidebarBg: "#0f0f0f",
  cardBg: "#1a1a1a",
  mint: "#3cffd0",
  uv: "#5200ff",
  white: "#ffffff",
  textMeta: "#949494",
  textMuted: "rgba(255,255,255,0.55)",
  borderCard: "1px solid rgba(255,255,255,0.10)",
  borderDiv: "rgba(255,255,255,0.05)",
  amber: "#fbbf24",
  red: "#f87171",
  focus: "#1eaedb",
  font: "'Space Grotesk','Helvetica Neue',Arial,sans-serif",
  mono: "'Space Mono',monospace",
};

// Inject global style once
if (typeof document !== 'undefined' && !document.getElementById('cf-styles')) {
  const s = document.createElement('style');
  s.id = 'cf-styles';
  s.textContent = `
    .cf-scope, .cf-scope * { box-sizing: border-box; }
    .cf-scope { font-family: ${CF.font}; color: ${CF.white}; background: ${CF.canvas}; }
    .cf-scope a { color: inherit; text-decoration: none; }
    .cf-scope button { font-family: inherit; cursor: pointer; }
    .cf-scope button:focus-visible { outline: 2px solid ${CF.focus}; outline-offset: 2px; }
    .cf-label { font-family: ${CF.mono}; font-size: 10px; font-weight: 700; letter-spacing: 1.6px; text-transform: uppercase; color: ${CF.textMeta}; }
    .cf-label-sm { font-family: ${CF.mono}; font-size: 9px; font-weight: 700; letter-spacing: 1.4px; text-transform: uppercase; color: ${CF.textMeta}; }
    .cf-h1 { font-size: 24px; font-weight: 700; letter-spacing: -0.2px; margin: 0; }
    .cf-sub { font-size: 14px; color: rgba(255,255,255,0.6); margin: 4px 0 0; line-height: 1.5; }
    .cf-card { background: ${CF.cardBg}; border: ${CF.borderCard}; border-radius: 20px; padding: 24px; }
    .cf-divider { height: 1px; background: ${CF.borderDiv}; margin: 16px 0; }
  `;
  document.head.appendChild(s);
}

// ---------- Primitives ---------------------------------------
function CFCard({ children, style, padding = 24, radius = 20 }) {
  return <div style={{ background: CF.cardBg, border: CF.borderCard, borderRadius: radius, padding, ...style }}>{children}</div>;
}

function CFPillMint({ children, icon, block, onClick, outlined, style }) {
  const [hov, setHov] = useCFState(false);
  const base = outlined ? {
    background: hov ? 'rgba(60,255,208,0.18)' : 'rgba(60,255,208,0.10)',
    color: CF.mint, border: `1px solid rgba(60,255,208,${hov ? 0.5 : 0.25})`,
  } : {
    background: hov ? 'rgba(60,255,208,0.9)' : CF.mint,
    color: '#000', border: '1px solid transparent',
  };
  return (
    <button onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ ...base, borderRadius: 9999, padding: '10px 18px', fontSize: 13, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 8, width: block ? '100%' : 'auto', justifyContent: 'center', transition: 'all 150ms ease', minHeight: 44, ...style }}>
      {icon}{children}
    </button>
  );
}

function CFGhostBtn({ children, icon, block, onClick }) {
  const [hov, setHov] = useCFState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: hov ? 'rgba(255,255,255,0.05)' : 'transparent', color: hov ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.35)', border: 'none', borderRadius: 9999, padding: '10px 18px', fontSize: 13, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 8, width: block ? '100%' : 'auto', justifyContent: 'center', transition: 'all 150ms ease', minHeight: 44 }}>
      {icon}{children}
    </button>
  );
}

function CFSecondaryBtn({ children, onClick, icon }) {
  const [hov, setHov] = useCFState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: hov ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)', color: CF.white, border: '1px solid rgba(255,255,255,0.12)', borderRadius: 9999, padding: '10px 18px', fontSize: 13, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 6, transition: 'all 150ms', minHeight: 40 }}>
      {icon}{children}
    </button>
  );
}

function CFStatusPill({ tone = 'mint', children }) {
  const tones = {
    mint: { bg: 'rgba(60,255,208,0.12)', color: CF.mint, border: 'rgba(60,255,208,0.3)' },
    amber: { bg: 'rgba(251,191,36,0.12)', color: CF.amber, border: 'rgba(251,191,36,0.3)' },
    red: { bg: 'rgba(248,113,113,0.12)', color: CF.red, border: 'rgba(248,113,113,0.3)' },
    gray: { bg: 'rgba(255,255,255,0.05)', color: CF.textMeta, border: 'rgba(255,255,255,0.1)' },
  };
  const t = tones[tone];
  return <span style={{ background: t.bg, color: t.color, border: `1px solid ${t.border}`, borderRadius: 9999, padding: '3px 10px', fontSize: 10, fontWeight: 700, letterSpacing: '1.4px', textTransform: 'uppercase', fontFamily: CF.mono, display: 'inline-flex', alignItems: 'center', gap: 5 }}>{children}</span>;
}

// ---------- Icons (inline SVG, 1.75 stroke) -----------------
const Icon = ({ name, size = 16, color = 'currentColor', strokeWidth = 1.75 }) => {
  const paths = {
    dashboard: <><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></>,
    card: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></>,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
    sparkles: <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 3l.9 2.1L22 6l-2.1.9L19 9l-.9-2.1L16 6l2.1-.9zM5 15l.9 2.1L8 18l-2.1.9L5 21l-.9-2.1L2 18l2.1-.9z"/>,
    zap: <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>,
    logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></>,
    arrowRight: <path d="M5 12h14M13 6l6 6-6 6"/>,
    arrowLeft: <path d="M19 12H5M11 18l-6-6 6-6"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    check: <path d="M5 12l5 5L20 7"/>,
    x: <path d="M6 6l12 12M18 6L6 18"/>,
    link: <><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></>,
    fileText: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8M8 9h2"/></>,
    creditCard: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    minus: <path d="M5 12h14"/>,
    alert: <><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/></>,
    refresh: <><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></>,
    key: <><circle cx="8" cy="15" r="4"/><path d="M10.9 12.1L20 3M17 6l3 3M15 8l2 2"/></>,
    smartphone: <><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      {paths[name]}
    </svg>
  );
};

Object.assign(window, { CF, CFCard, CFPillMint, CFGhostBtn, CFSecondaryBtn, CFStatusPill, Icon });
