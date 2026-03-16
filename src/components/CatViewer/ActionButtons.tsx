interface ActionButtonsProps {
  isLiked: boolean;
  isDisliked: boolean;
  isLoading: boolean;
  onLike: () => void;
  onDislike: () => void;
  onNext: () => void;
}

export function ActionButtons({
  isLiked,
  isDisliked,
  isLoading,
  onLike,
  onDislike,
  onNext
}: ActionButtonsProps) {

  return (
    <div className="action-buttons-horizontal">
      <button
        className={`btn btn-like ${isLiked ? 'active' : ''}`}
        onClick={onLike}
        disabled={isDisliked || isLoading}
      >
        👍 Like
      </button>

      <button
        className="btn btn-next"
        onClick={onNext}
        disabled={isLoading}
      >
        ⏭️ Next
      </button>

      <button
        className={`btn btn-dislike ${isDisliked ? 'active' : ''}`}
        onClick={onDislike}
        disabled={isLiked || isLoading}
      >
        💔 Dislike
      </button>
    </div>
  );
}
