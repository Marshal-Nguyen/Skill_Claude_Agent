/* global React */
const { useState: useStateFT } = React;

// ============================================================
// Feature Tile — large saturated color block, asymmetric
// ============================================================
function FeatureTile({ kicker, headline, deck, byline, timestamp, fill = "#3cffd0", textColor = "#000", imageBg }) {
  const [hover, setHover] = useStateFT(false);
  return (
    <article
      style={{ ...featStyles.root, background: fill, color: textColor }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div style={featStyles.col1}>
        <div style={{ ...featStyles.kicker, color: textColor }}>{kicker}</div>
        <h2 style={{ ...featStyles.headline, color: hover ? "#3860be" : textColor }}>
          {headline}
        </h2>
        {deck && <p style={{ ...featStyles.deck, color: textColor, opacity: 0.8 }}>{deck}</p>}
        <div style={{ ...featStyles.byline, color: textColor, opacity: 0.7 }}>
          {byline} · {timestamp}
        </div>
      </div>
      <div style={{ ...featStyles.image, background: imageBg || "#000" }}>
        <div style={featStyles.imageInner}></div>
      </div>
    </article>
  );
}

const featStyles = {
  root: { borderRadius: 24, padding: 40, display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 32, alignItems: "end", cursor: "pointer", transition: "all 180ms" },
  col1: { display: "flex", flexDirection: "column", gap: 16 },
  kicker: { fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, letterSpacing: "1.8px", textTransform: "uppercase" },
  headline: { fontFamily: "'Archivo Black', Impact, sans-serif", fontSize: "clamp(36px, 5vw, 68px)", fontWeight: 900, lineHeight: 0.92, letterSpacing: "0.5px", margin: 0, transition: "color 150ms" },
  deck: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 17, fontWeight: 400, lineHeight: 1.5, margin: 0, maxWidth: 540 },
  byline: { fontFamily: "'Space Mono', monospace", fontSize: 11, fontWeight: 500, letterSpacing: "1.1px", textTransform: "uppercase", marginTop: 12 },
  image: { aspectRatio: "4 / 3", borderRadius: 4, minHeight: 240, position: "relative", overflow: "hidden", border: "1px solid rgba(0,0,0,0.2)" },
  imageInner: { position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 30% 40%, rgba(255,255,255,0.12), transparent 60%), radial-gradient(circle at 70% 80%, rgba(0,0,0,0.3), transparent 50%)" },
};

Object.assign(window, { FeatureTile });
