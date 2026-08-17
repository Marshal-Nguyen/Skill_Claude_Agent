/* global React */

// ============================================================
// TileGrid — saturated color-block feature tiles, freeform spans
// ============================================================
function TileGrid({ tiles }) {
  return (
    <section style={tgStyles.section}>
      <div style={tgStyles.grid}>
        {tiles.map((t, i) => <ColorTile key={i} {...t} />)}
      </div>
    </section>
  );
}

function ColorTile({ kicker, headline, byline, fill, textColor, span = 1, tall = false }) {
  const [hover, setHover] = React.useState(false);
  return (
    <article
      style={{
        ...tgStyles.tile,
        background: fill,
        color: textColor,
        gridColumn: `span ${span}`,
        minHeight: tall ? 320 : 220,
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div style={{ ...tgStyles.kicker, color: textColor }}>{kicker}</div>
      <h3 style={{ ...tgStyles.headline, color: hover ? "#3860be" : textColor }}>{headline}</h3>
      <div style={{ ...tgStyles.byline, color: textColor, opacity: 0.75 }}>{byline}</div>
    </article>
  );
}

const tgStyles = {
  section: { maxWidth: 1300, margin: "0 auto", padding: "32px 48px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 },
  tile: { borderRadius: 24, padding: 28, display: "flex", flexDirection: "column", justifyContent: "space-between", cursor: "pointer", transition: "all 180ms" },
  kicker: { fontFamily: "'Space Mono', monospace", fontSize: 11, fontWeight: 700, letterSpacing: "1.8px", textTransform: "uppercase" },
  headline: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 26, fontWeight: 700, lineHeight: 1.05, letterSpacing: "0.2px", margin: "16px 0", transition: "color 150ms" },
  byline: { fontFamily: "'Space Mono', monospace", fontSize: 10, fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase", marginTop: 8 },
};

Object.assign(window, { TileGrid });
