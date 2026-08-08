import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { SlicedImage, Translations } from '../types';

interface GifPreviewProps {
  frames: SlicedImage[];
  fps: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  texts: Translations;
}

/**
 * Plays the slices in sequence at the chosen frame rate.
 *
 * Every frame is rendered as its own <img> and toggled with `hidden` rather
 * than swapping one element's src: the browser has already decoded these blob
 * URLs for the thumbnail grid, and reassigning src makes the first cycle
 * flicker while each frame decodes.
 */
const GifPreview: React.FC<GifPreviewProps> = ({
  frames,
  fps,
  isPlaying,
  onTogglePlay,
  texts,
}) => {
  const [current, setCurrent] = useState(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);

  // Keep the index in range when the grid shrinks under us.
  useEffect(() => {
    setCurrent((index) => (frames.length > 0 ? index % frames.length : 0));
  }, [frames.length]);

  useEffect(() => {
    if (!isPlaying || frames.length < 2) return;

    const frameDuration = 1000 / Math.max(1, fps);
    lastTimeRef.current = 0;

    // rAF rather than setInterval: it pauses with the tab and does not build
    // up a backlog of missed ticks.
    const step = (time: number) => {
      if (lastTimeRef.current === 0) lastTimeRef.current = time;

      if (time - lastTimeRef.current >= frameDuration) {
        lastTimeRef.current = time;
        setCurrent((index) => (index + 1) % frames.length);
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [isPlaying, fps, frames.length]);

  if (frames.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-checkerboard rounded-xl border border-gray-200 aspect-square max-h-[280px] relative overflow-hidden">
        {frames.map((frame, index) => (
          <img
            key={frame.id}
            src={frame.url}
            alt=""
            hidden={index !== current}
            className="absolute inset-0 w-full h-full object-contain p-2"
          />
        ))}
      </div>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? texts.pause : texts.play}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          {isPlaying ? texts.pause : texts.play}
        </button>
        <p className="text-xs text-gray-600 font-mono" aria-live="off">
          {current + 1} / {frames.length}
        </p>
      </div>
    </div>
  );
};

export default GifPreview;