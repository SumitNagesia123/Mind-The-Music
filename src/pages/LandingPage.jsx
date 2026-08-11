import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";

export default function LandingPage() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const handleStartListening = () => {
    if (user) {
      navigate("/app");
    } else {
      navigate("/auth");
    }
  };

  return (
    <div style={{ background: "#131314", color: "#e5e2e3", fontFamily: "'Inter', sans-serif", minHeight: "100vh", position: "relative", overflowX: "hidden" }}>
      {/* Google Fonts Preload */}
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Montserrat:wght@700;800;900&family=JetBrains+Mono:wght@700&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0" rel="stylesheet" />

      {/* Header Navbar */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: "rgba(19, 19, 20, 0.4)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
        }}
      >
        <div style={{ height: 80, width: "100%", padding: "0 48px", display: "flex", alignItems: "center", justifyContent: "space-between", maxWidth: 1400, margin: "0 auto" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={handleStartListening}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #bc13fe, #00f4fe)", display: "grid", placeItems: "center", fontSize: 18, color: "#fff", boxShadow: "0 0 16px rgba(188,19,254,0.5)" }}>
              🎧
            </div>
            <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 24, fontWeight: 800, color: "#e5e2e3", letterSpacing: "-0.02em" }}>
              Mind The Music
            </span>
          </div>

          {/* Navigation Links */}
          <nav style={{ display: "flex", alignItems: "center", gap: 32 }} className="hidden-mobile">
            <a href="#hero" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: "0.1em", fontWeight: 700, color: "#00dce5", textDecoration: "none" }}>HOME</a>
            <a href="#explore" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: "0.1em", fontWeight: 700, color: "#d4c0d7", textDecoration: "none" }}>EXPLORE</a>
            <a href="#features" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: "0.1em", fontWeight: 700, color: "#d4c0d7", textDecoration: "none" }}>LIBRARY</a>
            <a href="#premium" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: "0.1em", fontWeight: 700, color: "#d4c0d7", textDecoration: "none" }}>PREMIUM</a>
          </nav>

          {/* CTAs */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <button
              onClick={handleStartListening}
              style={{
                background: "linear-gradient(90deg, #bc13fe, #00f4fe)",
                color: "#ffffff",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.1em",
                padding: "10px 24px",
                borderRadius: 999,
                border: "none",
                cursor: "pointer",
                boxShadow: "0 0 20px rgba(188, 19, 254, 0.4)",
                transition: "all 0.3s ease",
              }}
            >
              GET STARTED
            </button>
            <div
              onClick={handleStartListening}
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: "#ebb2ff",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
                color: "#520072",
                fontWeight: "bold",
              }}
              title="Sign In / Register"
            >
              👤
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ width: "100%", paddingTop: 80, background: "#131314" }}>
        {/* Hero Section */}
        <section
          id="hero"
          style={{
            position: "relative",
            height: "95vh",
            minHeight: 800,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            background: "#131314",
          }}
        >
          {/* Immersive Background Image */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1600&auto=format&fit=crop&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.4,
              filter: "contrast(1.2)",
            }}
          />

          {/* Gradient Overlay for Depth */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(19,19,20,0.3), rgba(19,19,20,0.8), #131314)" }} />
          <div style={{ position: "absolute", bottom: "-50%", left: "-25%", width: "100%", height: "100%", background: "rgba(188,19,254,0.15)", filter: "blur(150px)", borderRadius: "50%" }} />

          {/* Hero Content */}
          <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "0 48px", maxWidth: 1100, margin: "0 auto" }}>
            {/* Pulsing Equalizer Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 20px",
                borderRadius: 999,
                background: "rgba(255, 255, 255, 0.04)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                marginBottom: 28,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <div style={{ width: 4, height: 12, background: "#00dce5", borderRadius: 2 }} />
                <div style={{ width: 4, height: 20, background: "#ebb2ff", borderRadius: 2 }} />
                <div style={{ width: 4, height: 10, background: "#00dce5", borderRadius: 2 }} />
                <div style={{ width: 4, height: 16, background: "#ebb2ff", borderRadius: 2 }} />
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#00dce5", letterSpacing: "0.15em", fontWeight: 700 }}>
                THE NEXT EVOLUTION OF SOUND
              </span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "4.5rem",
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: "-0.04em",
                color: "#e5e2e3",
                marginBottom: 24,
              }}
            >
              Connect with the <br />
              <span style={{ background: "linear-gradient(90deg, #ebb2ff, #00dce5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Rhythm of Your Mind.
              </span>
            </h1>

            {/* Subtitle */}
            <p style={{ fontSize: 19, color: "#d4c0d7", maxWidth: 680, lineHeight: 1.6, marginBottom: 40 }}>
              Experience AI-driven music discovery that learns your cognitive flow. Immerse yourself in high-fidelity audio, synced karaoke lyrics, 5-band audio EQ, and HD video playback.
            </p>

            {/* Action Buttons */}
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <button
                onClick={handleStartListening}
                style={{
                  background: "linear-gradient(90deg, #bc13fe, #00f4fe)",
                  color: "#000000",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  padding: "18px 40px",
                  borderRadius: 999,
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 0 30px rgba(188, 19, 254, 0.5)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  transition: "transform 0.3s ease",
                }}
              >
                ▶ START LISTENING
              </button>

              <button
                onClick={() => {
                  document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" });
                }}
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  color: "#e5e2e3",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  padding: "18px 36px",
                  borderRadius: 999,
                  cursor: "pointer",
                }}
              >
                EXPLORE FEATURES
              </button>
            </div>
          </div>
        </section>

        {/* Feature Grid Section */}
        <section id="features" style={{ padding: "120px 48px", maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 32 }}>
            {/* Feature 1 */}
            <div style={{ background: "rgba(255, 255, 255, 0.02)", backdropFilter: "blur(20px)", borderRadius: 32, padding: 36, border: "1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg, #201f20, #131314)", display: "grid", placeItems: "center", fontSize: 28, color: "#ebb2ff", marginBottom: 20 }}>
                🧠
              </div>
              <h3 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 24, fontWeight: 700, color: "#e5e2e3", marginBottom: 12 }}>Smart Playlists</h3>
              <p style={{ color: "#d4c0d7", lineHeight: 1.6, fontSize: 16 }}>
                Our cognitive AI engine analyzes your listening habits in real-time, generating fluid, infinite mixes that perfectly match your energy levels and focus states.
              </p>
            </div>

            {/* Feature 2 */}
            <div style={{ background: "rgba(255, 255, 255, 0.02)", backdropFilter: "blur(20px)", borderRadius: 32, padding: 36, border: "1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg, #201f20, #131314)", display: "grid", placeItems: "center", fontSize: 28, color: "#00dce5", marginBottom: 20 }}>
                🎛️
              </div>
              <h3 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 24, fontWeight: 700, color: "#e5e2e3", marginBottom: 12 }}>Hi-Fi Audio & 5-Band EQ</h3>
              <p style={{ color: "#d4c0d7", lineHeight: 1.6, fontSize: 16 }}>
                Experience sound as the artist intended. Lossless streaming with a parametric 5-band equalizer, 6 audio presets, and real-time spectrum analyzer.
              </p>
            </div>

            {/* Feature 3 */}
            <div style={{ background: "rgba(255, 255, 255, 0.02)", backdropFilter: "blur(20px)", borderRadius: 32, padding: 36, border: "1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg, #201f20, #131314)", display: "grid", placeItems: "center", fontSize: 28, color: "#ffb1c3", marginBottom: 20 }}>
                📺
              </div>
              <h3 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 24, fontWeight: 700, color: "#e5e2e3", marginBottom: 12 }}>Pop-out HD Music Videos</h3>
              <p style={{ color: "#d4c0d7", lineHeight: 1.6, fontSize: 16 }}>
                Watch official YouTube music videos in a 100% synced Picture-in-Picture floating pop-out window while browsing your library.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Content: Trending This Week */}
        <section id="explore" style={{ padding: "80px 48px 120px", maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32 }}>
            <div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#00dce5", letterSpacing: "0.1em", fontWeight: 700 }}>CURATED DISCOVERY</span>
              <h2 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 36, fontWeight: 800, color: "#e5e2e3", marginTop: 6 }}>Trending This Week</h2>
            </div>
            <button onClick={handleStartListening} style={{ background: "none", border: "none", color: "#d4c0d7", fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: "0.1em", fontWeight: 700, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6 }}>
              VIEW FULL CHARTS ➔
            </button>
          </div>

          {/* Bento Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {/* Large Featured Card */}
            <div
              onClick={handleStartListening}
              style={{
                gridColumn: "span 2",
                position: "relative",
                height: 380,
                borderRadius: 24,
                overflow: "hidden",
                cursor: "pointer",
                background: "linear-gradient(to top, #131314, transparent), url('https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&auto=format&fit=crop&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                padding: 32,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
              }}
            >
              <div style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                <span style={{ background: "#bc13fe", color: "#fff", fontSize: 10, fontWeight: 800, padding: "3px 10px", borderRadius: 999, fontFamily: "'JetBrains Mono', monospace" }}>#1 GLOBAL</span>
                <span style={{ color: "#d4c0d7", fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>ELECTRONIC</span>
              </div>
              <h3 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 32, fontWeight: 800, color: "#fff", marginBottom: 4 }}>Midnight Synthesis</h3>
              <p style={{ color: "#d4c0d7", fontSize: 15 }}>By The Neon Prophets</p>
            </div>

            {/* Small Card 1 */}
            <div
              onClick={handleStartListening}
              style={{
                position: "relative",
                height: 380,
                borderRadius: 24,
                overflow: "hidden",
                cursor: "pointer",
                background: "linear-gradient(to top, rgba(35,34,36,0.95), transparent), url('https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&auto=format&fit=crop&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                padding: 24,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
              }}
            >
              <h4 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Concrete Echoes</h4>
              <p style={{ color: "#d4c0d7", fontSize: 14 }}>Marcus Vance</p>
            </div>

            {/* Small Card 2 */}
            <div
              onClick={handleStartListening}
              style={{
                position: "relative",
                height: 380,
                borderRadius: 24,
                overflow: "hidden",
                cursor: "pointer",
                background: "linear-gradient(to top, rgba(35,34,36,0.95), transparent), url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                padding: 24,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
              }}
            >
              <h4 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Magnetic Pull</h4>
              <p style={{ color: "#d4c0d7", fontSize: 14 }}>Sonic Architects</p>
            </div>
          </div>
        </section>

        {/* Engagement Section: Why Mind The Music? */}
        <section style={{ background: "#0e0e0f", padding: "120px 48px" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div>
              <h2 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "3.2rem", fontWeight: 900, color: "#e5e2e3", lineHeight: 1.1, marginBottom: 24 }}>
                Rewire your <br />
                <span style={{ fontStyle: "italic", color: "#d4c0d7", fontWeight: 400 }}>listening experience.</span>
              </h2>
              <p style={{ fontSize: 18, color: "#d4c0d7", lineHeight: 1.6, marginBottom: 32 }}>
                We don't just stream music; we build a symbiotic relationship between your auditory cortex and our vast, high-fidelity library. Mind The Music is engineered for purists and trendsetters.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(235,178,255,0.15)", display: "grid", placeItems: "center", color: "#ebb2ff", fontWeight: 800 }}>✓</div>
                  <div>
                    <h4 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Zero Compression Loss</h4>
                    <p style={{ fontSize: 14, color: "#d4c0d7" }}>Hear every subtle vocal harmonic, recorded exactly as intended in the studio booth.</p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(0,220,229,0.15)", display: "grid", placeItems: "center", color: "#00dce5", fontWeight: 800 }}>✓</div>
                  <div>
                    <h4 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Frame-Synced Karaoke</h4>
                    <p style={{ fontSize: 14, color: "#d4c0d7" }}>Sing along with line-by-line LRC lyrics synced with track second 0.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card */}
            <div style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(32px)", borderRadius: 32, padding: 40, border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 24px 60px rgba(0,0,0,0.8)" }}>
              <div style={{ fontSize: 48, fontWeight: 900, color: "#00dce5", marginBottom: 8 }}>99.9%</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#ebb2ff", letterSpacing: "0.1em", fontWeight: 700, marginBottom: 16 }}>MATCH ACCURACY</div>
              <p style={{ fontSize: 15, color: "#d4c0d7", lineHeight: 1.6 }}>Our neural recommendations anticipate your next favorite track flawlessly based on mood and frequency preference.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={{ background: "#0e0e0f", borderTop: "1px solid rgba(255,255,255,0.08)", padding: "32px 48px 110px 48px", margin: 0 }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "rgba(255,255,255,0.5)" }}>© 2026 MIND THE MUSIC. ALL RIGHTS RESERVED.</span>
          <div style={{ display: "flex", gap: 24 }}>
            <a href="#" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>Privacy</a>
            <a href="#" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>Terms</a>
            <a href="#" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>Contact</a>
          </div>
        </div>
      </footer>

      {/* Interactive Fixed Bottom Player Bar Preview */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          height: 80,
          background: "rgba(32, 31, 32, 0.75)",
          backdropFilter: "blur(24px)",
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          zIndex: 60,
          display: "flex",
          alignItems: "center",
          padding: "0 48px",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, width: "30%" }}>
          <div style={{ width: 44, height: 44, borderRadius: 8, background: "#3a393a", display: "grid", placeItems: "center", fontSize: 20 }}>🎵</div>
          <div>
            <div style={{ fontWeight: 700, color: "#fff", fontSize: 14 }}>Connect with Rhythm</div>
            <div style={{ fontSize: 12, color: "#d4c0d7" }}>Mind The Music Web Player</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, width: "40%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24, color: "#d4c0d7" }}>
            <span style={{ cursor: "pointer" }}>🔀</span>
            <span style={{ cursor: "pointer" }}>⏮</span>
            <div
              onClick={() => navigate("/app")}
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #bc13fe, #00f4fe)",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
                color: "#000",
                fontWeight: 800,
                fontSize: 14,
              }}
            >
              ▶
            </div>
            <span style={{ cursor: "pointer" }}>⏭</span>
            <span style={{ cursor: "pointer" }}>🔁</span>
          </div>
          <div style={{ width: "100%", maxWidth: 400, height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 2, overflow: "hidden" }}>
            <div style={{ width: "45%", height: "100%", background: "#00dce5" }} />
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 16, width: "30%" }}>
          <button
            onClick={handleStartListening}
            style={{
              background: "linear-gradient(90deg, #bc13fe, #00f4fe)",
              border: "none",
              color: "#000",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              fontWeight: 800,
              padding: "8px 18px",
              borderRadius: 999,
              cursor: "pointer",
            }}
          >
            OPEN WEB PLAYER 🚀
          </button>
        </div>
      </div>
    </div>
  );
}
