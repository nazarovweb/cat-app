import { useState } from 'react';
import { FAKE_CATS } from './data/fakeCats';
import CatViewer from './components/CatViewer/CatViewer';
import CatList from './components/CatList/CatList';
import './App.css';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedCats, setLikedCats] = useState([]);
  const [dislikedCats, setDislikedCats] = useState([]);

  const currentCat = FAKE_CATS[currentIndex];
  
  const isLiked = likedCats.some(c => c.id === currentCat.id);
  const isDisliked = dislikedCats.some(c => c.id === currentCat.id);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % FAKE_CATS.length);
  };

  const handleLike = () => {
    if (isDisliked) return;
    if (isLiked) {
      setLikedCats(likedCats.filter(c => c.id !== currentCat.id));
    } else {
      setLikedCats([...likedCats, currentCat]);
    }
  };

  const handleDislike = () => {
    if (isLiked) return;
    if (isDisliked) {
      setDislikedCats(dislikedCats.filter(c => c.id !== currentCat.id));
    } else {
      setDislikedCats([...dislikedCats, currentCat]);
    }
  };

  const clearLikes = () => {
    if (likedCats.length > 0 && window.confirm("Clear all liked cats?")) {
      setLikedCats([]);
    }
  };

  const clearDislikes = () => {
    if (dislikedCats.length > 0 && window.confirm("Clear all disliked cats?")) {
      setDislikedCats([]);
    }
  };

  return (
    <div className="app-layout">
      <CatViewer
        currentCat={currentCat}
        isLiked={isLiked}
        isDisliked={isDisliked}
        onNext={handleNext}
        onLike={handleLike}
        onDislike={handleDislike}
        likesCount={likedCats.length}
        dislikesCount={dislikedCats.length}
      />
      
      <div className="lists-container">
        <CatList
          title="Liked Cats"
          cats={likedCats}
          accentColor="var(--color-like)"
          onClear={clearLikes}
        />
        <CatList
          title="Disliked Cats"
          cats={dislikedCats}
          accentColor="var(--color-dislike)"
          onClear={clearDislikes}
        />
      </div>
    </div>
  );
}

export default App;
