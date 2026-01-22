import { useContext } from "react";
import { PlayerContext } from "../context/PlayerContext";

export default function AudioPlayer() {
  const { current } = useContext(PlayerContext);
  if (!current) return null;

  return (
    <div className="audio-player">
      <div>
        <strong>{current.title}</strong>
        <p>{current.artist}</p>
      </div>
      <audio controls autoPlay src={current.src} />
    </div>
  );
}

