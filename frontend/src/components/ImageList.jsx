export default function ImageList({ images, selected, onSelect }) {
  return (
    <nav aria-label="Wgrane obrazy">
      <h2>Obrazy</h2>
      {images.length === 0 && <p className="muted">Brak obrazów.</p>}
      <ul id="image-list">
        {images.map((image) => (
          <li key={image.url}>
            <button
              type="button"
              title={image.name}
              aria-current={image === selected}
              onClick={() => onSelect(image)}
            >
              <img src={image.url} alt="" />
              <span>{image.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
