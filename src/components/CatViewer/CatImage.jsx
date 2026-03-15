import { useState, useEffect } from 'react';

export default function CatImage({ src }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [src]);

  return (
    <div className="cat-image-container">
      {!loaded && <div className="cat-image-placeholder">Waiting for Cat...</div>}
      {src && (
        <img
          src={src}
          alt="A random cat"
          className={`cat-image ${loaded ? 'loaded' : ''}`}
          onLoad={() => setLoaded(true)}
        />
      )}
    </div>
  );
}
