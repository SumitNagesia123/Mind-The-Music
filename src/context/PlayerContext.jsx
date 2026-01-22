import { createContext, useState } from "react";

export const PlayerContext = createContext();

export function PlayerProvider({ children }) {
  const [current, setCurrent] = useState(null);

  return (
    <PlayerContext.Provider value={{ current, setCurrent }}>
      {children}
    </PlayerContext.Provider>
  );
}
