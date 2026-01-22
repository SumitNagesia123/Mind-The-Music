import { useContext } from "react";
import { AudioContext } from "../AudioContext";

const songs = [
  {
    title: "Midnight City",
    artist: "M83",
    time: "3:44",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    time: "3:20",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    title: "Heat Waves",
    artist: "Glass Animals",
    time: "3:58",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
];

export default function RadioList({ query }) {
  const { playTrack } = useContext(AudioContext);

  const filtered = songs.filter(
    (s) =>
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.artist.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="card">
      <h3>Local Radio</h3>

      {filtered.map((s) => (
        <div key={s.title} className="radio-row">
          <div>
            <strong>{s.title}</strong>
            <p>{s.artist}</p>
          </div>

          <span>{s.time}</span>
          <button
            className="play-btn"
            onClick={() => playTrack(s)}
          >
            ▶
          </button>
        </div>
      ))}
    </div>
  );
}


