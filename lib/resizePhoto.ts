// Phone photos are often 4000px+ and several MB. Shrinking them before they
// are stored keeps uploads fast and well inside the browser's storage quota.
const MAX_EDGE_PX = 1600;
const JPEG_QUALITY = 0.82;

/** Rejects for files the browser can't decode (e.g. HEIC outside Safari). */
export const resizePhoto = async (file: File): Promise<Blob> => {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE_PX / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);

  const context = canvas.getContext("2d");

  if (!context) {
    bitmap.close();
    throw new Error("Canvas 2D is not available");
  }

  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Could not encode photo"))),
      "image/jpeg",
      JPEG_QUALITY
    )
  );
};
