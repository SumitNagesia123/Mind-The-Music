const items = [
  "Music",
  "Sports",
  "News",
  "Movies",
  "Chef",
  "Podcasts",
  "BBC",
  "Charity",
];

export default function Recommended() {
  return (
    <div className="card">
      <h3>Recommended for You</h3>
      <div className="recommend-grid">
        {items.map((i) => (
          <div key={i} className="recommend-card">
            {i}
          </div>
        ))}
      </div>
    </div>
  );
}
