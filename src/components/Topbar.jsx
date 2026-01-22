import { useContext, useState } from "react";
import { ThemeContext } from "../ThemeContext";
import { AuthContext } from "../AuthContext";
import { useNavigate } from "react-router-dom";

export default function Topbar({ query, setQuery }) {
  const { dark, setDark } = useContext(ThemeContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/auth");
    setOpen(false);
  };

  return (
    <div className="topbar">
      <input
        type="text"
        placeholder="Search songs, artists, radio"
        className="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="topbar-right">
        <button className="theme-toggle" onClick={() => setDark(!dark)}>
          {dark ? "🌞" : "🌙"}
        </button>

        <div className="profile" onClick={() => setOpen(!open)}>
          <div className="avatar">
            {user ? user.name?.[0] || "U" : "?"}
          </div>

          {open && (
            <div className="dropdown">
              {!user && (
                <button
                  onClick={() => {
                    navigate("/login");
                    setOpen(false);
                  }}
                >
                  Sign In
                </button>
              )}

              {user && (
                <>
                  <button
                    onClick={() => {
                      navigate("/profile");
                      setOpen(false);
                    }}
                  >
                    Profile
                  </button>

                  <button
                    onClick={() => {
                      navigate("/settings");
                      setOpen(false);
                    }}
                  >
                    Settings
                  </button>

                  <button onClick={handleLogout}>
                    Logout
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
