import { useState } from "react";
import { usePlaylists } from "../PlaylistsContext";

const EMOJI_OPTIONS = ["🎵", "🔥", "❤️", "☀️", "🌙", "💪", "🌊", "⭐", "🎸", "🎧", "🎹", "🎺"];

export default function AddToPlaylistModal() {
  const {
    playlists,
    modalTrack,
    closePlaylistModal,
    addTrackToPlaylist,
    removeTrackFromPlaylist,
    isTrackInPlaylist,
    createPlaylist,
    toastMessage,
  } = usePlaylists();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newPlName, setNewPlName] = useState("");
  const [newPlEmoji, setNewPlEmoji] = useState("🎵");

  if (!modalTrack && !toastMessage) return null;

  const handleCreateAndAdd = () => {
    if (!newPlName.trim()) return;
    const newPl = createPlaylist(newPlName.trim(), newPlEmoji);
    if (newPl && modalTrack) {
      addTrackToPlaylist(newPl.id, modalTrack);
    }
    setNewPlName("");
    setNewPlEmoji("🎵");
    setShowCreateForm(false);
  };

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div
          style={{
            position: "fixed",
            bottom: 96,
            right: 24,
            zIndex: 9999,
            background: "linear-gradient(135deg, #7c3aed, #10b981)",
            color: "#ffffff",
            padding: "12px 20px",
            borderRadius: "var(--radius-md)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
            fontSize: 14,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: 8,
            animation: "modalEnter 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards",
          }}
        >
          <span>✨</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Add To Playlist Modal */}
      {modalTrack && (
        <div className="modal-overlay" onClick={closePlaylistModal}>
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 480,
              padding: "24px",
              background: "var(--bg-card-hover)",
              border: "1px solid var(--border)",
              boxShadow: "var(--shadow-card)",
              borderRadius: "var(--radius-xl)",
            }}
          >
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyBetween: "space-between", gap: 12, marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0 }}>
                {modalTrack.art ? (
                  <img
                    src={modalTrack.art}
                    alt={modalTrack.title}
                    style={{ width: 48, height: 48, borderRadius: 8, objectFit: "cover" }}
                  />
                ) : (
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 8,
                      background: "var(--accent-gradient)",
                      display: "grid",
                      placeItems: "center",
                      fontSize: 20,
                    }}
                  >
                    🎵
                  </div>
                )}
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {modalTrack.title}
                  </div>
                  <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{modalTrack.artist}</div>
                </div>
              </div>
              <button
                className="btn-ghost"
                onClick={closePlaylistModal}
                style={{ fontSize: 18, padding: "4px 8px", cursor: "pointer" }}
              >
                ✕
              </button>
            </div>

            <h4 style={{ fontSize: 14, fontWeight: 700, color: "var(--text-muted)", marginBottom: 12 }}>
              Add to Playlist
            </h4>

            {/* Playlist List */}
            <div
              style={{
                maxHeight: 240,
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                marginBottom: 16,
              }}
            >
              {playlists.length === 0 ? (
                <div style={{ textAlign: "center", padding: "16px", color: "var(--text-muted)", fontSize: 13 }}>
                  No playlists yet. Create one below!
                </div>
              ) : (
                playlists.map((pl) => {
                  const inPl = isTrackInPlaylist(pl.id, modalTrack.id);
                  return (
                    <div
                      key={pl.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "10px 14px",
                        borderRadius: "var(--radius-md)",
                        background: inPl ? "rgba(124, 58, 237, 0.12)" : "var(--bg-card)",
                        border: `1px solid ${inPl ? "var(--accent)" : "var(--border)"}`,
                        transition: "var(--transition)",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 22 }}>{pl.emoji}</span>
                        <div>
                          <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>{pl.name}</div>
                          <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{pl.tracks.length} tracks</div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          if (inPl) {
                            removeTrackFromPlaylist(pl.id, modalTrack.id);
                          } else {
                            addTrackToPlaylist(pl.id, modalTrack);
                          }
                        }}
                        style={{
                          padding: "6px 14px",
                          borderRadius: "var(--radius-full)",
                          fontSize: 12,
                          fontWeight: 700,
                          cursor: "pointer",
                          border: "none",
                          background: inPl ? "#10b981" : "var(--accent-gradient)",
                          color: "#ffffff",
                          transition: "var(--transition)",
                          boxShadow: inPl ? "0 2px 10px rgba(16, 185, 129, 0.4)" : "var(--shadow-glow)",
                        }}
                      >
                        {inPl ? "✓ Added" : "+ Add"}
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Quick Create Playlist Inline */}
            {showCreateForm ? (
              <div
                style={{
                  background: "var(--bg-card)",
                  padding: 14,
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)" }}>Create New Playlist</div>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Playlist Name"
                  value={newPlName}
                  onChange={(e) => setNewPlName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleCreateAndAdd()}
                  autoFocus
                  style={{ width: "100%", padding: "8px 12px", fontSize: 13 }}
                />
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {EMOJI_OPTIONS.map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() => setNewPlEmoji(em)}
                      style={{
                        fontSize: 16,
                        padding: "4px 8px",
                        borderRadius: 6,
                        border: `1px solid ${newPlEmoji === em ? "var(--accent)" : "var(--border)"}`,
                        background: newPlEmoji === em ? "var(--accent-gradient)" : "transparent",
                        cursor: "pointer",
                      }}
                    >
                      {em}
                    </button>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 4 }}>
                  <button
                    className="btn-ghost"
                    onClick={() => setShowCreateForm(false)}
                    style={{ fontSize: 12, padding: "4px 10px" }}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn-accent"
                    onClick={handleCreateAndAdd}
                    style={{ fontSize: 12, padding: "4px 14px" }}
                  >
                    Create & Add
                  </button>
                </div>
              </div>
            ) : (
              <button
                className="btn-outline"
                onClick={() => setShowCreateForm(true)}
                style={{
                  width: "100%",
                  justifyContent: "center",
                  borderColor: "var(--border)",
                  color: "var(--text-primary)",
                  fontSize: 13,
                  padding: "10px",
                }}
              >
                + Create New Playlist
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
