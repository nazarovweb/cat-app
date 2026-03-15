export default function AppHeader({ likesCount, dislikesCount }) {
  return (
    <header className="app-header">
      <h1>🐱 Cat App</h1>
      <div className="app-header-counters">
        <span className="badge badge-like">Liked: {likesCount}</span>
        <span className="badge badge-dislike">Disliked: {dislikesCount}</span>
      </div>
    </header>
  );
}
