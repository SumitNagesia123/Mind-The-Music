import { useState, useEffect } from "react";
import Topbar from "../components/Topbar";
import { fetchLiveDailyTop50, fetchLiveGenreTop, searchSpotifyTracks } from "../services/spotify";
import { useAudio } from "../AudioContext";
import { useFavourites } from "../FavouritesContext";
import { usePlaylists } from "../PlaylistsContext";

const SPOTIFY_GENRES = [
  { id: "all", label: "Daily Top 50 (Auto-Rotated)", emoji: "🔥" },
  { id: "pop", label: "Pop Chart", emoji: "🎤" },
  { id: "hiphop", label: "Hip-Hop / Rap", emoji: "🎧" },
  { id: "edm", label: "Dance / EDM", emoji: "🎹" },
  { id: "country", label: "Country", emoji: "🤠" },
  { id: "rock", label: "Rock", emoji: "🎸" },
  { id: "rnb", label: "R&B / Soul", emoji: "💛" },
  { id: "indie", label: "Alternative / Indie", emoji: "🪕" },
];

export default function Discover() {
  const [query, setQuery] = useState("");
  const [activeGenre, setActiveGenre] = useState("all");
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  const { playTrack, current, playing, resolvingYt } = useAudio();
  const { toggleFavourite, isFavourite } = useFavourites();
  const { openPlaylistModal } = usePlaylists();

  const todayFormatted = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const loadChart = async (force = false) => {
    setLoading(true);
    try {
      const results = await fetchLiveDailyTop50(40, force);
      setSongs(results);
    } catch (err) {
      console.error("Live chart load error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Load August 11, 2026 Daily Top 50 Chart tracks on mount
  useEffect(() => {
    loadChart(false);
  }, []);

  // Genre filter change
  useEffect(() => {
    if (activeGenre === "all") {
      loadChart(false);
      return;
    }
    const loadGenre = async () => {
      setLoading(true);
      try {
        const results = await fetchLiveGenreTop(activeGenre);
        setSongs(results);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadGenre();
  }, [activeGenre]);

  // Search input change (debounced)
  useEffect(() => {
    if (!query.trim()) return;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const results = await searchSpotifyTracks(query, 35);
        setSongs(results);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <>
      <Topbar
        title="Live Top Charts & Discovery"
        subtitle={`🔴 Daily Auto-Updating Chart — ${todayFormatted} 🎧`}
        query={query}
        setQuery={setQuery}
      />

      {/* Hero Banner */}
      <div className="hero-banner" style={{ background: "linear-gradient(135deg, #7c3aed, #ec4899 60%, #3b82f6)" }}>
        <div className="hero-content">
          <div className="hero-tag" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#ef4444", display: "inline-block" }} />
            Daily Auto-Rotating Chart • {todayFormatted}
          </div>
          <h2 className="hero-title">Daily Updating Top Charts</h2>
          <p className="hero-subtitle">
            Automatically updates every 24 hours with new trending songs & HD single covers
          </p>
          <div className="hero-actions">
            <button
              className="btn-primary"
              style={{ background: "#fff", color: "#000", fontWeight: 700 }}
              onClick={() => songs[0] && playTrack(songs[0], songs)}
              disabled={loading || songs.length === 0}
            >
              ▶ Play Today's #1 Track
            </button>
            <button
              className="btn-outline"
              onClick={() => loadChart(true)}
              disabled={loading}
            >
              🔄 Refresh Daily Lineup
            </button>
          </div>
        </div>
      </div>

      {/* Live Genre Tabs */}
      <div className="section-header">
        <h3 className="section-title">📊 2026 Chart Categories</h3>
      </div>
      <div className="genre-tabs" style={{ marginBottom: 24 }}>
        {SPOTIFY_GENRES.map((g) => (
          <button
            key={g.id}
            className={`genre-tab ${activeGenre === g.id ? "active" : ""}`}
            onClick={() => { setActiveGenre(g.id); setQuery(""); }}
            style={{
              borderColor: activeGenre === g.id ? "var(--accent-light)" : undefined,
              boxShadow: activeGenre === g.id ? "0 0 12px rgba(124, 58, 237, 0.4)" : undefined,
            }}
          >
            {g.emoji} {g.label}
          </button>
        ))}
      </div>

      {/* Track List */}
      <div className="section-header">
        <h3 className="section-title">
          🔥 {query ? `Search: "${query}"` : activeGenre === "all" ? `🔴 Daily Top 50 Chart (${todayFormatted})` : `🔴 ${SPOTIFY_GENRES.find(g => g.id === activeGenre)?.label}`}
        </h3>
        <span className="section-link">{songs.length} tracks</span>
      </div>

      {loading ? (
        <div className="card" style={{ padding: 16 }}>
          {[...Array(10)].map((_, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
              <div className="skeleton" style={{ width: 24, height: 14, borderRadius: 4 }} />
              <div className="skeleton" style={{ width: 54, height: 54, borderRadius: 8, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div className="skeleton" style={{ width: "65%", height: 16, borderRadius: 4, marginBottom: 8 }} />
                <div className="skeleton" style={{ width: "45%", height: 12, borderRadius: 4 }} />
              </div>
              <div className="skeleton" style={{ width: 60, height: 24, borderRadius: 12 }} />
            </div>
          ))}
        </div>
      ) : songs.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <div className="empty-state-title">No tracks found</div>
          <div className="empty-state-sub">Try searching for an artist, album, or track title</div>
        </div>
      ) : (
        <div className="card" style={{ padding: 8 }}>
          {songs.map((song, i) => {
            const isCurrent = current?.id === song.id;
            const isPlaying = isCurrent && playing;
            return (
              <div
                key={song.id}
                className={`song-card ${isPlaying ? "playing" : ""}`}
                onClick={() => playTrack(song, songs)}
              >
                <span className="song-rank">
                  {isPlaying ? (
                    <span className="playing-bars"><span /><span /><span /></span>
                  ) : isCurrent && resolvingYt ? (
                    "⏳"
                  ) : (
                    song.rank || i + 1
                  )}
                </span>

                <img
                  className="song-art"
                  src={song.art}
                  alt={song.title}
                  onError={(e) => { e.target.src = `https://picsum.photos/seed/${song.id}/300/300`; }}
                />

                <div className="song-info">
                  <div className={`song-title ${isPlaying ? "playing-text" : ""}`}>
                    {song.title}
                  </div>
                  <div className="song-artist">
                    {song.artist} • <span className="song-album-label">{song.album}</span>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
                  <span style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: "#1db954",
                    padding: "3px 8px",
                    background: "rgba(29, 185, 84, 0.1)",
                    borderRadius: "var(--radius-full)",
                    border: "1px solid rgba(29, 185, 84, 0.3)",
                    whiteSpace: "nowrap",
                  }}>
                    #{song.rank || i + 1} DAILY
                  </span>

                  {/* Real-Time Up / Down Rank Movement Indicator */}
                  {song.trend === "up" && (
                    <span title={`Moved UP ${song.change} positions today!`} style={{ fontSize: 10, fontWeight: 800, color: "#22c55e", background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)", padding: "2px 7px", borderRadius: 999, display: "inline-flex", alignItems: "center", gap: 3 }}>
                      🟢 ▲{song.change}
                    </span>
                  )}
                  {song.trend === "down" && (
                    <span title={`Moved DOWN ${song.change} positions today`} style={{ fontSize: 10, fontWeight: 800, color: "#f87171", background: "rgba(248,113,113,0.15)", border: "1px solid rgba(248,113,113,0.3)", padding: "2px 7px", borderRadius: 999, display: "inline-flex", alignItems: "center", gap: 3 }}>
                      🔴 ▼{song.change}
                    </span>
                  )}
                  {song.trend === "new" && (
                    <span title="New Entry on the Daily Top Charts!" style={{ fontSize: 10, fontWeight: 800, color: "#fbbf24", background: "rgba(251,191,36,0.15)", border: "1px solid rgba(251,191,36,0.3)", padding: "2px 7px", borderRadius: 999 }}>
                      ✨ NEW
                    </span>
                  )}
                  {song.trend === "same" && (
                    <span title="Position Unchanged" style={{ fontSize: 10, fontWeight: 700, color: "#94a3b8", background: "rgba(148,163,184,0.15)", border: "1px solid rgba(148,163,184,0.3)", padding: "2px 7px", borderRadius: 999 }}>
                      ➡️ =
                    </span>
                  )}
                </div>

                <div className="song-actions">
                  <button
                    className="heart-btn"
                    title="Add to Playlist"
                    onClick={(e) => { e.stopPropagation(); openPlaylistModal(song); }}
                  >
                    ➕
                  </button>
                  <button
                    className={`heart-btn ${isFavourite(song.id) ? "liked" : ""}`}
                    onClick={(e) => { e.stopPropagation(); toggleFavourite(song); }}
                  >
                    {isFavourite(song.id) ? "❤️" : "🤍"}
                  </button>
                </div>

                <span className="song-duration">
                  {Math.floor(song.duration / 60)}:{String(song.duration % 60).padStart(2, "0")}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
