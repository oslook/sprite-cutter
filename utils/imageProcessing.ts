import JSZip from 'jszip';
import FileSaver from 'file-saver';
import { SlicedImage, OutputFormat } from '../types';

/**
 * Cell geometry for a grid. Kept in one place so the preview overlay and the
 * canvas export agree on the same integer pixel values — computing them
 * separately used to drift by a pixel on sheets that do not divide evenly.
 */
export interface SliceGeometry {
  cellWidth: number;
  cellHeight: number;
  outputWidth: number;
  outputHeight: number;
}

export const getSliceGeometry = (
  imageWidth: number,
  imageHeight: number,
  rows: number,
  cols: number,
  trimX: number,
  trimY: number,
): SliceGeometry => {
  const cellWidth = Math.floor(imageWidth / Math.max(1, cols));
  const cellHeight = Math.floor(imageHeight / Math.max(1, rows));
  return {
    cellWidth,
    cellHeight,
    outputWidth: Math.max(0, cellWidth - trimX * 2),
    outputHeight: Math.max(0, cellHeight - trimY * 2),
  };
};

/** Releases the blob URLs held by a batch of slices. */
export const releaseSlices = (images: SlicedImage[]): void => {
  images.forEach((img) => URL.revokeObjectURL(img.url));
};

export const sliceImage = async (
  imageSrc: string,
  rows: number,
  cols: number,
  format: OutputFormat,
  trimX: number = 0,
  trimY: number = 0,
  signal?: AbortSignal,
): Promise<SlicedImage[]> => {
  const img = await loadImage(imageSrc);

  if (!rows || rows < 1 || !cols || cols < 1) return [];

  const { cellWidth, cellHeight, outputWidth, outputHeight } = getSliceGeometry(
    img.width,
    img.height,
    rows,
    cols,
    trimX,
    trimY,
  );

  if (outputWidth <= 0 || outputHeight <= 0) return [];

  const mimeType = format === 'png' ? 'image/png' : 'image/jpeg';
  const ext = format === 'png' ? '.png' : '.jpg';

  // One reusable canvas: allocating 64 of them for a dense grid is wasteful,
  // and toBlob is awaited per cell anyway.
  const canvas = document.createElement('canvas');
  canvas.width = outputWidth;
  canvas.height = outputHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) return [];

  const slices: SlicedImage[] = [];
  let idCounter = 0;

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (signal?.aborted) {
        // Caller moved on; drop what we produced so far rather than leak it.
        releaseSlices(slices);
        return [];
      }

      const id = idCounter++;
      ctx.clearRect(0, 0, outputWidth, outputHeight);

      if (format === 'jpg') {
        // JPEG has no alpha; without this transparent pixels turn black.
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, outputWidth, outputHeight);
      }

      ctx.drawImage(
        img,
        x * cellWidth + trimX,
        y * cellHeight + trimY,
        outputWidth,
        outputHeight,
        0,
        0,
        outputWidth,
        outputHeight,
      );

      const blob = await canvasToBlob(canvas, mimeType);
      if (!blob) continue;

      slices.push({
        id,
        url: URL.createObjectURL(blob),
        blob,
        fileName: `slice_${y}_${x}${ext}`,
      });
    }
  }

  if (signal?.aborted) {
    releaseSlices(slices);
    return [];
  }

  return slices;
};

export const loadImage = (src: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode this image file.'));
    img.src = src;
  });

const canvasToBlob = (
  canvas: HTMLCanvasElement,
  mimeType: string,
): Promise<Blob | null> =>
  new Promise((resolve) => canvas.toBlob(resolve, mimeType, 0.9));

export const downloadAsZip = async (
  images: SlicedImage[],
  zipName: string = 'sprites.zip',
) => {
  const zip = new JSZip();
  const folder = zip.folder('slices');

  if (!folder) return;

  images.forEach((img) => {
    folder.file(img.fileName, img.blob);
  });

  const content = await zip.generateAsync({ type: 'blob' });

  // Handle different export patterns for file-saver
  const save = (FileSaver as any).saveAs || FileSaver;
  save(content, zipName);
};