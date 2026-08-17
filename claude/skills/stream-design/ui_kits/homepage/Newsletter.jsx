/* global React */

// ============================================================
// Newsletter — outlined UV pill CTA with form
// ============================================================
function Newsletter() {
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);
  return (
    <section style={nlStyles.section}>
      <div style={nlStyles.card}>
        <div style={nlStyles.left}>
          <div style={nlStyles.kicker}>NEWSLETTER</div>
          <h2 style={nlStyles.headline}>JOIN THE STREAM.</h2>
          <p style={nlStyles.deck}>A daily telegram from the newsroom. Hand-set, shipped at 6am.</p>
        </div>
        <form style={nlStyles.form} onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="YOUR EMAIL"
            style={nlStyles.input}
            disabled={subscribed}
          />
          <button style={nlStyles.btn} type="submit" disabled={subscribed}>
            {subscribed ? "SUBSCRIBED ✓" : "JOIN"}
          </button>
        </form>
      </div>
    </section>
  );
}

const nlStyles = {
  section: { maxWidth: 1300, margin: "0 auto", padding: "48px 48px" },
  card: { background: "#131313", border: "1px solid #5200ff", borderRadius: 24, padding: 40, display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 32, alignItems: "center" },
  left: {},
  kicker: { fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, letterSpacing: "1.8px", textTransform: "uppercase", color: "#5200ff", marginBottom: 16 },
  headline: { fontFamily: "'Archivo Black', Impact, sans-serif", fontSize: 64, fontWeight: 900, lineHeight: 0.92, letterSpacing: "1px", color: "#fff", margin: 0 },
  deck: { fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 500, lineHeight: 1.5, color: "#949494", margin: "16px 0 0" },
  form: { display: "flex", gap: 10, alignItems: "stretch" },
  input: { flex: 1, background: "#131313", border: "1px solid #fff", borderRadius: 2, color: "#fff", padding: "14px 18px", fontFamily: "'Space Mono', monospace", fontSize: 13, letterSpacing: "1.1px", textTransform: "uppercase", outline: "none" },
  btn: { background: "transparent", color: "#3cffd0", border: "1px solid #3cffd0", borderRadius: 40, padding: "14px 28px", fontFamily: "'Space Mono', monospace", fontSize: 12, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", cursor: "pointer", transition: "all 180ms" },
};

Object.assign(window, { Newsletter });
