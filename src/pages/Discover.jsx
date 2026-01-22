import { useState } from "react";
import Topbar from "../components/Topbar";
import PopularCard from "../components/PopularCard";
import RadioList from "../components/RadioList";
import RecommendGrid from "../components/RecommendGrid";

export default function Discover() {
  const [query, setQuery] = useState("");

  return (
    <>
      <Topbar query={query} setQuery={setQuery} />

      <div className="banner">
        <h2>Mind the Music</h2>
        <p>Discover new radio & vibes</p>
      </div>

      <section>
        <h3>Popular</h3>
        <div className="popular-row">
          {["KEXP", "KCRW", "Power 105", "XRAY FM"]
            .filter((r) =>
              r.toLowerCase().includes(query.toLowerCase())
            )
            .map((r) => (
              <PopularCard key={r} title={r} />
            ))}
        </div>
      </section>

      <section className="two-col">
        <RadioList query={query} />
        <RecommendGrid query={query} />
      </section>
    </>
  );
}

