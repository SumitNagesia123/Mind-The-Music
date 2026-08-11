import { useAudio } from "../AudioContext";

function formatTime(s) {
  if (!s || isNaN(s) || !isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

export default function PlayQueueModal({ isOpen, onClose }) {
  const {
    current,
    playing,
    queue,
    queueIndex,
    playTrack,
    removeFromQueue,
    moveQueueItem,
    clearQueue,
  } = useAudio();

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: 540,
          maxHeight: "82vh",
          display: "flex",
          flexDirection: "column",
          background: "rgba(12, 12, 18, 0.98)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: "var(--radius-xl)",
          boxShadow: "0 24px 60px rgba(0,0,0,0.9)",
          padding: "24px",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 24 }}>📜</span>
            <div>
              <h3 className="modal-title" style={{ fontSize: 18, margin: 0 }}>Play Queue</h3>
              <p style={{ fontSize: 12, color: "var(--text-muted)", margin: 0 }}>
                {queue.length} songs in list
              </p>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {queue.length > 1 && (
              <button
                className="btn-ghost"
                onClick={clearQueue}
                style={{ fontSize: 12, color: "#f87171", padding: "4px 8px" }}
              >
                Clear Queue
              </button>
            )}
            <button className="btn-ghost" onClick={onClose} style={{ fontSize: 18, padding: "4px 8px" }}>
              ✕
            </button>
          </div>
        </div>

        {/* Currently Playing Card */}
        {current && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#10b981", marginBottom: 8, letterSpacing: "0.05em", textTransform: "uppercase" }}>
              NOW PLAYING
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px",
                borderRadius: "var(--radius-md)",
                background: "rgba(16, 185, 129, 0.1)",
                border: "1px solid rgba(16, 185, 129, 0.3)",
              }}
            >
              {current.art && (
                <img
                  src={current.art}
                  alt={current.title}
                  style={{ width: 44, height: 44, borderRadius: 6, objectFit: "cover" }}
                />
              )}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#ffffff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {current.title}
                </div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>{current.artist}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {playing ? (
                  <span className="playing-bars"><span /><span /><span /></span>
                ) : (
                  <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Paused</span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Queue Track List */}
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", marginBottom: 8, letterSpacing: "0.05em", textTransform: "uppercase" }}>
          UP NEXT ({Math.max(0, queue.length - 1)})
        </div>

        <div
          style={{
            flex: 1,
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 6,
            paddingRight: 4,
          }}
        >
          {queue.length <= 1 ? (
            <div style={{ textAlign: "center", padding: "30px 16px", color: "var(--text-muted)", fontSize: 13 }}>
              Queue is empty. Play songs from Discover or Free Music to add to queue!
            </div>
          ) : (
            queue.map((song, idx) => {
              const isCurrent = idx === queueIndex;
              return (
                <div
                  key={`${song.id}-${idx}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "8px 12px",
                    borderRadius: "var(--radius-md)",
                    background: isCurrent ? "rgba(124, 58, 237, 0.15)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${isCurrent ? "var(--accent)" : "rgba(255,255,255,0.05)"}`,
                    transition: "var(--transition)",
                  }}
                >
                  <span style={{ fontSize: 12, color: "var(--text-muted)", width: 20, textAlign: "center", flexShrink: 0 }}>
                    {idx + 1}
                  </span>

                  <img
                    src={song.art}
                    alt={song.title}
                    style={{ width: 38, height: 38, borderRadius: 6, objectFit: "cover", flexShrink: 0 }}
                  />

                  <div
                    style={{ flex: 1, minWidth: 0, cursor: "pointer" }}
                    onClick={() => playTrack(song)}
                  >
                    <div style={{ fontSize: 13, fontWeight: 600, color: isCurrent ? "var(--accent-light)" : "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {song.title}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {song.artist}
                    </div>
                  </div>

                  <span style={{ fontSize: 11, color: "var(--text-muted)", flexShrink: 0 }}>
                    {formatTime(song.duration)}
                  </span>

                  {/* Reorder & Delete Buttons */}
                  <div style={{ display: "flex", alignItems: "center", gap: 2, flexShrink: 0 }}>
                    <button
                      className="ctrl-btn"
                      disabled={idx === 0}
                      onClick={() => moveQueueItem(idx, idx - 1)}
                      style={{ fontSize: 10, padding: "2px 4px", opacity: idx === 0 ? 0.3 : 1 }}
                      title="Move up"
                    >
                      ▲
                    </button>
                    <button
                      className="ctrl-btn"
                      disabled={idx === queue.length - 1}
                      onClick={() => moveQueueItem(idx, idx + 1)}
                      style={{ fontSize: 10, padding: "2px 4px", opacity: idx === queue.length - 1 ? 0.3 : 1 }}
                      title="Move down"
                    >
                      ▼
                    </button>
                    <button
                      className="ctrl-btn"
                      onClick={() => removeFromQueue(idx)}
                      style={{ fontSize: 12, color: "#f87171", padding: "2px 6px" }}
                      title="Remove from queue"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
