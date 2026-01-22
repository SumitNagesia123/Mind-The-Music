export default function Header() {
  return (
    <div className="header">
      <input
        className="search"
        placeholder="Search music, artists..."
      />
      <div className="profile">
        <span>Calvin</span>
        <div className="avatar">👤</div>
      </div>
    </div>
  );
}
