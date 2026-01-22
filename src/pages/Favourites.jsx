export default function Favourites() {
  return (
    <>
      <h2>❤️ Your Favourite Tracks</h2>
      {["Aye Dil Hai Mushkil", "Naina"].map((t) => (
        <div className="card" key={t}>{t}</div>
      ))}
    </>
  );
}
