export default function CatThumbnail({ src, accentColor }) {
  return (
    <img
      src={src}
      alt="Liked/Disliked cat"
      className="cat-thumbnail"
      style={{ borderColor: accentColor }}
    />
  );
}
