import { CatThumbnail } from './CatThumbnail';
import { Cat } from '../../types';
import './CatList.css';

interface CatListProps {
  title: string;
  cats: Cat[];
  accentColor: string;
  onClear: () => void;
}

export function CatList({ title, cats, accentColor, onClear }: CatListProps) {
  return (
    <section className="cat-list-section">
      <div className="cat-list-header">
        <h2 style={{ borderLeftColor: accentColor }}>{title}</h2>
        <button 
          className="btn-clear" 
          onClick={onClear} 
          disabled={cats.length === 0}
        >
          Clear
        </button>
      </div>
      
      <div className="cat-list-container">
        {cats.length === 0 ? (
          <div className="cat-list-empty">
            <em>No cats yet 🐱</em>
          </div>
        ) : (
          <div className="cat-list-grid">
            {cats.map((cat, idx) => (
              <CatThumbnail key={`${cat.id}-${idx}`} src={cat.url} accentColor={accentColor} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
