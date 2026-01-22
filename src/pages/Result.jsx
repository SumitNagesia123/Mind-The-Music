import { useLocation, useNavigate } from "react-router-dom";
import { vibeRules } from "../data/vibeRules";
import ResultCard from "../components/ResultCard";

export default function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return <button onClick={() => navigate("/")}>Go Back</button>;
  }

  const { genres, mood } = state;

  let bestMatch = vibeRules[0];
  let bestScore = 0;

  vibeRules.forEach((rule) => {
    let score = rule.score[mood] || 0;
    genres.forEach((g) => (score += rule.score[g] || 0));
    if (score > bestScore) {
      bestScore = score;
      bestMatch = rule;
    }
  });

  return (
    <div style={container}>
      <h1>Your Music Personality 🎧</h1>

      <ResultCard
        title={bestMatch.title}
        description={bestMatch.description}
        color={bestMatch.color}
      />

      <button style={secondaryBtn} onClick={() => navigate("/")}>
        Try Again
      </button>
    </div>
  );
}

const container = {
  minHeight: "100vh",
  maxWidth: "420px",
  margin: "0 auto",
  padding: "24px",
  display: "flex",
  flexDirection: "column",
  gap: "24px",
};

const secondaryBtn = {
  padding: "12px",
  borderRadius: "16px",
  border: "none",
  background: "#1f1f2e",
  color: "white",
};
