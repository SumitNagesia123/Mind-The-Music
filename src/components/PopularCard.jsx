const stations = ["KEXP", "KCRW", "Power 105", "XRAY FM"];

export default function PopularCard({ title }) {
  return (
    <div className="card popular-card">
      <h4>{title}</h4>
      <p>⭐ 4.5</p>
    </div>
  );
}
