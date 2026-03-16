import { useState, useEffect } from 'react';

interface CatImageProps {
  src?: string;
  isLoading: boolean;
}

export function CatImage({ src, isLoading }: CatImageProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [src]);

  return (
    <div className="cat-image-container">
      {(!loaded || isLoading) && (
        <div className="cat-image-placeholder">
          😼 Summoning feline...
        </div>
      )}
      
      {src && (
         <img
          src={src}
          alt="A random cat"
          className={`cat-image ${loaded && !isLoading ? 'loaded' : ''}`}
          onLoad={() => setLoaded(true)}
        />
      )}
    </div>
  );
}
