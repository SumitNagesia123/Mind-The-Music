import { createContext, useState, useEffect, useContext } from "react";
import { DEFAULT_PLAYLISTS } from "./data/playlists";

export const PlaylistsContext = createContext();

const COLOR_OPTIONS = [
  "linear-gradient(135deg, #7c3aed, #a855f7)",
  "linear-gradient(135deg, #f59e0b, #f97316)",
  "linear-gradient(135deg, #4c1d95, #7c3aed)",
  "linear-gradient(135deg, #ef4444, #f97316)",
  "linear-gradient(135deg, #06b6d4, #3b82f6)",
  "linear-gradient(135deg, #ec4899, #a855f7)",
  "linear-gradient(135deg, #10b981, #06b6d4)",
];

export function PlaylistsProvider({ children }) {
  const [playlists, setPlaylists] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("mtm_playlists") || "null");
      if (saved && Array.isArray(saved)) return saved;
      return DEFAULT_PLAYLISTS;
    } catch {
      return DEFAULT_PLAYLISTS;
    }
  });

  const [modalTrack, setModalTrack] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    localStorage.setItem("mtm_playlists", JSON.stringify(playlists));
  }, [playlists]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const createPlaylist = (name, emoji = "🎵", description = "Your custom playlist") => {
    if (!name.trim()) return null;
    const randomColor = COLOR_OPTIONS[Math.floor(Math.random() * COLOR_OPTIONS.length)];
    const newPl = {
      id: `pl-${Date.now()}`,
      name: name.trim(),
      description,
      emoji,
      color: randomColor,
      tracks: [],
    };
    const updated = [...playlists, newPl];
    setPlaylists(updated);
    showToast(`Playlist "${newPl.name}" created!`);
    return newPl;
  };

  const deletePlaylist = (id) => {
    const pl = playlists.find((p) => p.id === id);
    setPlaylists((prev) => prev.filter((p) => p.id !== id));
    if (pl) showToast(`Deleted "${pl.name}"`);
  };

  const addTrackToPlaylist = (playlistId, track) => {
    let added = false;
    let plName = "";
    setPlaylists((prev) =>
      prev.map((p) => {
        if (p.id === playlistId) {
          plName = p.name;
          const exists = p.tracks.some((t) => t.id === track.id);
          if (exists) return p;
          added = true;
          return { ...p, tracks: [...p.tracks, track] };
        }
        return p;
      })
    );
    if (added) {
      showToast(`Added "${track.title}" to ${plName}`);
    }
    return added;
  };

  const removeTrackFromPlaylist = (playlistId, trackId) => {
    let plName = "";
    setPlaylists((prev) =>
      prev.map((p) => {
        if (p.id === playlistId) {
          plName = p.name;
          return { ...p, tracks: p.tracks.filter((t) => t.id !== trackId) };
        }
        return p;
      })
    );
    showToast(`Removed from ${plName}`);
  };

  const isTrackInPlaylist = (playlistId, trackId) => {
    const pl = playlists.find((p) => p.id === playlistId);
    return pl ? pl.tracks.some((t) => t.id === trackId) : false;
  };

  const openPlaylistModal = (track) => setModalTrack(track);
  const closePlaylistModal = () => setModalTrack(null);

  return (
    <PlaylistsContext.Provider
      value={{
        playlists,
        createPlaylist,
        deletePlaylist,
        addTrackToPlaylist,
        removeTrackFromPlaylist,
        isTrackInPlaylist,
        modalTrack,
        openPlaylistModal,
        closePlaylistModal,
        toastMessage,
      }}
    >
      {children}
    </PlaylistsContext.Provider>
  );
}

export function usePlaylists() {
  return useContext(PlaylistsContext);
}
