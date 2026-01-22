const songs = [
  { title: "Aye Dil Hai Mushkil", artist: "Arijit Singh", time: "9:52" },
  { title: "Kalank Title Track", artist: "Arijit Singh", time: "8:50" },
  { title: "Naina", artist: "Arijit Singh", time: "7:35" },
  { title: "Samajh", artist: "Niyaz Boril", time: "6:29" },
];

export default function LocalRadio() {
  return (
    <div className="card">
      <h3>Local Radio</h3>

      {songs.map((s) => (
        <div key={s.title} className="song-row">
          <div>
            <strong>{s.title}</strong>
            <p>{s.artist}</p>
          </div>
          <div className="song-right">
            <span>{s.time}</span>
            <button className="play">▶</button>
          </div>
        </div>
      ))}
    </div>
  );
}
