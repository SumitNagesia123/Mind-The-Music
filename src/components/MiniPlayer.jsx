import { useContext } from "react";
import { AudioContext } from "../AudioContext";

export default function MiniPlayer() {
  const { current, playing, togglePlay } = useContext(AudioContext);

  if (!current) return null;

  return (
    <div className="mini-player">
      <div>
        <strong>{current.title}</strong>
        <p>{current.artist}</p>
      </div>

      <button onClick={togglePlay}>
        {playing ? "⏸" : "▶"}
      </button>
    </div>
  );
}
