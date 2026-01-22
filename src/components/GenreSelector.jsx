const GENRES = ["Indie", "Pop", "Hip-Hop", "Lo-Fi", "Rock", "EDM", "R&B"];

export default function GenreSelector({ genres, setGenres }) {
  function toggle(g) {
    setGenres(
      genres.includes(g)
        ? genres.filter((x) => x !== g)
        : [...genres, g]
    );
  }

  return (
    <div>
      <h3>🎵 Select Genres</h3>

      <div style={grid}>
        {GENRES.map((g) => (
          <div
            key={g}
            onClick={() => toggle(g)}
            style={{
              ...card,
              background: genres.includes(g) ? "#6c5ce7" : "#1f1f2e",
              transform: genres.includes(g) ? "scale(1.05)" : "scale(1)",
            }}
          >
            {g}
          </div>
        ))}
      </div>
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
  gap: "12px",
};

const card = {
  padding: "14px",
  borderRadius: "16px",
  textAlign: "center",
  cursor: "pointer",
  transition: "all 0.2s ease",
};
