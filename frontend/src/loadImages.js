function readImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const probe = new Image();
    probe.onload = () =>
      resolve({ name: file.name, url, width: probe.naturalWidth, height: probe.naturalHeight });
    probe.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(file.name));
    };
    probe.src = url;
  });
}

// Returns the decoded images and the names of files the browser could not open.
export async function loadImages(files) {
  const results = await Promise.allSettled(files.map(readImage));
  return {
    loaded: results.filter((r) => r.status === "fulfilled").map((r) => r.value),
    failed: results.filter((r) => r.status === "rejected").map((r) => r.reason.message),
  };
}
