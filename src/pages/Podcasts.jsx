import { useState, useEffect } from "react";
import Topbar from "../components/Topbar";
import { useAudio } from "../AudioContext";

const CATEGORIES = ["All", "Technology", "Comedy", "True Crime", "News", "Health", "Science", "Business", "Sports"];

const FALLBACK_PODCASTS = [
  { collectionId: 1, collectionName: "Lex Fridman Podcast", artistName: "Lex Fridman", artworkUrl100: "https://picsum.photos/seed/lexfridman/300/300", primaryGenreName: "Technology" },
  { collectionId: 2, collectionName: "The Joe Rogan Experience", artistName: "Joe Rogan", artworkUrl100: "https://picsum.photos/seed/joerogan/300/300", primaryGenreName: "Comedy" },
  { collectionId: 3, collectionName: "Serial", artistName: "This American Life", artworkUrl100: "https://picsum.photos/seed/serialpod/300/300", primaryGenreName: "True Crime" },
  { collectionId: 4, collectionName: "TED Talks Daily", artistName: "TED", artworkUrl100: "https://picsum.photos/seed/tedtalks/300/300", primaryGenreName: "Technology" },
  { collectionId: 5, collectionName: "Stuff You Should Know", artistName: "iHeartPodcasts", artworkUrl100: "https://picsum.photos/seed/stuffyoushouldknow/300/300", primaryGenreName: "Science" },
  { collectionId: 6, collectionName: "NPR News Now", artistName: "NPR", artworkUrl100: "https://picsum.photos/seed/nprnews/300/300", primaryGenreName: "News" },
];

export default function Podcasts() {
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const { playTrack, current, playing } = useAudio();

  useEffect(() => {
    const fetchPodcasts = async () => {
      setLoading(true);
      try {
        const term = activeCategory === "All" ? "top+podcasts" : activeCategory;
        const res = await fetch(
          `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=podcast&limit=40`
        );
        const data = await res.json();
        if (data.results?.length) {
          setPodcasts(data.results);
        } else {
          setPodcasts(FALLBACK_PODCASTS);
        }
      } catch {
        setPodcasts(FALLBACK_PODCASTS);
      } finally {
        setLoading(false);
      }
    };
    fetchPodcasts();
  }, [activeCategory]);

  const handlePlayPodcast = (podcast) => {
    const artUrl = (podcast.artworkUrl100 || "")
      .replace("100x100bb", "300x300bb")
      .replace("100x100", "300x300");

    playTrack({
      id: `podcast-${podcast.collectionId}`,
      title: podcast.collectionName,
      artist: `${podcast.artistName} • Podcast`,
      art: artUrl || `https://picsum.photos/seed/podcast${podcast.collectionId}/300/300`,
      src: podcast.previewUrl || null,
      sourceType: "spotify",
      duration: 1800,
    });
  };

  const filtered = podcasts.filter(
    (p) =>
      !query ||
      (p.collectionName || "").toLowerCase().includes(query.toLowerCase()) ||
      (p.artistName || "").toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <Topbar
        title="Podcasts"
        subtitle="Stories, conversations & ideas 🎙️"
        query={query}
        setQuery={setQuery}
      />

      {/* Category tabs */}
      <div className="genre-tabs" style={{ marginBottom: 24 }}>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`genre-tab ${activeCategory === c ? "active" : ""}`}
            onClick={() => setActiveCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="spinner" />
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🎙️</div>
          <div className="empty-state-title">No podcasts found</div>
          <div className="empty-state-sub">Try a different category or search</div>
        </div>
      ) : (
        <>
          <div className="section-header">
            <h3 className="section-title">
              {activeCategory === "All" ? "🎙️ Popular Podcasts" : `🎙️ ${activeCategory}`}
            </h3>
            <span className="section-link">{filtered.length} shows</span>
          </div>
          <div className="podcast-grid">
            {filtered.map((p) => {
              const isPlaying = current?.id === `podcast-${p.collectionId}` && playing;
              return (
                <div
                  key={p.collectionId}
                  className={`podcast-card ${isPlaying ? "playing" : ""}`}
                  onClick={() => handlePlayPodcast(p)}
                >
                  {p.artworkUrl100 ? (
                    <img
                      className="podcast-art"
                      src={p.artworkUrl100.replace("100x100bb", "300x300bb").replace("100x100", "300x300")}
                      alt={p.collectionName}
                      onError={(e) => {
                        e.target.src = `https://picsum.photos/seed/podcast${p.collectionId}/300/300`;
                      }}
                    />
                  ) : (
                    <div className="podcast-art-placeholder">🎙️</div>
                  )}
                  <div className="podcast-name">{p.collectionName}</div>
                  <div className="podcast-publisher">{p.artistName}</div>
                  {p.primaryGenreName && (
                    <div
                      style={{
                        marginTop: 6,
                        display: "inline-block",
                        fontSize: 11,
                        color: "var(--accent-light)",
                        background: "rgba(124,58,237,0.1)",
                        borderRadius: "var(--radius-full)",
                        padding: "2px 10px",
                        border: "1px solid rgba(124,58,237,0.2)",
                      }}
                    >
                      {p.primaryGenreName}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}
