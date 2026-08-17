/* global React, CF, CFCard, CFPillMint, CFSecondaryBtn, CFStatusPill, Icon, PageShell, CardHeader */
const { useState: useAOState } = React;

// ============================================================
// Add-ons page
// ============================================================
function AddonsPage() {
  return (
    <div style={{ maxWidth: 768, padding: '32px 20px', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <BackLink />
      <header>
        <div style={{ fontFamily: CF.mono, fontSize: 10, fontWeight: 700, letterSpacing: '1.8px', textTransform: 'uppercase', color: CF.mint, marginBottom: 10 }}>/ BILLING / ADD-ONS</div>
        <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0, letterSpacing: '-0.4px' }}>Add-ons</h1>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', margin: '6px 0 0', lineHeight: 1.5 }}>Buy one-time boosts. Lifetime grants never expire; period grants reset on renewal.</p>
      </header>

      <BuyAddonsCard />
      <LifetimeCard />
      <ActiveCard />
      <ConsumedCard />
      <ExpiredCard />
    </div>
  );
}

function BackLink() {
  return (
    <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontFamily: CF.mono, letterSpacing: '1.4px', textTransform: 'uppercase', color: CF.textMeta, fontWeight: 700 }}>
      <Icon name="arrowLeft" size={12}/> Back to Subscription
    </a>
  );
}

function BuyAddonsCard() {
  const products = [
    { name: "URL Slots", desc: "50 extra tracking slots · lifetime", price: "$19" },
    { name: "AI Reports", desc: "20 extra reports · this period", price: "$12" },
    { name: "Priority Crawl", desc: "Unlimited · 30 days", price: "$29" },
  ];
  return (
    <CFCard style={{ background: 'linear-gradient(180deg, rgba(60,255,208,0.04), rgba(60,255,208,0.01))', border: '1px solid rgba(60,255,208,0.18)' }}>
      <CardHeader title="Buy add-ons"/>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 4 }}>Paid tier only. Purchases apply instantly.</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
        {products.map(p => <BuyRow key={p.name} {...p}/>)}
      </div>
    </CFCard>
  );
}

function BuyRow({ name, desc, price }) {
  const [qty, setQty] = useAOState(1);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', alignItems: 'center', gap: 14, padding: '14px 16px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14 }}>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600 }}>{name}</div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2, fontFamily: CF.mono, letterSpacing: '0.8px', textTransform: 'uppercase' }}>{desc} · {price} each</div>
      </div>
      <Stepper qty={qty} setQty={setQty}/>
      <CFPillMint style={{ padding: '8px 18px', fontSize: 12, minHeight: 36 }}>Buy · ${parseInt(price.slice(1))*qty}</CFPillMint>
    </div>
  );
}

function Stepper({ qty, setQty }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 9999, padding: 2, minHeight: 36 }}>
      <StepBtn onClick={() => setQty(Math.max(1, qty-1))}><Icon name="minus" size={12}/></StepBtn>
      <div style={{ width: 28, textAlign: 'center', fontSize: 13, fontWeight: 600 }}>{qty}</div>
      <StepBtn onClick={() => setQty(qty+1)}><Icon name="plus" size={12}/></StepBtn>
    </div>
  );
}

function StepBtn({ children, onClick }) {
  const [hov, setHov] = useAOState(false);
  return <button onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
    style={{ width: 28, height: 28, borderRadius: '50%', border: 'none', background: hov ? 'rgba(255,255,255,0.1)' : 'transparent', color: CF.white, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>{children}</button>;
}

function LifetimeCard() {
  return (
    <CFCard>
      <CardHeader title="Lifetime grants"/>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 4 }}>Never expire. Added to your base plan permanently.</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 18 }}>
        <Stat label="URL SLOTS" value="+50" sub="From 2 purchases"/>
        <Stat label="AI REPORTS" value="+30" sub="From 1 purchase"/>
      </div>
    </CFCard>
  );
}

function ActiveCard() {
  const items = [
    { name: "URL Pack · 50 slots", remaining: "32 / 50 left", days: 18, tone: 'gray' },
    { name: "AI Report Boost · 20 reports", remaining: "14 / 20 left", days: 6, tone: 'amber' },
    { name: "Priority Crawl · unlimited", remaining: "—", days: 2, tone: 'red' },
  ];
  return (
    <CFCard>
      <CardHeader title="Active & unconsumed"/>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 4 }}>In use right now. Expires if not consumed by end of period.</div>
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 14 }}>
        {items.map((it, i) => (
          <div key={it.name} style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto auto', alignItems: 'center', gap: 12, padding: '12px 2px', borderTop: i === 0 ? 'none' : `1px solid ${CF.borderDiv}` }}>
            <Icon name="clock" size={15} color={CF.textMeta}/>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{it.name}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2, fontFamily: CF.mono, letterSpacing: '0.8px', textTransform: 'uppercase' }}>{it.remaining}</div>
            </div>
            <CFStatusPill tone={it.tone}>{it.days}d</CFStatusPill>
          </div>
        ))}
      </div>
    </CFCard>
  );
}

function ConsumedCard() {
  const items = [
    "acme.com · URL Pack",
    "shop.acme.com · URL Pack",
    "beta.acme.com · AI Report Boost",
  ];
  return (
    <CFCard>
      <CardHeader title="Consumed this period"/>
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 14 }}>
        {items.map((it, i) => (
          <div key={it} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 2px', borderTop: i === 0 ? 'none' : `1px solid ${CF.borderDiv}` }}>
            <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(60,255,208,0.15)', color: CF.mint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="check" size={11} strokeWidth={2.5}/>
            </div>
            <div style={{ fontSize: 13, flex: 1 }}>{it}</div>
            <div style={{ fontFamily: CF.mono, fontSize: 10, letterSpacing: '1.2px', textTransform: 'uppercase', color: CF.textMeta }}>APR 12</div>
          </div>
        ))}
      </div>
    </CFCard>
  );
}

function ExpiredCard() {
  const items = [
    "AI Report Boost · 5 unused",
  ];
  return (
    <CFCard>
      <CardHeader title="Expired unused"/>
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 14 }}>
        {items.map((it, i) => (
          <div key={it} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 2px', borderTop: i === 0 ? 'none' : `1px solid ${CF.borderDiv}` }}>
            <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(248,113,113,0.15)', color: CF.red, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="x" size={11} strokeWidth={2.5}/>
            </div>
            <div style={{ fontSize: 13, flex: 1, color: 'rgba(255,255,255,0.6)' }}>{it}</div>
            <div style={{ fontFamily: CF.mono, fontSize: 10, letterSpacing: '1.2px', textTransform: 'uppercase', color: CF.textMeta }}>MAR 4</div>
          </div>
        ))}
      </div>
    </CFCard>
  );
}

function Stat({ label, value, sub }) {
  return (
    <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: '14px 16px' }}>
      <div style={{ fontFamily: CF.mono, fontSize: 9, fontWeight: 700, letterSpacing: '1.6px', textTransform: 'uppercase', color: CF.textMeta }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 700, marginTop: 6, letterSpacing: '-0.5px', color: CF.mint }}>{value}</div>
      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{sub}</div>
    </div>
  );
}

Object.assign(window, { AddonsPage });
