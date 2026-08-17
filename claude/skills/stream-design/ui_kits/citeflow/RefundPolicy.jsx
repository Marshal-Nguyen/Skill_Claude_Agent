/* global React, CF, CFCard, CFPillMint, CFSecondaryBtn, CFStatusPill, Icon */
const { useState: useRPState, useMemo: useRPMemo } = React;

// ============================================================
// AnnualRefundPolicy — explains 3 refund scenarios for $831/yr plan
// ============================================================

// ---------- Mock example users ------------------------------
const REFUND_EXAMPLES = [
  {
    id: 'maya',
    name: 'Maya Chen',
    role: 'Founder · Beta user',
    initials: 'MC',
    day: 3,
    urls: 2,
    reports: 0,
    outcome: 'full',
    refund: 831,
    headline: 'Full refund, instant',
    avatarBg: '#3cffd0',
    avatarColor: '#000',
  },
  {
    id: 'david',
    name: 'David Ortiz',
    role: 'SEO Lead · Mid-journey',
    initials: 'DO',
    day: 45,
    urls: 5,
    reports: 3,
    outcome: 'prorata',
    refund: 728,
    headline: 'Pro-rata · manual review',
    avatarBg: '#fbbf24',
    avatarColor: '#000',
  },
  {
    id: 'alex',
    name: 'Alex Ibarra',
    role: 'Agency PM · Heavy usage',
    initials: 'AI',
    day: 20,
    urls: 4,
    reports: 6,
    outcome: 'denied',
    refund: 0,
    headline: 'Not eligible',
    avatarBg: '#f87171',
    avatarColor: '#000',
  },
];

// ---------- Outcome model -----------------------------------
function computeOutcome(day, urls, reports) {
  const ANNUAL = 831;
  if (reports > 5) {
    return { kind: 'denied', refund: 0, label: 'NO REFUND', note: 'Heavy usage — service continues to renewal' };
  }
  if (day <= 7 && urls <= 3 && reports <= 1) {
    return { kind: 'full', refund: ANNUAL, label: 'FULL REFUND', note: 'Within 7-day cooling-off + low usage' };
  }
  if (reports <= 5) {
    const daysRemaining = Math.max(0, 365 - day);
    const refund = Math.round(ANNUAL * (daysRemaining / 365));
    return { kind: 'prorata', refund, label: 'PRO-RATA', note: `$831 × (${daysRemaining}/365) — ops review 24-48h` };
  }
  return { kind: 'denied', refund: 0, label: 'NO REFUND', note: 'Heavy usage' };
}

const OUTCOME_TONE = {
  full:    { color: '#3cffd0', bg: 'rgba(60,255,208,0.1)',  border: 'rgba(60,255,208,0.3)',  tag: 'Instant',           icon: 'check' },
  prorata: { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)',  border: 'rgba(251,191,36,0.3)',  tag: 'Manual review 24-48h', icon: 'clock' },
  denied:  { color: '#f87171', bg: 'rgba(248,113,113,0.1)', border: 'rgba(248,113,113,0.3)', tag: 'Denied',            icon: 'x' },
};

// =============================================================
function AnnualRefundPolicy() {
  return (
    <div style={{ maxWidth: 920, padding: '40px 24px 56px', display: 'flex', flexDirection: 'column', gap: 28 }}>
      <RPHeader />
      <DecisionTree />
      <TimelineBand />
      <InteractiveChecker />
      <ExampleCards />
      <FAQList />
      <FooterCTA />
    </div>
  );
}

// ---------- Header ------------------------------------------
function RPHeader() {
  return (
    <header>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <div style={{ fontFamily: CF.mono, fontSize: 10, fontWeight: 700, letterSpacing: '1.8px', textTransform: 'uppercase', color: CF.mint }}>/ BILLING / REFUND POLICY</div>
        <div style={{ flex: 1, height: 1, background: 'rgba(60,255,208,0.15)' }}/>
        <CFStatusPill tone="mint">Annual only</CFStatusPill>
      </div>
      <h1 style={{ fontFamily: "'Archivo Black','Space Grotesk',sans-serif", fontSize: 56, fontWeight: 900, margin: 0, letterSpacing: '-1.5px', lineHeight: 0.96 }}>
        Annual<br/>Refund Policy.
      </h1>
      <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.65)', margin: '14px 0 0', maxWidth: 560, lineHeight: 1.5 }}>
        Three scenarios — the refund you get depends on how long you've had the plan and how much you've used it.
      </p>
    </header>
  );
}

// ---------- Decision Tree ------------------------------------
function DecisionTree() {
  return (
    <CFCard style={{ padding: 32 }}>
      <SectionHead kicker="DECISION TREE" title="Find your scenario" />
      <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
        <TreeNode tone="neutral" title="You purchased Annual $831" sub="365-day billing cycle, paid up-front" icon="creditCard"/>
        <Connector/>
        <TreeNode tone="neutral" title="Within 7 days of purchase?" sub="Cooling-off window · time-of-refund-request matters" icon="clock"/>
        <BranchSplit/>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, width: '100%' }}>
          <TreeBranch
            branchLabel="YES + ≤3 URLS + ≤1 REPORT"
            outcome="full"
            title="FULL REFUND"
            amount="$831"
            sub="Refunded via Stripe, 5–10 business days to card"
            tag="Instant"
          />
          <TreeBranch
            branchLabel=">7 DAYS · ≤5 REPORTS"
            outcome="prorata"
            title="PRO-RATA"
            amount="$831 × d/365"
            sub="Manual ops review · 24–48h response"
            tag="Calculated"
          />
          <TreeBranch
            branchLabel=">5 AI REPORTS USED"
            outcome="denied"
            title="NO REFUND"
            amount="$0"
            sub="Service continues to renewal anniversary"
            tag="Denied"
          />
        </div>
      </div>
    </CFCard>
  );
}

function TreeNode({ tone = 'neutral', title, sub, icon }) {
  const bg = tone === 'neutral' ? 'rgba(255,255,255,0.04)' : 'transparent';
  const border = tone === 'neutral' ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(60,255,208,0.3)';
  return (
    <div style={{ background: bg, border, borderRadius: 16, padding: '14px 20px', display: 'inline-flex', alignItems: 'center', gap: 12, minWidth: 320 }}>
      <div style={{ width: 32, height: 32, borderRadius: 10, background: 'rgba(60,255,208,0.1)', color: CF.mint, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon name={icon} size={15}/>
      </div>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600 }}>{title}</div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', marginTop: 2, fontFamily: CF.mono, letterSpacing: '0.8px', textTransform: 'uppercase' }}>{sub}</div>
      </div>
    </div>
  );
}

function Connector() {
  return (
    <div style={{ width: 2, height: 28, background: 'linear-gradient(180deg, rgba(60,255,208,0.5), rgba(60,255,208,0.1))', margin: '4px 0' }}/>
  );
}

function BranchSplit() {
  return (
    <div style={{ width: '100%', height: 28, position: 'relative', margin: '4px 0' }}>
      <div style={{ position: 'absolute', left: '16.67%', right: '16.67%', top: 0, height: 2, background: 'rgba(60,255,208,0.4)' }}/>
      {[16.67, 50, 83.33].map(l => (
        <div key={l} style={{ position: 'absolute', left: `calc(${l}% - 1px)`, top: 0, width: 2, height: '100%', background: 'rgba(60,255,208,0.4)' }}/>
      ))}
    </div>
  );
}

function TreeBranch({ branchLabel, outcome, title, amount, sub, tag }) {
  const t = OUTCOME_TONE[outcome];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: 10 }}>
      <div style={{ fontFamily: CF.mono, fontSize: 9, fontWeight: 700, letterSpacing: '1.4px', textTransform: 'uppercase', color: t.color, textAlign: 'center' }}>{branchLabel}</div>
      <div style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: 18, padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: t.color, color: '#000', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={t.icon} size={16} strokeWidth={2.5}/>
          </div>
          <span style={{ fontFamily: CF.mono, fontSize: 9, fontWeight: 700, letterSpacing: '1.4px', textTransform: 'uppercase', color: t.color, background: 'rgba(0,0,0,0.25)', padding: '4px 8px', borderRadius: 999, border: `1px solid ${t.border}` }}>{tag}</span>
        </div>
        <div>
          <div style={{ fontFamily: CF.mono, fontSize: 10, fontWeight: 700, letterSpacing: '1.6px', color: t.color, marginBottom: 4 }}>{title}</div>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 22, fontWeight: 700, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.5px' }}>{amount}</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 8, lineHeight: 1.45 }}>{sub}</div>
        </div>
      </div>
    </div>
  );
}

// ---------- Timeline Band ------------------------------------
function TimelineBand() {
  const [hoverZone, setHoverZone] = useRPState(null);
  const [hoverX, setHoverX] = useRPState(0);

  const zones = [
    { id: 'full',    left: 0,    width: 7/365*100,   color: '#3cffd0', label: 'FULL REFUND ZONE', tip: 'Day 0–7 · ≤3 URLs · ≤1 AI report' },
    { id: 'prorata', left: 7/365*100, width: 358/365*100, color: '#fbbf24', label: 'PRO-RATA ZONE',    tip: 'Day 8–365 · ≤5 AI reports used' },
  ];

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
    setHoverX(pct);
  };

  return (
    <CFCard style={{ padding: 32 }}>
      <SectionHead kicker="365-DAY TIMELINE" title="Refund zones over time" />
      <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 6, maxWidth: 540, lineHeight: 1.5 }}>
        Hover any zone to see the rule. The denied zone overlays — if you pass 5 AI reports at any point, you fall into it no matter the day.
      </div>

      <div style={{ marginTop: 36, position: 'relative' }} onMouseMove={onMove} onMouseLeave={() => setHoverZone(null)}>
        {/* markers row */}
        <div style={{ position: 'relative', height: 40, marginBottom: 4 }}>
          <Marker left={0}    icon="creditCard" label="DAY 0" sub="Purchase"/>
          <Marker left={7/365*100}  icon="shield"     label="DAY 7" sub="Cooling-off ends" dashed/>
          <Marker left={100}  icon="refresh"    label="DAY 365" sub="Renewal" right/>
        </div>

        {/* bar */}
        <div style={{ position: 'relative', height: 56, borderRadius: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden' }}>
          {zones.map(z => (
            <div
              key={z.id}
              onMouseEnter={() => setHoverZone(z)}
              style={{
                position: 'absolute', top: 0, bottom: 0,
                left: `${z.left}%`, width: `${z.width}%`,
                background: z.color, opacity: hoverZone && hoverZone.id !== z.id ? 0.35 : 0.9,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'opacity 180ms ease', cursor: 'pointer',
              }}
            >
              <span style={{ fontFamily: CF.mono, fontSize: 9, fontWeight: 700, letterSpacing: '1.6px', color: '#000', whiteSpace: 'nowrap', padding: '0 8px' }}>{z.label}</span>
            </div>
          ))}
          {/* Day-7 dashed line */}
          <div style={{ position: 'absolute', left: `${7/365*100}%`, top: 0, bottom: 0, width: 0, borderLeft: '2px dashed rgba(0,0,0,0.5)' }}/>
          {/* hover marker */}
          {hoverZone && (
            <div style={{ position: 'absolute', left: `${hoverX}%`, top: -6, bottom: -6, width: 2, background: '#fff', pointerEvents: 'none' }}/>
          )}
        </div>

        {/* Denied overlay row */}
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.25)', borderRadius: 12, padding: '10px 14px' }}>
            <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#f87171', color: '#000', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="x" size={12} strokeWidth={3}/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: CF.mono, fontSize: 9, fontWeight: 700, letterSpacing: '1.6px', color: '#f87171' }}>DENIED ZONE · OVERLAYS ANY TIME</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 2 }}>Once you generate &gt;5 AI reports, you drop into the denied zone regardless of the day.</div>
            </div>
          </div>
        </div>

        {/* Tooltip */}
        {hoverZone && (
          <div style={{
            position: 'absolute',
            left: `calc(${hoverX}% - 140px)`,
            top: 46,
            width: 280, pointerEvents: 'none',
            background: '#0f0f0f', border: `1px solid ${hoverZone.color}40`, borderRadius: 10,
            padding: '10px 14px', zIndex: 10,
          }}>
            <div style={{ fontFamily: CF.mono, fontSize: 9, fontWeight: 700, letterSpacing: '1.6px', color: hoverZone.color }}>{hoverZone.label}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 4, lineHeight: 1.4 }}>{hoverZone.tip}</div>
          </div>
        )}
      </div>
    </CFCard>
  );
}

function Marker({ left, icon, label, sub, dashed, right }) {
  const align = right ? 'flex-end' : 'flex-start';
  const transform = left === 0 ? 'translateX(0)' : left === 100 ? 'translateX(-100%)' : 'translateX(-50%)';
  return (
    <div style={{ position: 'absolute', left: `${left}%`, top: 0, bottom: 0, transform, display: 'flex', flexDirection: 'column', alignItems: right ? 'flex-end' : left === 0 ? 'flex-start' : 'center', gap: 2 }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(60,255,208,0.1)', border: '1px solid rgba(60,255,208,0.3)', color: CF.mint, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} size={11}/>
        </div>
        <span style={{ fontFamily: CF.mono, fontSize: 9, fontWeight: 700, letterSpacing: '1.4px', color: dashed ? '#fbbf24' : CF.mint }}>{label}</span>
      </div>
      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', fontFamily: CF.mono, letterSpacing: '1px', textTransform: 'uppercase', textAlign: right ? 'right' : 'left' }}>{sub}</div>
    </div>
  );
}

// ---------- Interactive Checker -----------------------------
function InteractiveChecker() {
  const [day, setDay] = useRPState(14);
  const [urls, setUrls] = useRPState(3);
  const [reports, setReports] = useRPState(2);

  const outcome = useRPMemo(() => computeOutcome(day, urls, reports), [day, urls, reports]);
  const tone = OUTCOME_TONE[outcome.kind];

  return (
    <CFCard style={{ padding: 32, background: 'linear-gradient(180deg, rgba(60,255,208,0.04), rgba(60,255,208,0.01))', border: '1px solid rgba(60,255,208,0.18)' }}>
      <SectionHead kicker="CHECK YOUR CASE" title="Estimate your refund" />
      <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 6 }}>Adjust the inputs. We'll tell you which scenario applies.</div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 28, marginTop: 26 }}>
        {/* inputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <SliderRow label="DAYS SINCE PURCHASE" min={1} max={365} value={day} onChange={setDay} suffix="d" />
          <SliderRow label="URLS CLAIMED" min={0} max={20} value={urls} onChange={setUrls} suffix="" />
          <SliderRow label="AI REPORTS GENERATED" min={0} max={20} value={reports} onChange={setReports} suffix="" />
        </div>

        {/* outcome */}
        <div style={{
          background: tone.bg, border: `1px solid ${tone.border}`, borderRadius: 18, padding: 22,
          display: 'flex', flexDirection: 'column', gap: 12,
          transition: 'all 250ms ease',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: tone.color, color: '#000', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={tone.icon} size={19} strokeWidth={2.5}/>
            </div>
            <div>
              <div style={{ fontFamily: CF.mono, fontSize: 9, fontWeight: 700, letterSpacing: '1.6px', color: tone.color }}>{outcome.label}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{tone.tag}</div>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: CF.mono, fontSize: 9, fontWeight: 700, letterSpacing: '1.6px', color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>ESTIMATED REFUND</div>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 42, fontWeight: 700, color: tone.color, letterSpacing: '-1.2px', fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>
              ${outcome.refund}
            </div>
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', lineHeight: 1.5, paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.08)' }}>{outcome.note}</div>
        </div>
      </div>
    </CFCard>
  );
}

function SliderRow({ label, min, max, value, onChange, suffix }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
        <span style={{ fontFamily: CF.mono, fontSize: 10, fontWeight: 700, letterSpacing: '1.6px', color: CF.textMeta }}>{label}</span>
        <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 18, fontWeight: 700, color: CF.white, fontVariantNumeric: 'tabular-nums' }}>{value}{suffix}</span>
      </div>
      <input
        type="range" min={min} max={max} value={value}
        onChange={e => onChange(parseInt(e.target.value))}
        style={{
          width: '100%', accentColor: CF.mint, height: 4, cursor: 'pointer',
        }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: CF.mono, fontSize: 9, letterSpacing: '1.4px', color: 'rgba(255,255,255,0.35)', marginTop: 4 }}>
        <span>{min}</span><span>{max}</span>
      </div>
    </div>
  );
}

// ---------- Example cards ------------------------------------
function ExampleCards() {
  return (
    <div>
      <SectionHead kicker="EXAMPLES" title="How it plays out" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginTop: 18 }}>
        {REFUND_EXAMPLES.map(u => <ExampleCard key={u.id} user={u}/>)}
      </div>
    </div>
  );
}

function ExampleCard({ user }) {
  const tone = OUTCOME_TONE[user.outcome];
  return (
    <div style={{
      background: CF.cardBg, border: `1px solid ${tone.border}`, borderRadius: 20, padding: 22,
      display: 'flex', flexDirection: 'column', gap: 14, position: 'relative', overflow: 'hidden',
    }}>
      {/* accent bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: tone.color }}/>

      {/* header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: user.avatarBg, color: user.avatarColor, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, letterSpacing: '-0.3px' }}>
          {user.initials}
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{user.name}</div>
          <div style={{ fontFamily: CF.mono, fontSize: 9, letterSpacing: '1.4px', color: CF.textMeta, textTransform: 'uppercase', marginTop: 2 }}>{user.role}</div>
        </div>
      </div>

      {/* timeline mini */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: CF.mono, fontSize: 9, letterSpacing: '1.4px', color: CF.textMeta, marginBottom: 6 }}>
          <span>DAY {user.day}</span><span>OF 365</span>
        </div>
        <div style={{ position: 'relative', height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(user.day/365)*100}%`, background: tone.color }}/>
          <div style={{ position: 'absolute', left: `${(7/365)*100}%`, top: -2, bottom: -2, width: 2, background: 'rgba(255,255,255,0.5)' }}/>
        </div>
      </div>

      {/* usage meters */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <Meter label="URLS" value={user.urls} max={5} highlight={user.urls > 3} />
        <Meter label="AI RPTS" value={user.reports} max={8} highlight={user.reports > 5} danger={user.reports > 5} warn={user.reports > 1}/>
      </div>

      {/* outcome */}
      <div style={{ marginTop: 4, padding: '12px 14px', background: tone.bg, border: `1px solid ${tone.border}`, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 26, height: 26, borderRadius: '50%', background: tone.color, color: '#000', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon name={tone.icon} size={14} strokeWidth={2.75}/>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: CF.mono, fontSize: 9, fontWeight: 700, letterSpacing: '1.4px', color: tone.color }}>{user.headline}</div>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 18, fontWeight: 700, color: CF.white, letterSpacing: '-0.4px', fontVariantNumeric: 'tabular-nums', marginTop: 2 }}>
            ${user.refund}
          </div>
        </div>
      </div>
    </div>
  );
}

function Meter({ label, value, max, danger, warn }) {
  const pct = Math.min(100, (value/max)*100);
  const color = danger ? '#f87171' : warn ? '#fbbf24' : '#3cffd0';
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: CF.mono, fontSize: 9, letterSpacing: '1.4px', color: CF.textMeta, marginBottom: 5 }}>
        <span>{label}</span><span style={{ color: CF.white, fontWeight: 700 }}>{value}</span>
      </div>
      <div style={{ display: 'flex', gap: 3 }}>
        {Array.from({length: max}).map((_, i) => (
          <div key={i} style={{ flex: 1, height: 6, borderRadius: 2, background: i < value ? color : 'rgba(255,255,255,0.08)' }}/>
        ))}
      </div>
    </div>
  );
}

// ---------- FAQ ---------------------------------------------
const FAQS = [
  { q: 'How is pro-rata calculated?',     a: '$831 × (days_remaining ÷ 365). For example, if you cancel on day 45, you get $831 × (320 ÷ 365) = $728. Rounded to the nearest dollar.' },
  { q: 'Why are monthly plans not refundable?', a: 'The monthly plan is priced per cycle with no commitment — each $99 payment is fully consumed at the start of the month. See the monthly policy for details.' },
  { q: 'After a refund, do I lose my data?', a: 'No. Base lifetime grants (3 URLs + 3 AI reports) remain on your account. Any lifetime add-ons you purchased separately are also preserved.' },
  { q: 'How long until the money hits my card?', a: '5–10 business days via Stripe, back to the original payment method. Full refunds are initiated immediately; pro-rata refunds after ops review (24–48h).' },
  { q: 'What happens if I\'m denied?', a: 'Your subscription stays active until the renewal anniversary. You keep full access and auto-renewal can still be turned off in settings.' },
];

function FAQList() {
  const [open, setOpen] = useRPState(0);
  return (
    <div>
      <SectionHead kicker="FAQ" title="Common questions" />
      <div style={{ marginTop: 18, border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, background: CF.cardBg, overflow: 'hidden' }}>
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={i} style={{ borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.06)' }}>
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                style={{ width: '100%', background: 'none', border: 'none', padding: '18px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, color: CF.white, textAlign: 'left' }}
              >
                <span style={{ fontSize: 15, fontWeight: 500 }}>{f.q}</span>
                <span style={{ width: 26, height: 26, borderRadius: '50%', background: isOpen ? CF.mint : 'rgba(255,255,255,0.06)', color: isOpen ? '#000' : CF.white, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 150ms ease', transform: isOpen ? 'rotate(45deg)' : 'none' }}>
                  <Icon name="plus" size={14} strokeWidth={2.5}/>
                </span>
              </button>
              {isOpen && (
                <div style={{ padding: '0 22px 20px', fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, maxWidth: 680 }}>
                  {f.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------- Footer CTA --------------------------------------
function FooterCTA() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '24px 26px', background: CF.cardBg, border: '1px solid rgba(60,255,208,0.2)', borderRadius: 20 }}>
      <div>
        <div style={{ fontFamily: CF.mono, fontSize: 10, fontWeight: 700, letterSpacing: '1.6px', color: CF.mint }}>READY TO REQUEST?</div>
        <div style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>We'll walk you through the flow and confirm the amount before anything is charged back.</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <a href="#" style={{ fontFamily: CF.mono, fontSize: 11, fontWeight: 700, letterSpacing: '1.6px', color: CF.textMeta, textTransform: 'uppercase' }}>Contact support →</a>
        <CFPillMint icon={<Icon name="arrowRight" size={14}/>}>Request refund</CFPillMint>
      </div>
    </div>
  );
}

// ---------- Shared section head -----------------------------
function SectionHead({ kicker, title }) {
  return (
    <div>
      <div style={{ fontFamily: CF.mono, fontSize: 10, fontWeight: 700, letterSpacing: '1.8px', textTransform: 'uppercase', color: CF.mint, marginBottom: 8 }}>{kicker}</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, margin: 0, letterSpacing: '-0.3px' }}>{title}</h2>
    </div>
  );
}

Object.assign(window, { AnnualRefundPolicy });
