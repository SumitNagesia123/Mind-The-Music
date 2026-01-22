export default function ResultCard({ title, description, color }) {
  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${color}, #000)`,
        borderRadius: "24px",
        padding: "28px",
        textAlign: "center",
        boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
      }}
    >
      <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>{title}</h2>
      <p>{description}</p>
      <p style={{ marginTop: "20px", fontSize: "13px", opacity: 0.7 }}>
        🎧 music-vibe
      </p>
    </div>
  );
}
