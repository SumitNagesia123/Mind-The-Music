import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";

export default function Auth() {
  const [tab, setTab] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (tab === "signup" && !name.trim()) {
      return setError("Please enter your name.");
    }
    if (!email.trim()) return setError("Please enter your email.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");

    setLoading(true);
    setTimeout(() => {
      login(tab === "signup" ? name.trim() : email.split("@")[0]);
      navigate("/app");
    }, 800);
  };

  return (
    <div className="auth-bg">
      <div className="auth-card animate-card">
        {/* LEFT PANEL */}
        <div className="auth-left">
          <div className="auth-visual-emoji">🎧</div>
          <h2>Your Music Universe</h2>
          <p>Stream millions of songs, podcasts & live radio.</p>
          <div className="auth-features">
            <div className="auth-feature">🎵 &nbsp; 50M+ songs at your fingertips</div>
            <div className="auth-feature">📻 &nbsp; Live radio from around the world</div>
            <div className="auth-feature">🎙️ &nbsp; Top podcasts on every topic</div>
            <div className="auth-feature">❤️ &nbsp; Save favourites & build playlists</div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="auth-right">
          {/* Tabs */}
          <div className="auth-tabs">
            <button
              className={`auth-tab ${tab === "login" ? "active" : ""}`}
              onClick={() => { setTab("login"); setError(""); }}
            >
              Sign In
            </button>
            <button
              className={`auth-tab ${tab === "signup" ? "active" : ""}`}
              onClick={() => { setTab("signup"); setError(""); }}
            >
              Sign Up
            </button>
          </div>

          <h2 className="auth-form-title">
            {tab === "login" ? "Welcome back 👋" : "Join for free 🎉"}
          </h2>
          <p className="auth-form-sub">
            {tab === "login"
              ? "Sign in to continue listening"
              : "Create your account in seconds"}
          </p>

          <form onSubmit={handleSubmit}>
            {tab === "signup" && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                className="form-input"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                className="form-input"
                type="password"
                placeholder="Min. 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && <div className="auth-error">⚠️ {error}</div>}

            <button className="auth-main-btn" type="submit" disabled={loading}>
              {loading ? "⏳ Loading..." : tab === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
