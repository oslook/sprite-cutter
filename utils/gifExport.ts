import { GIFEncoder, quantize, applyPalette } from 'gifenc';
import FileSaver from 'file-saver';
import { getSliceGeometry, loadImage } from './imageProcessing';

/**
 * Highest frame rate we offer. GIF stores frame delays in centiseconds, and
 * most browsers clamp anything under 20ms to 100ms, so promising more than
 * this would be a lie the format cannot keep.
 */
export const MAX_FPS = 50;

export interface GifEncodeOptions {
  imageSrc: string;
  rows: number;
  cols: number;
  trimX: number;
  trimY: number;
  fps: number;
  loop: boolean;
  signal?: AbortSignal;
  onProgress?: (done: number, total: number) => void;
}

const abortError = () => new DOMException('Aborted', 'AbortError');

/**
 * Encodes the grid cells of an image into a single animated GIF, in the same
 * row-major order sliceImage() produces so the animation matches the numbered
 * frames on screen.
 *
 * Cells are cut fresh from the source rather than reusing the exported slices:
 * those only survive as encoded blobs, and the JPG path flattens alpha onto
 * white, which would cost us GIF's transparency.
 *
 * Frames are encoded one at a time so only a single ImageData is ever live —
 * collecting them all up front costs ~8MB for a 6x5 sheet of 256px cells, and
 * far more for the dense grids the app allows.
 */
export const encodeGif = async ({
  imageSrc,
  rows,
  cols,
  trimX,
  trimY,
  fps,
  loop,
  signal,
  onProgress,
}: GifEncodeOptions): Promise<Blob> => {
  if (signal?.aborted) throw abortError();

  const img = await loadImage(imageSrc);

  const { cellWidth, cellHeight, outputWidth, outputHeight } = getSliceGeometry(
    img.width,
    img.height,
    rows,
    cols,
    trimX,
    trimY,
  );

  if (outputWidth <= 0 || outputHeight <= 0) {
    throw new Error('Trim values leave no image left to animate.');
  }

  const canvas = document.createElement('canvas');
  canvas.width = outputWidth;
  canvas.height = outputHeight;
  // Every frame is read straight back out again, which is the case this hint
  // exists for.
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Could not create a canvas to encode the GIF.');

  const gif = GIFEncoder();
  const delay = Math.round(1000 / Math.min(Math.max(fps, 1), MAX_FPS));
  const total = rows * cols;
  let done = 0;

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (signal?.aborted) throw abortError();

      // No white fill here, unlike the JPG slice path — alpha has to survive
      // as far as quantize() for the transparent index to exist.
      ctx.clearRect(0, 0, outputWidth, outputHeight);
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

      const { data } = ctx.getImageData(0, 0, outputWidth, outputHeight);
      const palette = quantize(data, 256, {
        format: 'rgba4444',
        oneBitAlpha: true,
      });
      const index = applyPalette(data, palette, 'rgba4444');

      // oneBitAlpha snaps palette alpha to 0x00 or 0xFF, so a fully
      // transparent entry is exact. Opaque frames simply have none.
      const transparentIndex = palette.findIndex((color) => color[3] === 0);

      gif.writeFrame(index, outputWidth, outputHeight, {
        palette,
        delay,
        transparent: transparentIndex !== -1,
        transparentIndex: transparentIndex === -1 ? 0 : transparentIndex,
        // Clear back to the background between frames, otherwise the previous
        // frame shows through wherever this one is transparent.
        dispose: 2,
        // Read from the first frame only.
        ...(done === 0 ? { repeat: loop ? 0 : -1 } : {}),
      });

      done++;
      onProgress?.(done, total);

      // Yield so the progress indicator can paint; quantize is a few ms per
      // frame but a dense grid would otherwise lock the tab for seconds.
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }

  if (signal?.aborted) throw abortError();

  gif.finish();
  return new Blob([gif.bytes()], { type: 'image/gif' });
};

export const downloadGif = (blob: Blob, fileName: string): void => {
  // Same interop dance as downloadAsZip: file-saver's export shape differs
  // between bundlers.
  const save = (FileSaver as any).saveAs || FileSaver;
  save(blob, fileName);
};