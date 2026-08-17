/* global React */

// ============================================================
// Masthead — whisper + huge Archivo Black wordmark + date rail
// ============================================================
function Masthead() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).toUpperCase();
  return (
    <section style={mastStyles.root}>
      <div style={mastStyles.whisper}>The editorial stream · volume 12</div>
      <h1 style={mastStyles.wordmark}>THE STREAM</h1>
      <div style={mastStyles.rail}>
        <span style={mastStyles.railItem}>{today}</span>
        <span style={mastStyles.railDot}>·</span>
        <span style={mastStyles.railItem}>48 STORIES TODAY</span>
        <span style={mastStyles.railDot}>·</span>
        <span style={mastStyles.railItem}>LIVE: FCC HEARING</span>
      </div>
    </section>
  );
}

const mastStyles = {
  root: { maxWidth: 1300, margin: "0 auto", padding: "64px 48px 40px" },
  whisper: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 19, fontWeight: 300, letterSpacing: "1.9px", textTransform: "uppercase", color: "#949494", marginBottom: 24 },
  wordmark: { fontFamily: "'Archivo Black', Impact, sans-serif", fontSize: "clamp(64px, 11vw, 148px)", fontWeight: 900, lineHeight: 0.88, letterSpacing: "1.07px", color: "#fff", margin: 0 },
  rail: { display: "flex", gap: 14, marginTop: 24, alignItems: "center", flexWrap: "wrap", paddingTop: 20, borderTop: "1px solid #3d00bf" },
  railItem: { fontFamily: "'Space Mono', monospace", fontSize: 11, fontWeight: 500, letterSpacing: "1.1px", textTransform: "uppercase", color: "#fff" },
  railDot: { color: "#3d00bf" },
};

Object.assign(window, { Masthead });
