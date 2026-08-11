import { useState, useEffect } from "react";
import Topbar from "../components/Topbar";
import { useAudio } from "../AudioContext";
import { useFavourites } from "../FavouritesContext";
import { usePlaylists } from "../PlaylistsContext";
import {
  fetchTrendingTracks,
  fetchTracksByGenre,
  searchTracks,
  JAMENDO_GENRES,
  JAMENDO_MOODS,
} from "../services/jamendo";

export default function FreeMusic() {
  const [query, setQuery] = useState("");
  const [activeGenre, setActiveGenre] = useState("all");
  const [activeMood, setActiveMood] = useState("all");
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  const { playTrack, current, playing } = useAudio();
  const { toggleFavourite, isFavourite } = useFavourites();
  const { openPlaylistModal } = usePlaylists();

  // Load Jamendo CC music
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetchTrendingTracks(40);
        setTracks(res);
      } catch (err) {
        console.error("Jamendo fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // Genre filter
  useEffect(() => {
    if (activeGenre === "all") return;
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetchTracksByGenre(activeGenre, 40);
        setTracks(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [activeGenre]);

  // Search filter
  useEffect(() => {
    if (!query.trim()) return;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await searchTracks(query, 30);
        setTracks(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [query]);

  const filteredTracks = tracks.filter((t) => {
    if (activeMood === "all") return true;
    const tags = (t.genre || "").toLowerCase();
    const moodMap = {
      happy: ["happy", "pop", "dance", "upbeat"],
      sad: ["sad", "slow", "ambient", "calm"],
      energetic: ["energetic", "rock", "metal", "fast"],
      chill: ["chill", "ambient", "relax", "lofi"],
      romantic: ["romantic", "love", "jazz", "soul"],
      epic: ["epic", "cinematic", "dramatic"],
    };
    return (moodMap[activeMood] || []).some((k) => tags.includes(k));
  });

  return (
    <>
      <Topbar
        title="Free / Royalty-Free Music"
        subtitle="Independent Creative Commons tracks for background & focus 🌿"
        query={query}
        setQuery={setQuery}
      />

      {/* Hero */}
      <div className="hero-banner" style={{ background: "linear-gradient(135deg, #10b981, #06b6d4 60%, #3b82f6)" }}>
        <div className="hero-content">
          <div className="hero-tag">🌿 Creative Commons</div>
          <h2 className="hero-title">Background & Ambient Music</h2>
          <p className="hero-subtitle">100% free direct streaming powered by Jamendo</p>
          <div className="hero-actions">
            <button
              className="btn-primary"
              onClick={() => tracks[0] && playTrack(tracks[0], tracks)}
              disabled={loading}
            >
              ▶ Play Ambient Selection
            </button>
          </div>
        </div>
      </div>

      {/* Genre Filter */}
      <div className="section-header">
        <h3 className="section-title">🎸 Browse Genres</h3>
      </div>
      <div className="genre-tabs" style={{ marginBottom: 20 }}>
        {JAMENDO_GENRES.map((g) => (
          <button
            key={g.id}
            className={`genre-tab ${activeGenre === g.id ? "active" : ""}`}
            onClick={() => { setActiveGenre(g.id); setQuery(""); }}
          >
            {g.emoji} {g.label}
          </button>
        ))}
      </div>

      {/* Mood Filter */}
      <div className="section-header">
        <h3 className="section-title">🎭 Filter Mood</h3>
      </div>
      <div className="mood-row" style={{ marginBottom: 24 }}>
        {JAMENDO_MOODS.map((m) => (
          <button
            key={m.id}
            className={`mood-chip ${activeMood === m.id ? "active" : ""}`}
            onClick={() => setActiveMood(m.id)}
          >
            {m.emoji} {m.label}
          </button>
        ))}
      </div>

      {/* Track List */}
      <div className="section-header">
        <h3 className="section-title">🎵 Free Tracks</h3>
        <span className="section-link">{filteredTracks.length} available</span>
      </div>

      {loading ? (
        <div className="card" style={{ padding: 16 }}>
          {[...Array(8)].map((_, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
              <div className="skeleton" style={{ width: 24, height: 14, borderRadius: 4 }} />
              <div className="skeleton" style={{ width: 48, height: 48, borderRadius: 8, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div className="skeleton" style={{ width: "60%", height: 14, borderRadius: 4, marginBottom: 6 }} />
                <div className="skeleton" style={{ width: "40%", height: 11, borderRadius: 4 }} />
              </div>
            </div>
          ))}
        </div>
      ) : filteredTracks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🌿</div>
          <div className="empty-state-title">No free tracks found</div>
          <div className="empty-state-sub">Try changing genre or search term</div>
        </div>
      ) : (
        <div className="card" style={{ padding: 8 }}>
          {filteredTracks.map((song, i) => {
            const isPlaying = current?.id === song.id && playing;
            return (
              <div
                key={song.id}
                className={`song-card ${isPlaying ? "playing" : ""}`}
                onClick={() => playTrack(song, filteredTracks)}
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
                <span style={{
                  fontSize: 11, color: "var(--text-muted)", padding: "2px 8px",
                  background: "var(--bg-card)", borderRadius: "var(--radius-full)",
                  border: "1px solid var(--border)", whiteSpace: "nowrap",
                }}>
                  {song.genre}
                </span>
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
