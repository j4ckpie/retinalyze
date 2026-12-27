// Pure zoom and pan calculations.
// view: { scale, x, y, isFitted }, stage and image: { width, height }

const MAX_SCALE = 8;

export function fitView(stage, image) {
  const scale = Math.min(stage.width / image.width, stage.height / image.height);
  return {
    scale,
    x: (stage.width - image.width * scale) / 2,
    y: (stage.height - image.height * scale) / 2,
    isFitted: true,
  };
}

// Zooms while keeping the image point under (x, y) in place.
export function zoomView(view, factor, x, y, stage, image) {
  const fitted = fitView(stage, image);
  const maxScale = Math.max(MAX_SCALE, fitted.scale);
  const scale = Math.min(view.scale * factor, maxScale);
  if (scale <= fitted.scale) return fitted;
  const ratio = scale / view.scale;
  return { scale, x: x - (x - view.x) * ratio, y: y - (y - view.y) * ratio, isFitted: false };
}

// Keeps the centre of the stage over the image, so it cannot get lost.
export function panView(view, dx, dy, stage, image) {
  const clamp = (value, size, half) => Math.min(half, Math.max(half - size, value));
  return {
    scale: view.scale,
    x: clamp(view.x + dx, image.width * view.scale, stage.width / 2),
    y: clamp(view.y + dy, image.height * view.scale, stage.height / 2),
    isFitted: false,
  };
}
