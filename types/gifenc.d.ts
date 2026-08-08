/**
 * Hand-written types for gifenc, which ships no declarations of its own and
 * has no @types package. Covers only the surface we use; the full module also
 * exports prequantize, nearestColor* and snapColorsToPalette.
 */
declare module 'gifenc' {
  export type ColorFormat = 'rgb565' | 'rgb444' | 'rgba4444';

  /** `[r, g, b]`, or `[r, g, b, a]` when quantizing with `rgba4444`. */
  export type Palette = number[][];

  export interface QuantizeOptions {
    format?: ColorFormat;
    /** Snaps palette alpha to 0x00/0xFF, at threshold 127 or the number given. */
    oneBitAlpha?: boolean | number;
    clearAlpha?: boolean;
    clearAlphaThreshold?: number;
    clearAlphaColor?: number;
    useSqrt?: boolean;
  }

  export function quantize(
    rgba: Uint8Array | Uint8ClampedArray,
    maxColors: number,
    options?: QuantizeOptions,
  ): Palette;

  /** Maps each pixel to its nearest palette entry; one byte per pixel. */
  export function applyPalette(
    rgba: Uint8Array | Uint8ClampedArray,
    palette: Palette,
    format?: ColorFormat,
  ): Uint8Array;

  export interface WriteFrameOptions {
    /** Required on the first frame written. */
    palette?: Palette;
    first?: boolean;
    transparent?: boolean;
    transparentIndex?: number;
    /** Milliseconds. Stored as centiseconds, so values are rounded to 10ms. */
    delay?: number;
    /** -1 plays once, 0 loops forever, n repeats n times. Read from frame one. */
    repeat?: number;
    dispose?: number;
  }

  export interface GifEncoderInstance {
    writeFrame(
      index: Uint8Array,
      width: number,
      height: number,
      options?: WriteFrameOptions,
    ): void;
    finish(): void;
    /** Copy of the encoded bytes. */
    bytes(): Uint8Array;
    /** View onto the internal buffer — invalidated by further writes. */
    bytesView(): Uint8Array;
    reset(): void;
  }

  export function GIFEncoder(options?: {
    auto?: boolean;
    initialCapacity?: number;
  }): GifEncoderInstance;
}