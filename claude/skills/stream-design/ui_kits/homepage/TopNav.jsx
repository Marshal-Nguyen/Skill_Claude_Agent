/* global React */
const { useState } = React;

// ============================================================
// Top Nav — wordmark + mono uppercase links + mint CTA
// ============================================================
function TopNav({ active = "NEWS", onNav }) {
  const links = ["NEWS", "REVIEWS", "TECH", "SCIENCE", "PODCASTS", "VIDEO"];
  return (
    <header style={navStyles.root}>
      <div style={navStyles.inner}>
        <a href="#" style={navStyles.logo} onClick={(e) => { e.preventDefault(); onNav?.("NEWS"); }}>
          STREAM
        </a>
        <nav style={navStyles.links}>
          {links.map((l) => (
            <a
              key={l}
              href="#"
              onClick={(e) => { e.preventDefault(); onNav?.(l); }}
              style={{
                ...navStyles.link,
                ...(active === l ? navStyles.linkActive : {}),
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#3860be")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
            >
              {l}
            </a>
          ))}
        </nav>
        <button style={navStyles.search} aria-label="Search">
          <i data-lucide="search"></i>
        </button>
        <button style={navStyles.cta}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,.2)"; e.currentTarget.style.boxShadow = "0 0 0 1px #c2c2c2"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "#3cffd0"; e.currentTarget.style.boxShadow = "none"; }}>
          SUBSCRIBE
        </button>
      </div>
    </header>
  );
}

const navStyles = {
  root: { borderBottom: "1px solid #2a2a2a", background: "#131313", position: "sticky", top: 0, zIndex: 10 },
  inner: { maxWidth: 1300, margin: "0 auto", padding: "16px 48px", display: "flex", alignItems: "center", gap: 28 },
  logo: { fontFamily: "'Archivo Black', Impact, sans-serif", fontSize: 32, fontWeight: 900, letterSpacing: "1px", color: "#fff", textDecoration: "none", marginRight: 16 },
  links: { display: "flex", gap: 22, marginRight: "auto" },
  link: { fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: "#fff", textDecoration: "none", cursor: "pointer", padding: "4px 2px", transition: "color 150ms" },
  linkActive: { boxShadow: "inset 0 -1px 0 0 #3cffd0" },
  search: { background: "transparent", border: "none", color: "#fff", cursor: "pointer", padding: 6, display: "flex", alignItems: "center" },
  cta: { background: "#3cffd0", color: "#000", border: "none", borderRadius: 24, padding: "10px 22px", fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", cursor: "pointer", transition: "all 180ms" },
};

Object.assign(window, { TopNav });
