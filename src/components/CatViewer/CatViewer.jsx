import AppHeader from './AppHeader';
import CatImage from './CatImage';
import ActionButtons from './ActionButtons';
import './CatViewer.css';

export default function CatViewer({
  currentCat,
  isLiked,
  isDisliked,
  onNext,
  onLike,
  onDislike,
  likesCount,
  dislikesCount
}) {
  return (
    <section className="cat-viewer-section">
      <AppHeader likesCount={likesCount} dislikesCount={dislikesCount} />
      <div className="cat-viewer-content">
        <CatImage src={currentCat?.url} />
        <ActionButtons
          isLiked={isLiked}
          isDisliked={isDisliked}
          onLike={onLike}
          onDislike={onDislike}
          onNext={onNext}
        />
      </div>
    </section>
  );
}
