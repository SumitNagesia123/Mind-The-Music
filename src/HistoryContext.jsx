import { createContext, useState, useEffect, useContext } from "react";

export const HistoryContext = createContext();

export function HistoryProvider({ children }) {
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("mtm_history") || "[]");
    } catch {
      return [];
    }
  });

  const [totalSecondsListened, setTotalSecondsListened] = useState(() => {
    try {
      return Number(localStorage.getItem("mtm_total_seconds") || "0");
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    localStorage.setItem("mtm_history", JSON.stringify(history.slice(0, 100)));
  }, [history]);

  useEffect(() => {
    localStorage.setItem("mtm_total_seconds", totalSecondsListened.toString());
  }, [totalSecondsListened]);

  const addHistory = (track) => {
    if (!track) return;
    setHistory((prev) => {
      // Don't add if identical track played within last 5 seconds
      if (prev.length > 0 && prev[0].id === track.id && Date.now() - (prev[0].playedAt || 0) < 5000) {
        return prev;
      }
      const entry = { ...track, playedAt: Date.now() };
      return [entry, ...prev.filter((t) => t.id !== track.id)].slice(0, 100);
    });
  };

  const incrementListeningTime = (secs = 1) => {
    setTotalSecondsListened((prev) => prev + secs);
  };

  const clearHistory = () => {
    setHistory([]);
    setTotalSecondsListened(0);
    localStorage.removeItem("mtm_history");
    localStorage.removeItem("mtm_total_seconds");
  };

  // Compute top artist from history
  const getTopArtist = () => {
    if (history.length === 0) return "N/A";
    const counts = {};
    for (const t of history) {
      if (t.artist) {
        counts[t.artist] = (counts[t.artist] || 0) + 1;
      }
    }
    let top = "N/A";
    let max = 0;
    for (const artist in counts) {
      if (counts[artist] > max) {
        max = counts[artist];
        top = artist;
      }
    }
    return top;
  };

  return (
    <HistoryContext.Provider
      value={{
        history,
        totalSecondsListened,
        addHistory,
        incrementListeningTime,
        clearHistory,
        getTopArtist,
      }}
    >
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  return useContext(HistoryContext);
}
