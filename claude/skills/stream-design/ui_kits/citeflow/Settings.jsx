/* global React, CF, CFCard, CFPillMint, CFSecondaryBtn, CFStatusPill, Icon */
const { useState: useSSt } = React;

// ============================================================
// Settings — Profile & Security
// ============================================================

function ProfilePage() {
  return (
    <div style={{ maxWidth: 768, padding: '32px 20px', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <header>
        <div style={{ fontFamily: CF.mono, fontSize: 10, fontWeight: 700, letterSpacing: '1.8px', textTransform: 'uppercase', color: CF.mint, marginBottom: 10 }}>/ ACCOUNT / PROFILE</div>
        <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0, letterSpacing: '-0.4px' }}>Profile</h1>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', margin: '6px 0 0', lineHeight: 1.5 }}>Your public profile info and workspace identity.</p>
      </header>

      <CFCard>
        <CardHeader2 title="Identity"/>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 18, paddingBottom: 20, borderBottom: `1px solid ${CF.borderDiv}` }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg, #3cffd0, #5200ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700, color: '#000' }}>SV</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Sofia Vuković</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 2 }}>sofia@acme.com</div>
          </div>
          <CFSecondaryBtn>Change avatar</CFSecondaryBtn>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 18 }}>
          <Field label="FULL NAME" value="Sofia Vuković"/>
          <Field label="DISPLAY NAME" value="sofia.v"/>
          <Field label="EMAIL" value="sofia@acme.com" icon="mail"/>
          <Field label="TIMEZONE" value="Europe / Belgrade"/>
        </div>
      </CFCard>

      <CFCard>
        <CardHeader2 title="Workspace"/>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 18 }}>
          <Field label="WORKSPACE" value="Acme Marketing"/>
          <Field label="ROLE" value="Owner"/>
        </div>
      </CFCard>

      <CFCard style={{ border: '1px solid rgba(248,113,113,0.15)', background: 'rgba(248,113,113,0.02)' }}>
        <CardHeader2 title="Danger zone"/>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginTop: 12 }}>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', maxWidth: 460 }}>Deleting your account is permanent. All tracked citations, reports, and billing history will be removed within 30 days.</div>
          <button style={{ background: 'rgba(248,113,113,0.08)', color: CF.red, border: '1px solid rgba(248,113,113,0.3)', borderRadius: 9999, padding: '10px 18px', fontSize: 13, fontWeight: 500, cursor: 'pointer', minHeight: 44 }}>Delete account</button>
        </div>
      </CFCard>
    </div>
  );
}

function SecurityPage() {
  return (
    <div style={{ maxWidth: 768, padding: '32px 20px', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <header>
        <div style={{ fontFamily: CF.mono, fontSize: 10, fontWeight: 700, letterSpacing: '1.8px', textTransform: 'uppercase', color: CF.mint, marginBottom: 10 }}>/ ACCOUNT / SECURITY</div>
        <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0, letterSpacing: '-0.4px' }}>Security</h1>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', margin: '6px 0 0', lineHeight: 1.5 }}>Passwords, two-factor, and active sessions.</p>
      </header>

      <CFCard>
        <CardHeader2 title="Password" action={<CFSecondaryBtn>Change</CFSecondaryBtn>}/>
        <div style={{ marginTop: 14, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>Last changed <span style={{ color: CF.white }}>62 days ago</span>.</div>
      </CFCard>

      <CFCard>
        <CardHeader2 title="Two-factor authentication" action={<CFStatusPill tone="mint">Enabled</CFStatusPill>}/>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginTop: 14 }}>
          <FactorRow icon="smartphone" name="Authenticator app" sub="iPhone 15 · added Feb 2, 2026" enabled/>
          <FactorRow icon="key" name="Recovery codes" sub="8 unused" action="View"/>
          <FactorRow icon="mail" name="Email backup" sub="sofia@acme.com"/>
        </div>
      </CFCard>

      <CFCard>
        <CardHeader2 title="Active sessions"/>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 14 }}>
          <Session device="MacBook Pro · Chrome" loc="Belgrade, RS" current when="Now"/>
          <Session device="iPhone 15 · CiteFlow iOS" loc="Belgrade, RS" when="2h ago"/>
          <Session device="Windows · Firefox" loc="Novi Sad, RS" when="3 days ago"/>
        </div>
        <div style={{ height: 1, background: CF.borderDiv, margin: '16px 0 14px' }}/>
        <button style={{ background: 'rgba(248,113,113,0.08)', color: CF.red, border: '1px solid rgba(248,113,113,0.3)', borderRadius: 9999, padding: '10px 18px', fontSize: 13, fontWeight: 500, cursor: 'pointer', minHeight: 40 }}>Sign out all other sessions</button>
      </CFCard>
    </div>
  );
}

function FactorRow({ icon, name, sub, enabled, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 2px', borderTop: `1px solid ${CF.borderDiv}` }}>
      <div style={{ width: 34, height: 34, borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: CF.white }}>
        <Icon name={icon} size={15}/>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 500 }}>{name}</div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2, fontFamily: CF.mono, letterSpacing: '0.8px', textTransform: 'uppercase' }}>{sub}</div>
      </div>
      {enabled && <CFStatusPill tone="mint">Active</CFStatusPill>}
      {action && <CFSecondaryBtn>{action}</CFSecondaryBtn>}
    </div>
  );
}

function Session({ device, loc, when, current }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 2px', borderTop: `1px solid ${CF.borderDiv}` }}>
      <div style={{ width: 8, height: 8, borderRadius: '50%', background: current ? CF.mint : 'rgba(255,255,255,0.2)' }}/>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }}>
          {device}
          {current && <CFStatusPill tone="mint">Current</CFStatusPill>}
        </div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2, fontFamily: CF.mono, letterSpacing: '0.8px', textTransform: 'uppercase' }}>{loc} · {when}</div>
      </div>
      {!current && <button style={{ background: 'transparent', color: 'rgba(255,255,255,0.55)', border: 'none', fontSize: 12, cursor: 'pointer' }}>Revoke</button>}
    </div>
  );
}

function Field({ label, value, icon }) {
  return (
    <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '12px 14px' }}>
      <div style={{ fontFamily: CF.mono, fontSize: 9, fontWeight: 700, letterSpacing: '1.6px', textTransform: 'uppercase', color: CF.textMeta, marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }}>
        {icon && <Icon name={icon} size={14} color={CF.textMeta}/>}
        {value}
      </div>
    </div>
  );
}

function CardHeader2({ title, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, letterSpacing: '-0.1px' }}>{title}</h3>
      {action}
    </div>
  );
}

Object.assign(window, { ProfilePage, SecurityPage });
