import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../AuthContext";

const links = [
  { name: "Discover", path: "/" },
  { name: "Radio", path: "/radio" },
  { name: "Podcasts", path: "/podcasts" },
  { name: "Favourites", path: "/favourites" },
  { name: "Playlists", path: "/playlists" },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  return (
    <aside className="sidebar">
      <h2 className="logo">🎧 MindTheMusic</h2>

      {/* MAIN NAVIGATION */}
      <nav>
        {links.map((l) => (
          <NavLink
            key={l.name}
            to={l.path}
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            {l.name}
          </NavLink>
        ))}
      </nav>

      {/* ACCOUNT ACTIONS (ABOVE DOWNLOAD APP) */}
      <div className="sidebar-account">
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          Profile
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          Settings
        </NavLink>

        <button
          className="nav-item logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {/* DOWNLOAD */}
      <button className="download-btn">Download App</button>
    </aside>
  );
}
