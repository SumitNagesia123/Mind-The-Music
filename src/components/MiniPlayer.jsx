import { useState, useEffect, useRef } from "react";
import { useAudio } from "../AudioContext";
import { usePlaylists } from "../PlaylistsContext";
import YouTubePlayer from "./YouTubePlayer";
import AudioEqualizerModal from "./AudioEqualizerModal";
import PlayQueueModal from "./PlayQueueModal";
import { fetchLyrics } from "../services/lyrics";

function formatTime(s) {
  if (!s || isNaN(s) || !isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

export default function MiniPlayer() {
  const {
    current, playing, currentTime, duration, volume,
    shuffle, repeat, error, playerMode, ytVideoId, resolvingYt,
    togglePlay, handleNext, handlePrev, seekTo, changeVolume,
    setShuffle, setRepeat, handleYtReady, handleYtStateChange, handleYtTimeUpdate, handleYtError,
  } = useAudio();

  const { openPlaylistModal } = usePlaylists();

  const [showLyrics, setShowLyrics] = useState(false);
  const [showEq, setShowEq] = useState(false);
  const [showQueue, setShowQueue] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [lyricsData, setLyricsData] = useState({ parsed: [], isSynced: false, raw: "" });
  const [loadingLyrics, setLoadingLyrics] = useState(false);

  const activeLineRef = useRef(null);
  const lyricsContainerRef = useRef(null);

  // Clear lyrics when track changes
  useEffect(() => {
    setLyricsData({ parsed: [], isSynced: false, raw: "" });
  }, [current?.id]);

  // Fetch lyrics when drawer opens
  useEffect(() => {
    if (!current || !showLyrics) return;
    const load = async () => {
      setLoadingLyrics(true);
      try {
        const res = await fetchLyrics(current.artist, current.title);
        setLyricsData({ parsed: res.parsed || [], isSynced: res.synced || false, raw: res.raw || "" });
      } catch {
        setLyricsData({ parsed: [], isSynced: false, raw: "Could not load lyrics." });
      } finally {
        setLoadingLyrics(false);
      }
    };
    load();
  }, [current?.id, showLyrics]);

  // currentTime from YouTube Topic / Official Audio starts at 0 = song start
  // LRC timestamps also start at song start — direct match, no offset needed
  const activeLyricIndex = lyricsData.parsed.findIndex((line, i) => {
    const next = lyricsData.parsed[i + 1];
    return currentTime >= line.time && (!next || currentTime < next.time);
  });

  // Auto-scroll active line into center
  useEffect(() => {
    if (activeLineRef.current && showLyrics) {
      activeLineRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [activeLyricIndex, showLyrics]);

  const getSourceBadge = () => {
    if (!current) return null;
    if (current.sourceType === "spotify" || playerMode === "youtube") {
      return <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: 4, background: "#1db954", color: "#000", fontWeight: 700 }}>SPOTIFY + YT</span>;
    }
    if (current.id?.toString().startsWith("jamendo")) {
      return <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: 4, background: "#7c3aed", color: "#fff", fontWeight: 700 }}>JAMENDO</span>;
    }
    return <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: 4, background: "rgba(255,255,255,0.2)", color: "#fff", fontWeight: 700 }}>RADIO</span>;
  };

  return (
    <>
      <div className="mini-player" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        {/* Track Info (Left) */}
        <div className="player-track" style={{ display: "flex", alignItems: "center", gap: 12, width: 260, flexShrink: 0 }}>
          {current?.art ? (
            <img className="player-art" src={current.art} alt={current.title} />
          ) : (
            <div className={`player-art-placeholder ${playing ? "playing" : ""}`}>🎵</div>
          )}
          <div className="player-track-info" style={{ flex: 1, minWidth: 0 }}>
            <div className="player-title" style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {current ? current.title : "Nothing playing"}
              </span>
              {getSourceBadge()}
            </div>
            <div className="player-artist" style={{ color: error ? "#f87171" : undefined }}>
              {resolvingYt
                ? "⏳ Resolving stream..."
                : error ? `⚠️ ${error}`
                : current ? current.artist
                : "Pick a song to get started"}
            </div>
          </div>
          {current && (
            <button
              onClick={() => openPlaylistModal(current)}
              className="ctrl-btn"
              title="Add to Playlist"
              style={{ fontSize: 14, padding: "4px 6px", flexShrink: 0 }}
            >
              ➕
            </button>
          )}
        </div>

        {/* Controls + Progress (Center) */}
        <div className="player-controls" style={{ flex: "1 1 400px", maxWidth: 480, margin: "0 12px" }}>
          <div className="player-btns">
            <button className={`ctrl-btn ${shuffle ? "active" : ""}`} onClick={() => setShuffle(s => !s)} title="Shuffle">🔀</button>
            <button className="ctrl-btn" onClick={handlePrev} title="Previous">⏮</button>
            <button className="ctrl-play" onClick={togglePlay} disabled={resolvingYt}>
              {resolvingYt ? "⏳" : playing ? "⏸" : "▶"}
            </button>
            <button className="ctrl-btn" onClick={handleNext} title="Next">⏭</button>
            <button className={`ctrl-btn ${repeat ? "active" : ""}`} onClick={() => setRepeat(r => !r)} title="Repeat">🔁</button>
          </div>
          <div className="progress-bar-wrap">
            <span className="time-label">{formatTime(currentTime)}</span>
            <input type="range" className="progress-bar"
              min={0} max={duration || 100} value={currentTime}
              onChange={e => seekTo(Number(e.target.value))}
              style={{ background: `linear-gradient(to right, #7c3aed ${duration ? (currentTime / duration) * 100 : 0}%, var(--border) 0%)` }}
            />
            <span className="time-label">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Right: Lyrics + Playlist + Volume + YouTube */}
        <div className="player-right" style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          {current && (
            <>
              {ytVideoId && (
                <button onClick={() => setShowVideo(!showVideo)} style={{
                  background: showVideo ? "linear-gradient(135deg,#3b82f6,#06b6d4)" : "var(--bg-card)",
                  border: `1px solid ${showVideo ? "rgba(59,130,246,0.5)" : "var(--border)"}`,
                  color: showVideo ? "#fff" : "var(--text-primary)",
                  borderRadius: "var(--radius-md)",
                  padding: "6px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer",
                  display: "inline-flex", alignItems: "center", gap: 5,
                  transition: "var(--transition)", whiteSpace: "nowrap",
                  boxShadow: showVideo ? "0 0 12px rgba(59,130,246,0.4)" : "none",
                }} title="Watch Official Music Video">📺 Video</button>
              )}
              <button onClick={() => setShowQueue(!showQueue)} style={{
                background: showQueue ? "var(--accent-gradient)" : "var(--bg-card)",
                border: `1px solid ${showQueue ? "var(--accent)" : "var(--border)"}`,
                color: showQueue ? "#fff" : "var(--text-primary)",
                borderRadius: "var(--radius-md)",
                padding: "6px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer",
                display: "inline-flex", alignItems: "center", gap: 5,
                transition: "var(--transition)", whiteSpace: "nowrap",
              }} title="Up Next Play Queue">📜 Queue</button>
              <button onClick={() => setShowEq(true)} style={{
                background: showEq ? "var(--accent-gradient)" : "var(--bg-card)",
                border: `1px solid ${showEq ? "var(--accent)" : "var(--border)"}`,
                color: showEq ? "#fff" : "var(--text-primary)",
                borderRadius: "var(--radius-md)",
                padding: "6px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer",
                display: "inline-flex", alignItems: "center", gap: 5,
                transition: "var(--transition)", whiteSpace: "nowrap",
                boxShadow: showEq ? "0 0 12px rgba(124,58,237,0.4)" : "none",
              }} title="Pro Audio Equalizer & Visualizer">🎛️ EQ</button>
              <button onClick={() => openPlaylistModal(current)} style={{
                background: "var(--bg-card)", border: "1px solid var(--border)",
                color: "var(--text-primary)", borderRadius: "var(--radius-md)",
                padding: "6px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer",
                display: "inline-flex", alignItems: "center", gap: 5,
                transition: "var(--transition)", whiteSpace: "nowrap",
              }} title="Add current song to playlist">➕ Playlist</button>
              <button onClick={() => setShowLyrics(!showLyrics)} className="lyrics-btn" style={{
                background: showLyrics ? "linear-gradient(135deg,#1db954,#10b981)" : "var(--bg-card)",
                border: `1px solid ${showLyrics ? "rgba(29,185,84,0.5)" : "var(--border)"}`,
                color: showLyrics ? "#fff" : "var(--text-primary)",
                borderRadius: "var(--radius-md)",
                padding: "6px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer",
                display: "inline-flex", alignItems: "center", gap: 5,
                boxShadow: showLyrics ? "0 0 12px rgba(29,185,84,0.4)" : "none",
                transition: "var(--transition)", whiteSpace: "nowrap",
              }}>🎤 Lyrics</button>
            </>
          )}
          <div className="volume-wrap">
            <span style={{ fontSize: 14, color: "var(--text-secondary)" }}>{volume === 0 ? "🔇" : volume < 0.5 ? "🔉" : "🔊"}</span>
            <input type="range" className="volume-bar" min={0} max={1} step={0.01} value={volume}
              onChange={e => changeVolume(Number(e.target.value))}
              style={{ background: `linear-gradient(to right, var(--accent) ${volume * 100}%, var(--border) 0%)` }}
            />
          </div>
          {playerMode === "youtube" && (
            <YouTubePlayer
              videoId={ytVideoId}
              playing={playing}
              volume={volume}
              isExpanded={showVideo}
              onCloseVideo={() => setShowVideo(false)}
              currentTrack={current}
              onReady={handleYtReady}
              onStateChange={handleYtStateChange}
              onTimeUpdate={handleYtTimeUpdate}
              onError={handleYtError}
            />
          )}
        </div>
      </div>

      {/* Karaoke Lyrics Modal — no offset buttons, pure auto-sync */}
      {showLyrics && current && (
        <div className="modal-overlay" onClick={() => setShowLyrics(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{
            maxWidth: 560, height: "76vh", display: "flex", flexDirection: "column",
            background: "rgba(12,12,18,0.97)", backdropFilter: "blur(24px)",
            border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 24px 60px rgba(0,0,0,0.9)",
          }}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16, paddingBottom: 14, borderBottom: "1px solid var(--border)" }}>
              {current.art && (
                <img src={current.art} alt={current.title}
                  style={{ width: 54, height: 54, borderRadius: 8, objectFit: "cover", flexShrink: 0 }} />
              )}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <h3 className="modal-title" style={{ fontSize: 17, marginBottom: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {current.title}
                  </h3>
                  <span style={{
                    fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 10, flexShrink: 0,
                    background: lyricsData.isSynced ? "rgba(29,185,84,0.15)" : "rgba(255,255,255,0.08)",
                    color: lyricsData.isSynced ? "#1db954" : "var(--text-muted)",
                    border: `1px solid ${lyricsData.isSynced ? "rgba(29,185,84,0.3)" : "var(--border)"}`,
                  }}>
                    {lyricsData.isSynced ? "⚡ SYNCED" : "📖 PLAIN"}
                  </span>
                </div>
                <p style={{ color: "var(--text-muted)", fontSize: 13, margin: 0 }}>{current.artist}</p>
              </div>
              <button className="btn-ghost" onClick={() => setShowLyrics(false)}
                style={{ fontSize: 18, padding: "4px 8px", flexShrink: 0 }}>✕</button>
            </div>

            {/* Lyrics Scroll Area */}
            <div ref={lyricsContainerRef} style={{
              flex: 1, overflowY: "auto",
              background: "rgba(0,0,0,0.35)", borderRadius: "var(--radius-md)",
              padding: "32px 24px", display: "flex", flexDirection: "column",
              gap: 20, textAlign: "center",
              border: "1px solid rgba(255,255,255,0.05)",
              scrollBehavior: "smooth",
            }}>
              {loadingLyrics ? (
                <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)" }}>
                  <div style={{ fontSize: 32, marginBottom: 12 }}>🎤</div>
                  <div>Fetching synchronized lyrics...</div>
                </div>
              ) : lyricsData.parsed.length === 0 ? (
                <div style={{ textAlign: "center", padding: "40px 16px", color: "var(--text-muted)", whiteSpace: "pre-wrap", lineHeight: 1.8, fontSize: 14 }}>
                  {lyricsData.raw}
                </div>
              ) : (
                lyricsData.parsed.map((line, idx) => {
                  const isActive = idx === activeLyricIndex;
                  const isPast = idx < activeLyricIndex;
                  return (
                    <div
                      key={idx}
                      ref={isActive ? activeLineRef : null}
                      onClick={() => seekTo(line.time)}
                      style={{
                        fontSize: isActive ? 22 : 15,
                        fontWeight: isActive ? 800 : isPast ? 400 : 500,
                        color: isActive ? "#1db954" : isPast ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.45)",
                        textShadow: isActive ? "0 0 22px rgba(29,185,84,0.9)" : "none",
                        transform: isActive ? "scale(1.07)" : "scale(1)",
                        transition: "all 0.2s cubic-bezier(0.4,0,0.2,1)",
                        cursor: "pointer",
                        padding: "4px 16px",
                        borderRadius: 8,
                        background: isActive ? "rgba(29,185,84,0.1)" : "transparent",
                      }}
                    >
                      {line.text}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
      {/* Audio Equalizer Modal */}
      <AudioEqualizerModal isOpen={showEq} onClose={() => setShowEq(false)} />

      {/* Up Next Play Queue Modal */}
      <PlayQueueModal isOpen={showQueue} onClose={() => setShowQueue(false)} />
    </>
  );
}
