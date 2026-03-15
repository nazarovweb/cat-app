export default function ActionButtons({ isLiked, isDisliked, onLike, onDislike, onNext }) {
  return (
    <div className="action-buttons">
      <button
        className={`btn btn-like ${isLiked ? 'active' : ''}`}
        onClick={onLike}
        disabled={isDisliked}
      >
        {isLiked ? '👍 Liked ✓' : '👍 Like'}
      </button>

      <button
        className={`btn btn-dislike ${isDisliked ? 'active' : ''}`}
        onClick={onDislike}
        disabled={isLiked}
      >
        {isDisliked ? '👎 Disliked ✓' : '👎 Dislike'}
      </button>

      <button className="btn btn-next" onClick={onNext}>
        ⏭ Next Cat
      </button>
    </div>
  );
}
