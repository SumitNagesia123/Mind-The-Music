const items = [
  "Chill Vibes",
  "Late Night",
  "Indie Pop",
  "Lo-Fi Beats",
];

export default function RecommendGrid({ query }) {
  const filtered = items.filter((i) =>
    i.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="card">
      <h3>Recommended for You</h3>

      <div className="recommend-grid">
        {filtered.map((i) => (
          <div key={i} className="recommend-card">
            {i}
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p>No matches</p>}
    </div>
  );
}
