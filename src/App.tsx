import { useState, useEffect } from 'react';
import { Cat } from './types';
import CatViewer from './components/CatViewer/CatViewer';
import { CatList } from './components/CatList/CatList';
import ShaderBackground from './components/ui/shader-background';
import './App.css';
import { Lightbulb, X } from 'lucide-react';

function App() {
  const [currentCat, setCurrentCat] = useState<Cat | null>(null);
  const [likedCats, setLikedCats] = useState<Cat[]>([]);
  const [dislikedCats, setDislikedCats] = useState<Cat[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showHelp, setShowHelp] = useState(false);

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedLikes = localStorage.getItem('catApp_likedCats');
    const savedDislikes = localStorage.getItem('catApp_dislikedCats');
    const hasSeenHelp = localStorage.getItem('catApp_hasSeenHelp');
    
    if (savedLikes) setLikedCats(JSON.parse(savedLikes));
    if (savedDislikes) setDislikedCats(JSON.parse(savedDislikes));
    if (!hasSeenHelp) setShowHelp(true);
  }, []);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('catApp_likedCats', JSON.stringify(likedCats));
  }, [likedCats]);

  useEffect(() => {
    localStorage.setItem('catApp_dislikedCats', JSON.stringify(dislikedCats));
  }, [dislikedCats]);

  const fetchCat = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://api.thecatapi.com/v1/images/search');
      const data = await response.json();
      if (data && data.length > 0) {
        setCurrentCat({
          id: data[0].id,
          url: data[0].url,
          width: data[0].width,
          height: data[0].height
        });
      }
    } catch (error) {
      console.error("Failed to fetch cat image:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCat();
  }, []);

  const handleLike = () => {
    if (currentCat && !likedCats.some(cat => cat.id === currentCat.id)) {
      setLikedCats(prev => [currentCat, ...prev]);
    }
  };

  const handleDislike = () => {
    if (currentCat && !dislikedCats.some(cat => cat.id === currentCat.id)) {
      setDislikedCats(prev => [currentCat, ...prev]);
    }
  };

  const clearLikes = () => {
    if (window.confirm('Are you sure you want to clear your liked cats?')) {
      setLikedCats([]);
    }
  };

  const clearDislikes = () => {
    if (window.confirm('Are you sure you want to clear your disliked cats?')) {
      setDislikedCats([]);
    }
  };

  const dismissHelp = () => {
    setShowHelp(false);
    localStorage.setItem('catApp_hasSeenHelp', 'true');
  };

  const toggleHelp = () => {
    setShowHelp(prev => !prev);
  };

  return (
    <div className="app-100vh-layout">
      {/* Aurora Wave Background Layer */}
      <ShaderBackground />

      {/* Main Container - 100vh limit */}
      <div className="app-content-container">
        <div className="app-header">
          <h1>🐱 Cat App</h1>
          <div className="help-section">
            <button className="help-btn" onClick={toggleHelp} title="How to use">
              <Lightbulb size={24} />
            </button>
            {showHelp && (
              <div className="help-tooltip">
                <div className="help-tooltip-header">
                  <h3>How to play!</h3>
                  <button className="close-help-btn" onClick={dismissHelp}><X size={18} /></button>
                </div>
                <ul className="help-tooltip-list">
                  <li><strong>👍 Like</strong> to save a cat.</li>
                  <li><strong>💔 Dislike</strong> to skip and hide.</li>
                  <li><strong>⏭️ Next</strong> to see a new cat.</li>
                  <li>View your collections on the right!</li>
                </ul>
              </div>
            )}
          </div>
        </div>
        <div className="main-split-container">
          {/* Left Column: Cat Image & Actions */}
          <div className="left-column">
            <CatViewer
              currentCat={currentCat}
              onLike={handleLike}
              onDislike={handleDislike}
              onNext={fetchCat}
              likesCount={likedCats.length}
              dislikesCount={dislikedCats.length}
              isLoading={isLoading}
              isLiked={likedCats.some(cat => cat.id === currentCat?.id)}
              isDisliked={dislikedCats.some(cat => cat.id === currentCat?.id)}
            />
          </div>

          {/* Right Column: Scrollable Lists */}
          <div className="right-column">
            <CatList
              title="Liked Cats 😺"
              cats={likedCats}
              accentColor="#27ae60"
              onClear={clearLikes}
            />
            <CatList
              title="Disliked Cats 🙀"
              cats={dislikedCats}
              accentColor="#e74c3c"
              onClear={clearDislikes}
            />
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
