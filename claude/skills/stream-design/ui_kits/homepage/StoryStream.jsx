/* global React */
const { useState: useSS } = React;

// ============================================================
// StoryStream — vertical rail + timestamped pill-cornered cards
// ============================================================
function StoryStream({ items }) {
  return (
    <section style={ssStyles.section}>
      <header style={ssStyles.header}>
        <div style={ssStyles.sectionKicker}>STORYSTREAM</div>
        <h3 style={ssStyles.sectionTitle}>The latest, rolling.</h3>
      </header>
      <div style={ssStyles.stream}>
        <div style={ssStyles.rail} />
        {items.map((it, i) => (
          <StoryItem key={i} {...it} />
        ))}
      </div>
    </section>
  );
}

function StoryItem({ timestamp, kicker, headline, deck, accent, textColor }) {
  const [hover, setHover] = useSS(false);
  const hasFill = !!accent;
  const bg = hasFill ? accent : "#131313";
  const color = hasFill ? (textColor || "#000") : "#fff";
  const border = hasFill ? "none" : "1px solid #fff";
  return (
    <div style={ssStyles.item}>
      <div style={ssStyles.timestamp}>{timestamp}</div>
      <div
        style={{ ...ssStyles.card, background: bg, color, border }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div style={{ ...ssStyles.kicker, color: hasFill ? color : "#3cffd0" }}>{kicker}</div>
        <h4 style={{ ...ssStyles.headline, color: hover ? "#3860be" : color }}>{headline}</h4>
        {deck && <p style={{ ...ssStyles.deck, color, opacity: 0.75 }}>{deck}</p>}
      </div>
    </div>
  );
}

const ssStyles = {
  section: { maxWidth: 1300, margin: "0 auto", padding: "48px 48px 32px" },
  header: { marginBottom: 24, paddingBottom: 16, borderBottom: "1px solid #2a2a2a" },
  sectionKicker: { fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, letterSpacing: "1.8px", textTransform: "uppercase", color: "#3cffd0", marginBottom: 8 },
  sectionTitle: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 34, fontWeight: 700, lineHeight: 1, color: "#fff", margin: 0 },
  stream: { position: "relative", paddingLeft: 120 },
  rail: { position: "absolute", left: 92, top: 12, bottom: 12, width: 1, background: "#3d00bf" },
  item: { display: "grid", gridTemplateColumns: "92px 1fr", gap: 20, marginBottom: 14, position: "relative" },
  timestamp: { fontFamily: "'Space Mono', monospace", fontSize: 11, fontWeight: 600, letterSpacing: "1.1px", textTransform: "uppercase", color: "#fff", paddingTop: 18, marginLeft: -120 },
  card: { borderRadius: 20, padding: "18px 24px", cursor: "pointer", transition: "all 180ms" },
  kicker: { fontFamily: "'Space Mono', monospace", fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 8 },
  headline: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, lineHeight: 1.05, margin: 0, transition: "color 150ms" },
  deck: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 400, lineHeight: 1.5, margin: "8px 0 0", maxWidth: 620 },
};

Object.assign(window, { StoryStream });
