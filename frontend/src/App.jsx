import { useEffect, useState } from "react";
import ImageList from "./components/ImageList.jsx";
import ImageViewer from "./components/ImageViewer.jsx";
import { loadImages } from "./loadImages.js";

function loadErrorText(names) {
  if (names.length === 0) return "";
  const text = `Nie udało się otworzyć: ${names.join(", ")}.`;
  // Most browsers cannot decode TIFF; it has to be converted by the backend.
  return names.some((name) => /\.tiff?$/i.test(name))
    ? `${text} Przeglądarka może nie obsługiwać formatu TIFF. Użyj na razie JPG lub PNG.`
    : text;
}

export default function App() {
  const [images, setImages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);

  async function addFiles(files) {
    const { loaded, failed } = await loadImages(files);
    setImages((previous) => [...previous, ...loaded]);
    setError(loadErrorText(failed));
    if (loaded.length > 0) setSelected(loaded[0]);
  }

  // Handled on the whole window, so a missed drop does not navigate away.
  useEffect(() => {
    const onDragOver = (event) => {
      event.preventDefault();
      setIsDragOver(true);
    };
    const onDragLeave = (event) => {
      if (!event.relatedTarget) setIsDragOver(false);
    };
    const onDrop = (event) => {
      event.preventDefault();
      setIsDragOver(false);
      addFiles([...event.dataTransfer.files]);
    };
    window.addEventListener("dragover", onDragOver);
    window.addEventListener("dragleave", onDragLeave);
    window.addEventListener("drop", onDrop);
    return () => {
      window.removeEventListener("dragover", onDragOver);
      window.removeEventListener("dragleave", onDragLeave);
      window.removeEventListener("drop", onDrop);
    };
  }, []);

  function onFileInput(event) {
    addFiles([...event.target.files]);
    event.target.value = ""; // allows picking the same file again
  }

  return (
    <>
      <header>
        <h1>Retinalyze</h1>
        <label className="button primary">
          Dodaj obrazy
          <input id="file-input" type="file" accept="image/*" multiple onChange={onFileInput} />
        </label>
      </header>

      {error && <p id="message" role="alert">{error}</p>}

      <main>
        <ImageList images={images} selected={selected} onSelect={setSelected} />
        {/* The key resets zoom and position when another image is selected. */}
        <ImageViewer key={selected?.url} image={selected} isDragOver={isDragOver} />
        <aside>
          <h2>Analiza</h2>
          <p className="muted">
            Jeszcze niepodłączona. Na razie można tylko wgrywać i oglądać obrazy.
          </p>
        </aside>
      </main>
    </>
  );
}
