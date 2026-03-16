import { Cat } from '../../types';
import { CatImage } from './CatImage';
import { ActionButtons } from './ActionButtons';
import './CatViewer.css';

interface CatViewerProps {
  currentCat: Cat | null;
  likesCount: number;
  dislikesCount: number;
  isLoading: boolean;
  isLiked: boolean;
  isDisliked: boolean;
  onLike: () => void;
  onDislike: () => void;
  onNext: () => void;
}

function CatViewer({ 
  currentCat, 
  isLoading,
  isLiked,
  isDisliked,
  onLike, 
  onDislike, 
  onNext 
}: CatViewerProps) {
  
  return (
    <section className="cat-viewer-section">
      <div className="cat-image-wrapper">
        <CatImage src={currentCat?.url} isLoading={isLoading} />
      </div>
      
      <div className="cat-actions-wrapper">
        <ActionButtons 
          isLiked={isLiked}
          isDisliked={isDisliked}
          isLoading={isLoading}
          onLike={onLike}
          onDislike={onDislike}
          onNext={onNext}
        />
      </div>
    </section>
  );
}

export default CatViewer;
