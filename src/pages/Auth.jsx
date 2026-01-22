import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";
import Lottie from "lottie-react";
import musicAnimation from "../assets/auth-music-animation.json";

export default function Auth() {
  const [tab, setTab] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!email || !password) {
      setError("All fields are required");
      return;
    }
    if (!email.includes("@")) {
      setError("Enter a valid email");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setError("");
    login({ email });
    navigate("/");
  };

  return (
    <div className="auth-bg">
      <div className="auth-card-wide animate-card">

        {/* TOP TABS */}
        <div className="auth-top-tabs">
          <button
            className={tab === "login" ? "active" : ""}
            onClick={() => setTab("login")}
          >
            LOGIN
          </button>
          <button
            className={tab === "signup" ? "active" : ""}
            onClick={() => setTab("signup")}
          >
            SIGN UP
          </button>
        </div>

        {/* MAIN SPLIT */}
        <div className="auth-split">

          {/* LEFT — DUPLICATED ANIMATION (SAME SIZE) */}
          <div className="auth-left">
            <div className="auth-lottie-pair">
              <Lottie animationData={musicAnimation} loop />
              <Lottie animationData={musicAnimation} loop />
            </div>
          </div>

          {/* RIGHT — CONTENT */}
          <div className="auth-right">
            <h1>
              Listen to music anytime,
              <br />
              anywhere
            </h1>

            <p className="auth-desc">
              Join now and download unlimited music for free
            </p>

            <div className="genres">
              <span className="genres-title">GENRES →</span>
              <div className="genre-cards">
                <div className="genre-card jazz">🎷 Jazz</div>
                <div className="genre-card rock">🤘 Rock</div>
              </div>
            </div>

            {error && <p className="auth-error">{error}</p>}

            <input
              className="search"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              className="search"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="auth-main-btn animate-btn" onClick={handleSubmit}>
              {tab === "login" ? "Login" : "Create Account"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
