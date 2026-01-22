import { useEffect, useState } from "react";

export default function Radio() {
  const [stations, setStations] = useState([]);

  useEffect(() => {
    fetch("https://de1.api.radio-browser.info/json/stations/topclick/10")
      .then((res) => res.json())
      .then((data) => setStations(data));
  }, []);

  return (
    <>
      <h2>📻 Live Radio Stations</h2>

      {stations.map((s) => (
        <div key={s.stationuuid} className="card">
          <strong>{s.name}</strong>
          <p>{s.country}</p>
        </div>
      ))}
    </>
  );
}
