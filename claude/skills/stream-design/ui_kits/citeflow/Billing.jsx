/* global React, CF, CFCard, CFPillMint, CFSecondaryBtn, CFStatusPill, Icon */

// ============================================================
// Billing — paid user subscription page
// ============================================================
function BillingPaid() {
  return (
    <PageShell title="Subscription" subtitle="Manage your plan, add-ons, and payment details.">
      <PlanDetailsCard />
      <AddonsOverviewCard />
      <RefundCard />
    </PageShell>
  );
}

function BillingFree() {
  return (
    <PageShell title="Subscription" subtitle="You're on the free tier. Upgrade to monitor more citations.">
      <CFCard style={{ padding: 48, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <div style={{ width: 56, height: 56, borderRadius: 14, background: 'rgba(60,255,208,0.08)', border: '1px solid rgba(60,255,208,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: CF.mint }}>
          <Icon name="card" size={24} />
        </div>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>No active subscription</h2>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', margin: '8px 0 0', maxWidth: 360, lineHeight: 1.5 }}>Unlock unlimited URL tracking, AI reports, and priority citation alerts with a paid plan.</p>
        </div>
        <CFPillMint icon={<Icon name="arrowRight" size={14}/>}>View pricing</CFPillMint>
      </CFCard>
    </PageShell>
  );
}

// ---------- Sub-cards ---------------------------------------
function PlanDetailsCard() {
  const fields = [
    { label: "PLAN", value: "Growth", sub: "$49 / month" },
    { label: "STATUS", value: <CFStatusPill tone="mint"><span style={{width:6,height:6,borderRadius:'50%',background:CF.mint,display:'inline-block'}}/>Active</CFStatusPill> },
    { label: "CURRENT PERIOD", value: "Apr 4 – May 4, 2026", sub: "12 days remaining" },
    { label: "NEXT CHARGE", value: "May 4, 2026", sub: "$49.00 USD · Visa •• 4242" },
  ];
  return (
    <CFCard>
      <CardHeader title="Plan details" action={<CFSecondaryBtn icon={<Icon name="refresh" size={13}/>}>Change plan</CFSecondaryBtn>}/>
      <div className="cf-divider" style={{ background: CF.borderDiv, margin: '18px 0' }}/>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px 32px' }}>
        {fields.map(f => (
          <div key={f.label}>
            <div className="cf-label-sm" style={{ fontFamily: CF.mono, fontSize: 9, fontWeight: 700, letterSpacing: '1.6px', textTransform: 'uppercase', color: CF.textMeta, marginBottom: 6 }}>{f.label}</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: CF.white }}>{f.value}</div>
            {f.sub && <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{f.sub}</div>}
          </div>
        ))}
      </div>
      <div style={{ height: 1, background: CF.borderDiv, margin: '20px 0 18px' }}/>
      <div style={{ display: 'flex', gap: 8 }}>
        <CFSecondaryBtn>Cancel subscription</CFSecondaryBtn>
      </div>
    </CFCard>
  );
}

function AddonsOverviewCard() {
  const stats = [
    { label: "URL SLOTS", value: "250", sub: "+50 lifetime" },
    { label: "AI REPORTS", value: "80", sub: "+20 this month" },
    { label: "ACTIVE ADD-ONS", value: "3", sub: "2 expire soon" },
  ];
  const active = [
    { name: "URL Pack · 50 slots", days: 18, tone: 'gray' },
    { name: "AI Report Boost · 20 reports", days: 6, tone: 'amber' },
    { name: "Priority Crawl · unlimited", days: 2, tone: 'red' },
  ];
  return (
    <CFCard>
      <CardHeader title="Add-ons" action={<CFPillMint icon={<Icon name="arrowRight" size={13}/>} style={{ padding: '8px 16px', fontSize: 12, minHeight: 36 }}>Manage</CFPillMint>}/>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 18 }}>
        {stats.map(s => (
          <div key={s.label} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: '14px 16px' }}>
            <div style={{ fontFamily: CF.mono, fontSize: 9, fontWeight: 700, letterSpacing: '1.6px', textTransform: 'uppercase', color: CF.textMeta }}>{s.label}</div>
            <div style={{ fontSize: 26, fontWeight: 700, marginTop: 6, letterSpacing: '-0.5px' }}>{s.value}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{s.sub}</div>
          </div>
        ))}
      </div>
      <div style={{ height: 1, background: CF.borderDiv, margin: '20px 0 14px' }}/>
      <div style={{ fontFamily: CF.mono, fontSize: 9, fontWeight: 700, letterSpacing: '1.6px', textTransform: 'uppercase', color: CF.textMeta, marginBottom: 10 }}>ACTIVE · 3</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {active.map(a => (
          <div key={a.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 2px' }}>
            <Icon name="clock" size={14} color={CF.textMeta}/>
            <div style={{ flex: 1, fontSize: 13 }}>{a.name}</div>
            <CFStatusPill tone={a.tone}>{a.days}d left</CFStatusPill>
          </div>
        ))}
      </div>
    </CFCard>
  );
}

function RefundCard() {
  return (
    <CFCard style={{ background: 'rgba(60,255,208,0.03)', border: '1px solid rgba(60,255,208,0.15)' }}>
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(60,255,208,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: CF.mint, flexShrink: 0 }}>
          <Icon name="alert" size={16}/>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Refund eligibility</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 4, lineHeight: 1.5 }}>You're within the 14-day refund window. If you cancel now, you'll be refunded $49.00 to Visa •• 4242.</div>
        </div>
        <CFSecondaryBtn>Request refund</CFSecondaryBtn>
      </div>
    </CFCard>
  );
}

// ---------- Shared ------------------------------------------
function CardHeader({ title, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, letterSpacing: '-0.1px' }}>{title}</h3>
      {action}
    </div>
  );
}

function PageShell({ title, subtitle, children }) {
  return (
    <div style={{ maxWidth: 768, padding: '32px 20px', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <header>
        <div style={{ fontFamily: CF.mono, fontSize: 10, fontWeight: 700, letterSpacing: '1.8px', textTransform: 'uppercase', color: CF.mint, marginBottom: 10 }}>/ BILLING</div>
        <h1 className="cf-h1" style={{ fontSize: 28, fontWeight: 700, margin: 0, letterSpacing: '-0.4px' }}>{title}</h1>
        <p className="cf-sub" style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', margin: '6px 0 0', lineHeight: 1.5 }}>{subtitle}</p>
      </header>
      {children}
    </div>
  );
}

Object.assign(window, { BillingPaid, BillingFree, PageShell, CardHeader });
