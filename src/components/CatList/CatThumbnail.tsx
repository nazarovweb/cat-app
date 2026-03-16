interface CatThumbnailProps {
  src: string;
  accentColor: string;
}

export function CatThumbnail({ src, accentColor }: CatThumbnailProps) {
  return (
    <img
      src={src}
      alt="Reaction cat"
      className="cat-thumbnail"
      style={{ borderColor: accentColor }}
    />
  );
}
