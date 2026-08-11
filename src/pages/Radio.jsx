import { useState, useEffect } from "react";
import Topbar from "../components/Topbar";
import { useAudio } from "../AudioContext";
import { fetchJamendoRadios } from "../services/jamendo";

const EXTERNAL_GENRES = ["All", "Pop", "Rock", "Jazz", "Electronic", "Classical", "Hip-Hop", "Country", "R&B", "Latin"];

const FALLBACK_STATIONS = [
  { stationuuid: "f1", name: "BBC Radio 1", country: "GB", tags: "pop,rock", favicon: "", url_resolved: "https://stream.live.vc.bbcmedia.co.uk/bbc_radio_one" },
  { stationuuid: "f2", name: "Jazz FM", country: "US", tags: "jazz", favicon: "", url_resolved: "https://jazzfm.stream.laut.fm/jazzfm" },
  { stationuuid: "f3", name: "KEXP 90.3 FM", country: "US", tags: "indie,alternative", favicon: "", url_resolved: "https://kexp-mp3-128.streamguys1.com/kexp128.mp3" },
  { stationuuid: "f4", name: "Capital FM", country: "GB", tags: "pop,hits", favicon: "", url_resolved: "https://media-ice.musicradio.com/CapitalMP3" },
  { stationuuid: "f5", name: "Radio Paradise", country: "US", tags: "eclectic,rock", favicon: "", url_resolved: "https://stream.radioparadise.com/mp3-128" },
  { stationuuid: "f6", name: "Lofi Beats", country: "US", tags: "lofi,chill", favicon: "", url_resolved: "https://lofi.stream.laut.fm/lofi" },
];

const STATION_EMOJIS = ["🎵", "📻", "🎸", "🎹", "🎺", "🥁", "🎻", "🎤", "🎧", "🌍"];

export default function Radio() {
  const [activeTab, setActiveTab] = useState("jamendo"); // "jamendo" | "world"
  const [jamendoRadios, setJamendoRadios] = useState([]);
  const [worldStations, setWorldStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeGenre, setActiveGenre] = useState("All");
  const [query, setQuery] = useState("");
  const { playTrack, current, playing } = useAudio();

  // Fetch Jamendo radios
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const radios = await fetchJamendoRadios({ limit: 40 });
        setJamendoRadios(radios);
      } catch (err) {
        console.error("Jamendo radio error:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // Fetch world radio stations
  useEffect(() => {
    if (activeTab !== "world") return;
    if (worldStations.length > 0) return; // already loaded
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          "https://de1.api.radio-browser.info/json/stations/topvote/80?has_extended_info=false",
          { headers: { "User-Agent": "MindTheMusic/1.0" } }
        );
        const data = await res.json();
        setWorldStations(data.filter((s) => s.url_resolved));
      } catch {
        setWorldStations(FALLBACK_STATIONS);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [activeTab]);

  const playJamendoStation = (station) => {
    playTrack({
      id: `jamendo-radio-${station.id}`,
      title: station.name,
      artist: "Jamendo Radio • LIVE",
      art: station.image,
      src: station.streamUrl,
      duration: 0,
    });
  };

  const playWorldStation = (station) => {
    playTrack({
      id: station.stationuuid,
      title: station.name,
      artist: `${station.country} • LIVE`,
      art: station.favicon || "",
      src: station.url_resolved,
      duration: 0,
    });
  };

  const filteredWorld = worldStations.filter((s) => {
    const matchQ = !query || s.name.toLowerCase().includes(query.toLowerCase());
    const matchG = activeGenre === "All" || (s.tags || "").toLowerCase().includes(activeGenre.toLowerCase());
    return matchQ && matchG;
  });

  const filteredJamendo = jamendoRadios.filter(
    (r) => !query || r.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <Topbar
        title="Radio"
        subtitle="Live stations from around the world 📻"
        query={query}
        setQuery={setQuery}
      />

      {/* Source Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        <button
          className={`genre-tab ${activeTab === "jamendo" ? "active" : ""}`}
          onClick={() => { setActiveTab("jamendo"); setLoading(false); }}
        >
          🎵 Jamendo Radio
        </button>
        <button
          className={`genre-tab ${activeTab === "world" ? "active" : ""}`}
          onClick={() => { setActiveTab("world"); }}
        >
          🌍 World Radio
        </button>
      </div>

      {/* ── JAMENDO RADIO ── */}
      {activeTab === "jamendo" && (
        <>
          {loading ? (
            <div className="spinner" />
          ) : filteredJamendo.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📻</div>
              <div className="empty-state-title">No Jamendo stations found</div>
              <div className="empty-state-sub">Try clearing your search</div>
            </div>
          ) : (
            <>
              <div className="section-header">
                <h3 className="section-title">🎵 Jamendo Live Stations</h3>
                <span className="section-link">{filteredJamendo.length} stations</span>
              </div>
              <div className="radio-grid">
                {filteredJamendo.map((station, i) => {
                  const isPlaying = current?.id === `jamendo-radio-${station.id}` && playing;
                  return (
                    <div
                      key={station.id}
                      className={`radio-card ${isPlaying ? "playing" : ""}`}
                      onClick={() => playJamendoStation(station)}
                    >
                      <div className="radio-logo-placeholder">
                        {STATION_EMOJIS[i % STATION_EMOJIS.length]}
                      </div>
                      {station.image && (
                        <img
                          className="radio-logo"
                          src={station.image}
                          alt={station.name}
                          style={{ position: "absolute", top: 20, borderRadius: 8, width: 64, height: 64, objectFit: "cover" }}
                          onError={(e) => { e.target.style.display = "none"; }}
                        />
                      )}
                      <div className="radio-name">{station.name}</div>
                      <div className="radio-meta">{station.genre}</div>
                      <div className="live-badge">
                        <span className="live-dot" />
                        {isPlaying ? "Playing" : "Live"}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </>
      )}

      {/* ── WORLD RADIO ── */}
      {activeTab === "world" && (
        <>
          <div className="genre-tabs">
            {EXTERNAL_GENRES.map((g) => (
              <button
                key={g}
                className={`genre-tab ${activeGenre === g ? "active" : ""}`}
                onClick={() => setActiveGenre(g)}
              >
                {g}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="spinner" />
          ) : filteredWorld.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📻</div>
              <div className="empty-state-title">No stations found</div>
              <div className="empty-state-sub">Try a different genre or search</div>
            </div>
          ) : (
            <>
              <div className="section-header">
                <h3 className="section-title">🌍 {activeGenre === "All" ? "Top World Stations" : `${activeGenre} Stations`}</h3>
                <span className="section-link">{filteredWorld.length} stations</span>
              </div>
              <div className="radio-grid">
                {filteredWorld.slice(0, 60).map((station, i) => {
                  const isPlaying = current?.id === station.stationuuid && playing;
                  return (
                    <div
                      key={station.stationuuid}
                      className={`radio-card ${isPlaying ? "playing" : ""}`}
                      onClick={() => playWorldStation(station)}
                    >
                      <div className="radio-logo-placeholder">
                        {STATION_EMOJIS[i % STATION_EMOJIS.length]}
                      </div>
                      {station.favicon && (
                        <img
                          className="radio-logo"
                          src={station.favicon}
                          alt={station.name}
                          style={{ position: "absolute", top: 20, borderRadius: 8, width: 64, height: 64, objectFit: "cover" }}
                          onError={(e) => { e.target.style.display = "none"; }}
                        />
                      )}
                      <div className="radio-name">{station.name}</div>
                      <div className="radio-meta">{station.country}</div>
                      <div className="live-badge">
                        <span className="live-dot" />
                        {isPlaying ? "Playing" : "Live"}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </>
      )}
    </>
  );
}
