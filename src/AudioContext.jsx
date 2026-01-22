import { createContext, useRef, useState } from "react";

export const AudioContext = createContext();

export function AudioProvider({ children }) {
  const audioRef = useRef(new Audio());
  const [current, setCurrent] = useState(null);
  const [playing, setPlaying] = useState(false);

  const playTrack = (track) => {
    if (current?.src !== track.src) {
      audioRef.current.src = track.src;
    }

    audioRef.current.play();
    setCurrent(track);
    setPlaying(true);
  };

  const togglePlay = () => {
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play();
      setPlaying(true);
    }
  };

  return (
    <AudioContext.Provider
      value={{ playTrack, togglePlay, current, playing }}
    >
      {children}
    </AudioContext.Provider>
  );
}
