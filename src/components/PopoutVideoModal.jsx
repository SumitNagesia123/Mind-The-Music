import { useAudio } from "../AudioContext";

export default function PopoutVideoModal({ isOpen, onClose }) {
  const { current, ytVideoId, playing, togglePlay, handleNext, handlePrev } = useAudio();

  if (!isOpen || !current || !ytVideoId) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 96,
        right: 24,
        zIndex: 9000,
        width: 480,
        background: "rgba(10, 10, 18, 0.95)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.15)",
        borderRadius: "var(--radius-xl)",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.8)",
        overflow: "hidden",
        animation: "modalEnter 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards",
      }}
    >
      {/* Video Modal Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 16px",
          background: "rgba(0,0,0,0.5)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
          <span style={{ fontSize: 16 }}>📺</span>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {current.title}
            </div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {current.artist} · Official Music Video
            </div>
          </div>
        </div>
        <button
          className="btn-ghost"
          onClick={onClose}
          style={{ fontSize: 16, padding: "2px 8px", cursor: "pointer" }}
          title="Close Video View"
        >
          ✕
        </button>
      </div>

      {/* HD Video Container */}
      <div
        style={{
          position: "relative",
          width: "100%",
          paddingTop: "56.25%", /* 16:9 Aspect Ratio */
          background: "#000",
        }}
      >
        <iframe
          src={`https://www.youtube.com/embed/${ytVideoId}?autoplay=1&controls=1&modestbranding=1&rel=0`}
          title={current.title}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            border: "none",
          }}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>

      {/* Mini Controls Bar under Video */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 16px",
          background: "rgba(0,0,0,0.6)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button className="ctrl-btn" onClick={handlePrev} title="Previous">⏮</button>
          <button className="ctrl-play" onClick={togglePlay} style={{ width: 32, height: 32, fontSize: 13 }}>
            {playing ? "⏸" : "▶"}
          </button>
          <button className="ctrl-btn" onClick={handleNext} title="Next">⏭</button>
        </div>
        <span style={{ fontSize: 11, fontWeight: 700, color: "#10b981", background: "rgba(16,185,129,0.15)", padding: "2px 8px", borderRadius: 10 }}>
          HD 1080p LIVE
        </span>
      </div>
    </div>
  );
}
