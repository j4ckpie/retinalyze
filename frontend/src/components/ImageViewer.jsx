import { useLayoutEffect, useRef, useState } from "react";
import { fitView, panView, zoomView } from "../viewport.js";

const ZOOM_STEP = 1.25;

const sizeOf = (element) => ({ width: element.clientWidth, height: element.clientHeight });

export default function ImageViewer({ image, isDragOver }) {
  const stageRef = useRef(null);
  const [view, setView] = useState(null);
  const [isPanning, setIsPanning] = useState(false);

  useLayoutEffect(() => {
    if (!image) return;
    const stage = stageRef.current;
    setView(fitView(sizeOf(stage), image));

    const observer = new ResizeObserver(() => {
      const size = sizeOf(stage);
      setView((current) => (current.isFitted ? fitView(size, image) : current));
    });
    observer.observe(stage);

    // React attaches wheel listeners as passive, which would block preventDefault.
    const onWheel = (event) => {
      event.preventDefault();
      const box = stage.getBoundingClientRect();
      const factor = event.deltaY < 0 ? ZOOM_STEP : 1 / ZOOM_STEP;
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      setView((current) => zoomView(current, factor, x, y, sizeOf(stage), image));
    };
    stage.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      observer.disconnect();
      stage.removeEventListener("wheel", onWheel);
    };
  }, [image]);

  function zoomAtCenter(factor) {
    const size = sizeOf(stageRef.current);
    setView((current) => zoomView(current, factor, size.width / 2, size.height / 2, size, image));
  }

  function onPointerDown(event) {
    if (!image || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsPanning(true);
  }

  function onPointerMove(event) {
    if (!isPanning) return;
    const { movementX, movementY } = event;
    const size = sizeOf(stageRef.current);
    setView((current) => panView(current, movementX, movementY, size, image));
  }

  const stopPanning = () => setIsPanning(false);
  const stageClass = [image && "has-image", isPanning && "panning", isDragOver && "dragover"]
    .filter(Boolean)
    .join(" ");

  return (
    <section className="viewer" aria-label="Podgląd obrazu">
      <div className="toolbar">
        <span id="image-info" className="muted">
          {image ? `${image.name} (${image.width} × ${image.height} px)` : "Nie wybrano obrazu"}
        </span>
        <div className="zoom">
          <button type="button" aria-label="Pomniejsz" disabled={!image} onClick={() => zoomAtCenter(1 / ZOOM_STEP)}>
            −
          </button>
          <output id="zoom-level">{view ? `${Math.round(view.scale * 100)}%` : "–"}</output>
          <button type="button" aria-label="Powiększ" disabled={!image} onClick={() => zoomAtCenter(ZOOM_STEP)}>
            +
          </button>
          <button type="button" disabled={!image} onClick={() => setView(fitView(sizeOf(stageRef.current), image))}>
            Dopasuj
          </button>
        </div>
      </div>
      <div
        id="stage"
        ref={stageRef}
        className={stageClass}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopPanning}
        onPointerCancel={stopPanning}
      >
        {image && view && (
          <img
            id="main-image"
            src={image.url}
            alt={`Zdjęcie dna oka: ${image.name}`}
            draggable={false}
            style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
          />
        )}
        {!image && (
          <p id="drop-hint">
            Przeciągnij tu zdjęcia dna oka
            <br />
            albo kliknij „Dodaj obrazy”.
          </p>
        )}
      </div>
    </section>
  );
}
