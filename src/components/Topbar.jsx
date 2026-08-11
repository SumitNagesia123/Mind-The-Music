import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";
import { useTheme } from "../ThemeContext";

export default function Topbar({ title, subtitle, query, setQuery, showSearch = true }) {
  const { user } = useContext(AuthContext);
  const { dark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  return (
    <div className="topbar">
      <div className="topbar-left">
        {title && <h1 className="topbar-title">{title}</h1>}
        {subtitle && <p className="topbar-sub">{subtitle}</p>}
      </div>

      <div className="topbar-right">
        {showSearch && (
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              className="search"
              type="text"
              placeholder="Search songs, artists..."
              value={query || ""}
              onChange={(e) => setQuery && setQuery(e.target.value)}
            />
          </div>
        )}

        <button
          className="icon-btn"
          onClick={toggleTheme}
          title={dark ? "Switch to Light" : "Switch to Dark"}
        >
          {dark ? "☀️" : "🌙"}
        </button>

        <div
          className="topbar-avatar"
          onClick={() => navigate("/profile")}
          title="Go to Profile"
        >
          {initials}
        </div>
      </div>
    </div>
  );
}
