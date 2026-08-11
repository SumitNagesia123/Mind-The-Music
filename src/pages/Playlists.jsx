import { useState } from "react";
import Topbar from "../components/Topbar";
import { usePlaylists } from "../PlaylistsContext";
import { useAudio } from "../AudioContext";

export default function Playlists() {
  const { playlists, createPlaylist, deletePlaylist, removeTrackFromPlaylist } = usePlaylists();
  const [showModal, setShowModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmoji, setNewEmoji] = useState("🎵");
  const [selectedPl, setSelectedPl] = useState(null);
  const { playTrack, current, playing } = useAudio();

  const EMOJI_OPTIONS = ["🎵", "🔥", "❤️", "☀️", "🌙", "💪", "🌊", "⭐", "🎸", "🎧", "🎹", "🎺"];

  const handleCreate = () => {
    if (!newName.trim()) return;
    createPlaylist(newName.trim(), newEmoji);
    setNewName("");
    setNewEmoji("🎵");
    setShowModal(false);
  };

  const handleDelete = (id) => {
    deletePlaylist(id);
    if (selectedPl?.id === id) setSelectedPl(null);
  };

  // ── PLAYLIST DETAIL VIEW ──
  if (selectedPl) {
    const livePl = playlists.find((p) => p.id === selectedPl.id) || selectedPl;
    return (
      <>
        <Topbar title={livePl.name} subtitle={`${livePl.tracks.length} songs`} showSearch={false} />

        <button className="btn-ghost" style={{ marginBottom: 20 }} onClick={() => setSelectedPl(null)}>
          ← Back to Playlists
        </button>

        {/* Playlist Banner */}
        <div style={{
          background: livePl.color, borderRadius: "var(--radius-xl)",
          padding: 32, marginBottom: 24, display: "flex",
          alignItems: "center", gap: 20, position: "relative", overflow: "hidden",
        }}>
          <div style={{ fontSize: 64 }}>{livePl.emoji}</div>
          <div>
            <h2 style={{ fontSize: 28, fontWeight: 900, color: "white", letterSpacing: "-0.04em" }}>
              {livePl.name}
            </h2>
            <p style={{ color: "rgba(255,255,255,0.7)", marginTop: 4 }}>{livePl.description}</p>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginTop: 4 }}>
              {livePl.tracks.length} songs
            </p>
          </div>
          {livePl.tracks.length > 0 && (
            <button
              className="btn-primary"
              style={{ marginLeft: "auto" }}
              onClick={() => playTrack(livePl.tracks[0], livePl.tracks)}
            >
              ▶ Play All
            </button>
          )}
        </div>

        {livePl.tracks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🎵</div>
            <div className="empty-state-title">Playlist is empty</div>
            <div className="empty-state-sub">
              Go to <strong>Discover</strong> or <strong>Free Music</strong> and tap <strong>"➕ Playlist"</strong> on any song!
            </div>
          </div>
        ) : (
          <div className="card" style={{ padding: 8 }}>
            {livePl.tracks.map((song, i) => {
              const isPlaying = current?.id === song.id && playing;
              return (
                <div
                  key={song.id}
                  className={`song-card ${isPlaying ? "playing" : ""}`}
                  onClick={() => playTrack(song, livePl.tracks)}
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
                  <span className="song-duration">
                    {Math.floor(song.duration / 60)}:{String(song.duration % 60).padStart(2, "0")}
                  </span>
                  <div className="song-actions" style={{ opacity: 1 }}>
                    <button
                      className="heart-btn"
                      title="Remove from playlist"
                      onClick={(e) => { e.stopPropagation(); removeTrackFromPlaylist(livePl.id, song.id); }}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </>
    );
  }

  // ── PLAYLISTS GRID ──
  return (
    <>
      <Topbar title="Playlists" subtitle="Your music collections 🎶" showSearch={false} />

      <div className="section-header" style={{ marginBottom: 20 }}>
        <h3 className="section-title">Your Playlists</h3>
        <button className="btn-accent" onClick={() => setShowModal(true)}>+ New Playlist</button>
      </div>

      {playlists.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🎶</div>
          <div className="empty-state-title">No playlists yet</div>
          <div className="empty-state-sub">Create your first playlist!</div>
          <button className="btn-accent" style={{ marginTop: 20 }} onClick={() => setShowModal(true)}>
            + Create Playlist
          </button>
        </div>
      ) : (
        <div className="playlist-grid">
          {playlists.map((pl) => (
            <div key={pl.id} className="playlist-card" onClick={() => setSelectedPl(pl)}>
              <div style={{
                background: pl.color, aspectRatio: 1,
                display: "grid", placeItems: "center", fontSize: 48,
              }}>
                {pl.emoji}
              </div>
              <div className="playlist-info">
                <div className="playlist-name">{pl.name}</div>
                <div className="playlist-count">{pl.tracks.length} songs</div>
                <button
                  className="heart-btn"
                  style={{ marginTop: 8, color: "#f87171" }}
                  onClick={(e) => { e.stopPropagation(); handleDelete(pl.id); }}
                  title="Delete playlist"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Playlist Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Create New Playlist</h3>

            <div className="form-group">
              <label className="form-label">Playlist Name</label>
              <input
                className="form-input"
                placeholder="My Awesome Playlist"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                autoFocus
              />
            </div>

            <div className="form-group">
              <label className="form-label">Pick an Emoji</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {EMOJI_OPTIONS.map((em) => (
                  <button
                    key={em}
                    onClick={() => setNewEmoji(em)}
                    style={{
                      fontSize: 22, background: newEmoji === em ? "var(--accent-gradient)" : "var(--bg-card)",
                      border: `1px solid ${newEmoji === em ? "var(--accent)" : "var(--border)"}`,
                      borderRadius: "var(--radius-sm)", padding: "6px 10px", cursor: "pointer",
                    }}
                  >
                    {em}
                  </button>
                ))}
              </div>
            </div>

            <div className="modal-actions">
              <button className="btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn-accent" onClick={handleCreate}>Create</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
