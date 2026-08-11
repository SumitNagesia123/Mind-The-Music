// Jamendo API Service
// Client ID: 163dfcdd
// Docs: https://developer.jamendo.com/v3.0

const CLIENT_ID = "163dfcdd";
const BASE_URL = "https://api.jamendo.com/v3.0";

function buildUrl(endpoint, params = {}) {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.set("client_id", CLIENT_ID);
  url.searchParams.set("format", "json");
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") {
      url.searchParams.set(k, v);
    }
  });
  return url.toString();
}

// Convert Jamendo track → our internal track format
export function jamendoTrackToSong(track) {
  // Jamendo requires `from=app-{client_id}` in the audio URL for streaming
  let audioUrl = track.audio || track.audiodownload || "";
  if (audioUrl) {
    const sep = audioUrl.includes("?") ? "&" : "?";
    if (!audioUrl.includes("from=")) {
      audioUrl += `${sep}from=app-${CLIENT_ID}`;
    }
  }

  return {
    id: track.id,
    title: track.name,
    artist: track.artist_name,
    album: track.album_name || "",
    genre: (track.musicinfo?.tags?.genres || []).join(", ") || (track.tags || "").split(" ").filter(Boolean)[0] || "Music",
    duration: track.duration || 180,
    art: track.image || track.album_image || `https://picsum.photos/seed/${track.id}/300/300`,
    src: audioUrl,
    mood: "Happy",
    jamendoId: track.id,
    releaseDate: track.releasedate,
  };
}

// ── TRACKS ──────────────────────────────────────────────────────────────────

/**
 * Fetch tracks with optional filters
 * @param {object} opts - { limit, tags, search, order, offset }
 */
export async function fetchTracks({ limit = 40, tags = "", search = "", order = "popularity_total", offset = 0 } = {}) {
  const url = buildUrl("/tracks/", {
    limit,
    offset,
    tags,
    search,
    order,
    include: "musicinfo",
    audioformat: "mp31",   // 128kbps MP3 — best browser compat
    imagesize: 300,
  });
  const res = await fetch(url);
  const data = await res.json();
  return (data.results || []).filter((t) => t.audio).map(jamendoTrackToSong);
}

/**
 * Fetch tracks by genre tag
 */
export async function fetchTracksByGenre(genre, limit = 40) {
  return fetchTracks({ tags: genre.toLowerCase(), limit, order: "popularity_total" });
}

/**
 * Search tracks by query
 */
export async function searchTracks(query, limit = 30) {
  return fetchTracks({ search: query, limit, order: "popularity_total" });
}

/**
 * Fetch trending/popular tracks
 */
export async function fetchTrendingTracks(limit = 40) {
  return fetchTracks({ limit, order: "popularity_week" });
}

/**
 * Fetch new releases
 */
export async function fetchNewReleases(limit = 20) {
  return fetchTracks({ limit, order: "releasedate_desc" });
}

// ── ALBUMS ──────────────────────────────────────────────────────────────────

/**
 * Fetch popular albums
 */
export async function fetchAlbums({ limit = 20, order = "popularity_total" } = {}) {
  const url = buildUrl("/albums/", {
    limit,
    order,
    imagesize: 300,
    include: "tracks",
  });
  const res = await fetch(url);
  const data = await res.json();
  return data.results || [];
}

// ── ARTISTS ─────────────────────────────────────────────────────────────────

/**
 * Fetch popular artists
 */
export async function fetchArtists({ limit = 20, order = "popularity_total" } = {}) {
  const url = buildUrl("/artists/", {
    limit,
    order,
    imagesize: 300,
  });
  const res = await fetch(url);
  const data = await res.json();
  return data.results || [];
}

// ── RADIO ────────────────────────────────────────────────────────────────────

/**
 * Fetch Jamendo radio stations
 */
export async function fetchJamendoRadios({ limit = 40 } = {}) {
  const url = buildUrl("/radios/", {
    limit,
    order: "popularity_total",
  });
  const res = await fetch(url);
  const data = await res.json();
  return (data.results || []).map((r) => ({
    id: r.id,
    name: r.dispname || r.name,
    streamUrl: r.stream,
    image: r.image || `https://picsum.photos/seed/radio${r.id}/300/300`,
    genre: r.type || "Mixed",
  }));
}

// ── GENRE LIST ───────────────────────────────────────────────────────────────

export const JAMENDO_GENRES = [
  { id: "all", label: "All", emoji: "🎵" },
  { id: "pop", label: "Pop", emoji: "🎤" },
  { id: "rock", label: "Rock", emoji: "🎸" },
  { id: "electronic", label: "Electronic", emoji: "🎹" },
  { id: "jazz", label: "Jazz", emoji: "🎺" },
  { id: "classical", label: "Classical", emoji: "🎻" },
  { id: "hiphop", label: "Hip-Hop", emoji: "🎧" },
  { id: "ambient", label: "Ambient", emoji: "🌊" },
  { id: "folk", label: "Folk", emoji: "🪕" },
  { id: "metal", label: "Metal", emoji: "🤘" },
  { id: "reggae", label: "Reggae", emoji: "🏝️" },
  { id: "soul", label: "Soul", emoji: "💛" },
];

export const JAMENDO_MOODS = [
  { id: "all", label: "All", emoji: "🎵" },
  { id: "happy", label: "Happy", emoji: "😊" },
  { id: "sad", label: "Sad", emoji: "🌧️" },
  { id: "energetic", label: "Energetic", emoji: "⚡" },
  { id: "chill", label: "Chill", emoji: "😌" },
  { id: "romantic", label: "Romantic", emoji: "💕" },
  { id: "epic", label: "Epic", emoji: "🔥" },
];
