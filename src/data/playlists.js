// Default playlists — tracks start empty so users add songs via Discover
// (Static SONGS data has picsum art but non-playable iTunes preview URLs)

export const DEFAULT_PLAYLISTS = [
  {
    id: "pl-1",
    name: "Morning Vibes",
    description: "Start your day right",
    emoji: "☀️",
    color: "linear-gradient(135deg, #f59e0b, #f97316)",
    tracks: [],
  },
  {
    id: "pl-2",
    name: "Late Night Drive",
    description: "Cruise under the stars",
    emoji: "🌙",
    color: "linear-gradient(135deg, #4c1d95, #7c3aed)",
    tracks: [],
  },
  {
    id: "pl-3",
    name: "Workout Beast",
    description: "Push your limits",
    emoji: "💪",
    color: "linear-gradient(135deg, #ef4444, #f97316)",
    tracks: [],
  },
  {
    id: "pl-4",
    name: "Chill Zone",
    description: "Relax and unwind",
    emoji: "🌊",
    color: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    tracks: [],
  },
  {
    id: "pl-5",
    name: "K-Pop Hits",
    description: "Best of Korean pop",
    emoji: "⭐",
    color: "linear-gradient(135deg, #ec4899, #a855f7)",
    tracks: [],
  },
];
