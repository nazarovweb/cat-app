interface AppHeaderProps {
  likesCount: number;
  dislikesCount: number;
}

export function AppHeader({ likesCount, dislikesCount }: AppHeaderProps) {
  return (
    <header className="app-header">
      <h1>🐱 Cat App</h1>
      <div className="app-header-counters">
        <div className="badge badge-like">
          👍 Liked: {likesCount}
        </div>
        <div className="badge badge-dislike">
          👎 Disliked: {dislikesCount}
        </div>
      </div>
    </header>
  );
}
