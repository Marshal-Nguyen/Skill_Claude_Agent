/* global React */

// ============================================================
// Footer — mono uppercase everything
// ============================================================
function Footer() {
  const cols = [
    { title: "SECTIONS", items: ["NEWS", "REVIEWS", "TECH", "SCIENCE", "CULTURE"] },
    { title: "FORMATS", items: ["PODCASTS", "VIDEO", "NEWSLETTERS", "LIVE"] },
    { title: "ABOUT", items: ["MASTHEAD", "ETHICS", "ADVERTISE", "CAREERS"] },
    { title: "FOLLOW", items: ["X / TWITTER", "MASTODON", "RSS", "YOUTUBE"] },
  ];
  return (
    <footer style={footStyles.root}>
      <div style={footStyles.inner}>
        <div style={footStyles.top}>
          <div style={footStyles.logo}>STREAM</div>
          <div style={footStyles.whisper}>An editorial dispatch from the near-future.</div>
        </div>
        <div style={footStyles.grid}>
          {cols.map((c) => (
            <div key={c.title} style={footStyles.col}>
              <div style={footStyles.colTitle}>{c.title}</div>
              <ul style={footStyles.list}>
                {c.items.map((x) => <li key={x} style={footStyles.item}><a href="#" style={footStyles.link}>{x}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div style={footStyles.rule} />
        <div style={footStyles.bottom}>
          <span>© 2026 STREAM PUBLISHING, LLC</span>
          <span>TERMS · PRIVACY · COOKIES</span>
        </div>
      </div>
    </footer>
  );
}

const footStyles = {
  root: { background: "#131313", borderTop: "1px solid #2a2a2a", marginTop: 48 },
  inner: { maxWidth: 1300, margin: "0 auto", padding: "48px" },
  top: { display: "flex", alignItems: "baseline", gap: 24, marginBottom: 40, flexWrap: "wrap" },
  logo: { fontFamily: "'Archivo Black', Impact, sans-serif", fontSize: 56, fontWeight: 900, letterSpacing: "1px", color: "#fff" },
  whisper: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 300, letterSpacing: "1.5px", textTransform: "uppercase", color: "#949494" },
  grid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32, marginBottom: 32 },
  col: {},
  colTitle: { fontFamily: "'Space Mono', monospace", fontSize: 11, fontWeight: 700, letterSpacing: "1.8px", textTransform: "uppercase", color: "#3cffd0", marginBottom: 14 },
  list: { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 },
  item: {},
  link: { fontFamily: "'Space Mono', monospace", fontSize: 11, fontWeight: 500, letterSpacing: "1.1px", textTransform: "uppercase", color: "#fff", textDecoration: "none" },
  rule: { height: 1, background: "#3d00bf", margin: "24px 0" },
  bottom: { display: "flex", justifyContent: "space-between", fontFamily: "'Space Mono', monospace", fontSize: 10, fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase", color: "#949494" },
};

Object.assign(window, { Footer });
