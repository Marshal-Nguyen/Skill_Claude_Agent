/* global React, CF, CFPillMint, CFGhostBtn, Icon */
const { useState: useSBState } = React;

// ============================================================
// Sidebar — w-52, sticky nav, CTA + sign out at bottom
// ============================================================
function Sidebar({ active = "dashboard", plan = "paid", onNav }) {
  const groups = [
    { label: "MAIN", items: [
      { id: "dashboard", name: "Dashboard", icon: "dashboard" },
    ]},
    { label: "BILLING", items: [
      { id: "billing", name: "Subscription", icon: "card" },
    ]},
    { label: "ACCOUNT", items: [
      { id: "profile", name: "Profile", icon: "user" },
      { id: "security", name: "Security", icon: "shield" },
    ]},
  ];

  return (
    <aside style={styles.root}>
      <div style={styles.header}>
        <img src="../../assets/citeflow-logo.png" alt="" style={styles.logo}/>
        <div>
          <div style={styles.brand}>CiteFlow</div>
          <div style={styles.brandSub}>SEO monitoring</div>
        </div>
      </div>

      <nav style={styles.nav}>
        {groups.map(g => (
          <div key={g.label} style={styles.group}>
            <div style={styles.groupLabel}>{g.label}</div>
            {g.items.map(it => (
              <NavItem key={it.id} {...it} active={active === it.id} onClick={() => onNav?.(it.id)}/>
            ))}
          </div>
        ))}
      </nav>

      <div style={styles.bottom}>
        {plan === "free" ? (
          <CFPillMint block icon={<Icon name="sparkles" size={14}/>}>Upgrade Plan</CFPillMint>
        ) : (
          <CFPillMint block outlined icon={<Icon name="zap" size={14}/>}>Buy Add-ons</CFPillMint>
        )}
        <CFGhostBtn block icon={<Icon name="logout" size={14}/>}>Sign Out</CFGhostBtn>
      </div>
    </aside>
  );
}

function NavItem({ name, icon, active, onClick }) {
  const [hov, setHov] = useSBState(false);
  const bg = active ? 'rgba(60,255,208,0.08)' : (hov ? 'rgba(255,255,255,0.04)' : 'transparent');
  const color = active ? CF.mint : (hov ? CF.white : 'rgba(255,255,255,0.7)');
  const border = active ? '1px solid rgba(60,255,208,0.15)' : '1px solid transparent';
  return (
    <button onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: bg, color, border, borderRadius: 10, padding: '9px 12px', width: '100%', display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 500, textAlign: 'left', transition: 'all 120ms ease', cursor: 'pointer' }}>
      <Icon name={icon} size={15} />
      {name}
    </button>
  );
}

const styles = {
  root: { width: 208, minHeight: '100%', background: CF.sidebarBg, borderRight: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', padding: '20px 14px', gap: 22 },
  header: { display: 'flex', alignItems: 'center', gap: 10, padding: '0 4px 18px', borderBottom: '1px solid rgba(255,255,255,0.05)' },
  logo: { width: 32, height: 32, borderRadius: 8 },
  brand: { fontSize: 15, fontWeight: 700, letterSpacing: '-0.2px', color: CF.white, lineHeight: 1.1 },
  brandSub: { fontFamily: CF.mono, fontSize: 9, fontWeight: 500, letterSpacing: '1.4px', textTransform: 'uppercase', color: CF.textMeta, marginTop: 3 },
  nav: { flex: 1, display: 'flex', flexDirection: 'column', gap: 20 },
  group: { display: 'flex', flexDirection: 'column', gap: 2 },
  groupLabel: { fontFamily: CF.mono, fontSize: 9, fontWeight: 700, letterSpacing: '1.6px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', padding: '0 12px 8px' },
  bottom: { display: 'flex', flexDirection: 'column', gap: 6, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.05)' },
};

Object.assign(window, { Sidebar });
