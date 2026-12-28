import { PHOTO_MAX_BYTES } from "@/lib/talent";

const MAX_SIDE = 1600;

/* redraws the photo as a smaller JPEG in the browser; this also drops the location and other metadata.
   null when the browser cannot read the file (e.g. HEIC outside Safari) */
export async function shrinkPhoto(file: File): Promise<Blob | null> {
  try {
    const image = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, MAX_SIDE / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    const context = canvas.getContext("2d");
    if (!context) return null;
    // transparent PNGs would turn black
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    image.close();
    for (const quality of [0.82, 0.6]) {
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
      if (blob && blob.size <= PHOTO_MAX_BYTES) return blob;
    }
  } catch {
    // reported by the form
  }
  return null;
}
