import Topbar from "../components/Topbar";
import { useFavourites } from "../FavouritesContext";
import { useAudio } from "../AudioContext";
import { usePlaylists } from "../PlaylistsContext";

export default function Favourites() {
  const { favourites, toggleFavourite } = useFavourites();
  const { playTrack, current, playing } = useAudio();
  const { openPlaylistModal } = usePlaylists();

  return (
    <>
      <Topbar title="Favourites" subtitle="Songs you love ❤️" showSearch={false} />

      {favourites.length === 0 ? (
        <div className="fav-empty">
          <div style={{ fontSize: 80, marginBottom: 20 }}>💔</div>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>No favourites yet</h2>
          <p style={{ color: "var(--text-muted)", fontSize: 14 }}>
            Tap the ❤️ on any song in Discover to save it here
          </p>
        </div>
      ) : (
        <>
          {/* Hero */}
          <div
            className="hero-banner"
            style={{ background: "linear-gradient(135deg, #ec4899, #a855f7 60%, #7c3aed)", marginBottom: 24 }}
          >
            <div className="hero-content">
              <div className="hero-tag">❤️ Your Collection</div>
              <h2 className="hero-title">Favourites</h2>
              <p className="hero-subtitle">{favourites.length} songs you love</p>
              <div className="hero-actions">
                <button
                  className="btn-primary"
                  onClick={() => playTrack(favourites[0], favourites)}
                >
                  ▶ Play All
                </button>
              </div>
            </div>
          </div>

          <div className="section-header">
            <h3 className="section-title">❤️ Liked Songs</h3>
            <span className="section-link">{favourites.length} tracks</span>
          </div>

          <div className="card" style={{ padding: 8 }}>
            {favourites.map((song, i) => {
              const isPlaying = current?.id === song.id && playing;
              return (
                <div
                  key={song.id}
                  className={`song-card ${isPlaying ? "playing" : ""}`}
                  onClick={() => playTrack(song, favourites)}
                >
                  <span className="song-rank">
                    {isPlaying ? (
                      <span className="playing-bars">
                        <span /><span /><span />
                      </span>
                    ) : (
                      i + 1
                    )}
                  </span>
                  <img className="song-art" src={song.art} alt={song.title} />
                  <div className="song-info">
                    <div className={`song-title ${isPlaying ? "playing-text" : ""}`}>
                      {song.title}
                    </div>
                    <div className="song-artist">{song.artist}</div>
                  </div>
                  <div className="song-actions" style={{ opacity: 1 }}>
                    <button
                      className="heart-btn"
                      title="Add to Playlist"
                      onClick={(e) => {
                        e.stopPropagation();
                        openPlaylistModal(song);
                      }}
                    >
                      ➕
                    </button>
                    <button
                      className="heart-btn liked"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavourite(song);
                      }}
                    >
                      ❤️
                    </button>
                  </div>
                  <span className="song-duration">
                    {Math.floor(song.duration / 60)}:{String(song.duration % 60).padStart(2, "0")}
                  </span>
                </div>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}
