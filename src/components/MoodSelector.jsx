const MOODS = [
  { label: "Chill 🌙", value: "chill" },
  { label: "Sad 💔", value: "sad" },
  { label: "Energetic ⚡", value: "energetic" },
  { label: "Romantic 💖", value: "romantic" },
];

export default function MoodSelector({ mood, setMood }) {
  return (
    <div>
      <h3>🎭 Select Mood</h3>

      <div style={wrap}>
        {MOODS.map((m) => (
          <button
            key={m.value}
            onClick={() => setMood(m.value)}
            style={{
              ...btn,
              background: mood === m.value ? "#00cec9" : "#1f1f2e",
            }}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const wrap = {
  display: "flex",
  gap: "12px",
  flexWrap: "wrap",
};

const btn = {
  padding: "10px 16px",
  borderRadius: "20px",
  border: "none",
  color: "white",
};
