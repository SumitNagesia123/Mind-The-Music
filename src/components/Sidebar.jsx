import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../AuthContext";
import { useTheme } from "../ThemeContext";

const NAV_LINKS = [
  { name: "Discover", path: "/app", icon: "🏠" },
  { name: "Free Music", path: "/free-music", icon: "🌿" },
  { name: "Radio", path: "/radio", icon: "📻" },
  { name: "Podcasts", path: "/podcasts", icon: "🎙️" },
  { name: "Favourites", path: "/favourites", icon: "❤️" },
  { name: "Playlists", path: "/playlists", icon: "🎶" },
];

const ACCOUNT_LINKS = [
  { name: "Profile", path: "/profile", icon: "👤" },
  { name: "Settings", path: "/settings", icon: "⚙️" },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const { logout, user } = useContext(AuthContext);
  const { dark, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="logo" onClick={() => navigate("/app")} style={{ cursor: "pointer" }}>
        <div className="logo-icon">🎧</div>
        <span>MindTheMusic</span>
      </div>

      {/* Main Nav */}
      <div className="nav-section-label">Menu</div>
      <nav>
        {NAV_LINKS.map((l) => (
          <NavLink
            key={l.name}
            to={l.path}
            end={l.path === "/"}
            className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
          >
            <span className="nav-icon">{l.icon}</span>
            {l.name}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-divider" />

      {/* Account Nav */}
      <div className="nav-section-label">Account</div>
      <nav>
        {ACCOUNT_LINKS.map((l) => (
          <NavLink
            key={l.name}
            to={l.path}
            className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
          >
            <span className="nav-icon">{l.icon}</span>
            {l.name}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="sidebar-bottom">
        {/* User card */}
        {user && (
          <div className="sidebar-user" onClick={() => navigate("/profile")}>
            <div className="sidebar-avatar">{initials}</div>
            <div>
              <div className="sidebar-username">{user.name}</div>
              <div className="sidebar-role">Free Plan</div>
            </div>
          </div>
        )}

        {/* Logout */}
        <button className="logout-btn" onClick={handleLogout}>
          <span className="nav-icon">🚪</span>
          Logout
        </button>
      </div>
    </aside>
  );
}
