import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import PopularCard from "../components/PopularCard";
import RadioList from "../components/RadioList";
import RecommendGrid from "../components/RecommendGrid";

export default function Home() {
  return (
    <>
      {/* Banner */}
      <div
        style={{
          background: "linear-gradient(90deg, #6c5ce7, #9b59b6)",
          color: "white",
          padding: 26,
          borderRadius: 16,
          marginBottom: 28,
        }}
      >
        <h2 style={{ fontSize: 22 }}>mind the musics</h2>
        <p style={{ opacity: 0.9 }}>Discover new radio & vibes</p>
      </div>

      {/* Popular */}
      <h3 style={{ marginBottom: 12 }}>Popular</h3>
      <div className="popular-grid">
        {["KEXP", "KCRW", "Power 105", "XRAY FM"].map((s) => (
          <div key={s} className="popular-card">
            <strong>{s}</strong>
            <p>⭐ 4.5</p>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="two-column">
        {/* Local Radio */}
        <div className="card">
          <h3 style={{ marginBottom: 12 }}>Local Radio</h3>

          {[
            ["Aye Dil Hai Mushkil", "Arijit Singh", "9:52"],
            ["Kalank Title Track", "Arijit Singh", "8:50"],
            ["Naina", "Arijit Singh", "7:35"],
            ["Samajh", "Niyaz Boril", "6:29"],
          ].map(([title, artist, time]) => (
            <div className="radio-row" key={title}>
              <div className="radio-info">
                <strong>{title}</strong>
                <p>{artist}</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 13 }}>{time}</span>
                <button className="play-btn">▶</button>
              </div>
            </div>
          ))}
        </div>

        {/* Recommended */}
        <div className="card">
          <h3 style={{ marginBottom: 12 }}>Recommended for You</h3>

          <div className="recommend-grid">
            <div className="recommend-card">🎵 Music</div>
            <div className="recommend-card">🏀 Sports</div>
            <div className="recommend-card">📰 News</div>
            <div className="recommend-card">🎬 Movies</div>
            <div className="recommend-card">🍳 Chef</div>
            <div className="recommend-card">🎙 Podcasts</div>
            <div className="recommend-card">📺 BBC</div>
            <div className="recommend-card">❤️ Charity</div>
          </div>
        </div>
      </div>
    </>
  );
}
