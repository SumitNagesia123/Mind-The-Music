import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Topbar from "../components/Topbar";
import { AuthContext } from "../AuthContext";
import { useFavourites } from "../FavouritesContext";
import { useHistory } from "../HistoryContext";
import { useAudio } from "../AudioContext";
import { usePlaylists } from "../PlaylistsContext";

function formatTimeAgo(timestamp) {
  if (!timestamp) return "";
  const diffSec = Math.floor((Date.now() - timestamp) / 1000);
  if (diffSec < 60) return "Just now";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return `${Math.floor(diffSec / 86400)}d ago`;
}

function formatListeningDuration(totalSecs) {
  if (!totalSecs) return "0m";
  const mins = Math.floor(totalSecs / 60);
  const hrs = Math.floor(mins / 60);
  if (hrs > 0) return `${hrs}h ${mins % 60}m`;
  return `${mins}m ${totalSecs % 60}s`;
}

export default function Profile() {
  const { user, login, logout } = useContext(AuthContext);
  const { favourites } = useFavourites();
  const { playlists } = usePlaylists();
  const { history, totalSecondsListened, getTopArtist, clearHistory } = useHistory();
  const { playTrack, current, playing } = useAudio();
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState(user?.name || "");

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  const handleSave = () => {
    if (newName.trim()) {
      login(newName.trim());
      setEditing(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  const topArtist = getTopArtist();

  return (
    <>
      <Topbar title="Profile & Analytics" subtitle="Your stats & listening history 📊" showSearch={false} />

      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar-lg">{initials}</div>
        <div className="profile-info">
          <div className="profile-name">{user?.name}</div>
          <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 14, marginTop: 4 }}>
            Free Plan · VIP Music Lover 🎧
          </div>
        </div>
      </div>

      {/* Analytics & Stats Cards */}
      <div className="profile-stats" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}>
        <div className="stat-card">
          <div className="stat-value" style={{ color: "#10b981" }}>{formatListeningDuration(totalSecondsListened)}</div>
          <div className="stat-label">Listening Time</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: "#a855f7" }}>{history.length}</div>
          <div className="stat-label">Songs Played</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: "#f59e0b", fontSize: topArtist.length > 12 ? 16 : 22, overflow: "hidden", textOverflow: "ellipsis" }}>
            {topArtist}
          </div>
          <div className="stat-label">Top Artist</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: "#ec4899" }}>{favourites.length}</div>
          <div className="stat-label">Favourites</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: "#3b82f6" }}>{playlists.length}</div>
          <div className="stat-label">Playlists</div>
        </div>
      </div>

      {/* Recently Played History */}
      <div className="section-header" style={{ marginTop: 32, marginBottom: 16 }}>
        <h3 className="section-title">🕒 Recently Played History</h3>
        {history.length > 0 && (
          <button className="btn-ghost" onClick={clearHistory} style={{ fontSize: 12, color: "#f87171" }}>
            Clear History
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="empty-state" style={{ padding: "40px 20px" }}>
          <div className="empty-state-icon">🎧</div>
          <div className="empty-state-title">No listening history yet</div>
          <div className="empty-state-sub">Start playing music in Discover or Free Music to see your history here!</div>
        </div>
      ) : (
        <div className="card" style={{ padding: 8, marginBottom: 24 }}>
          {history.slice(0, 15).map((song, i) => {
            const isPlaying = current?.id === song.id && playing;
            return (
              <div
                key={`${song.id}-${i}`}
                className={`song-card ${isPlaying ? "playing" : ""}`}
                onClick={() => playTrack(song, history)}
              >
                <span className="song-rank">
                  {isPlaying ? <span className="playing-bars"><span /><span /><span /></span> : i + 1}
                </span>
                <img
                  className="song-art"
                  src={song.art}
                  alt={song.title}
                  onError={(e) => { e.target.src = `https://picsum.photos/seed/${song.id}/300/300`; }}
                />
                <div className="song-info">
                  <div className={`song-title ${isPlaying ? "playing-text" : ""}`}>{song.title}</div>
                  <div className="song-artist">{song.artist}</div>
                </div>
                <span style={{ fontSize: 11, color: "var(--text-muted)", whiteSpace: "nowrap" }}>
                  {formatTimeAgo(song.playedAt)}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Edit Profile */}
      <div className="card" style={{ marginTop: 24 }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Edit Profile</h3>
        {editing ? (
          <>
            <div className="form-group">
              <label className="form-label">Display Name</label>
              <input
                className="form-input"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSave()}
              />
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <button className="btn-ghost" onClick={() => setEditing(false)}>Cancel</button>
              <button className="btn-accent" onClick={handleSave}>Save Changes</button>
            </div>
          </>
        ) : (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontWeight: 600 }}>{user?.name}</div>
              <div style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 2 }}>Display Name</div>
            </div>
            <button className="btn-accent" onClick={() => setEditing(true)}>Edit Name</button>
          </div>
        )}
      </div>

      {/* Danger Zone */}
      <div className="card" style={{ marginTop: 16, marginBottom: 32, borderColor: "rgba(248,113,113,0.2)" }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12, color: "#f87171" }}>
          Danger Zone
        </h3>
        <button
          className="btn-ghost"
          style={{ color: "#f87171", borderColor: "rgba(248,113,113,0.3)" }}
          onClick={handleLogout}
        >
          🚪 Sign Out
        </button>
      </div>
    </>
  );
}
