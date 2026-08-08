import React from 'react';

interface TrimControlProps {
  id: string;
  label: string;
  value: number;
  /** Largest trim that still leaves at least one pixel in the cell. */
  max: number;
  onChange: (val: number) => void;
}

/**
 * A trim value, adjustable by dragging or by typing. The slider carries the
 * label because it is the control most people reach for; the number field is
 * there for exact values and reads out the current one.
 */
const TrimControl: React.FC<TrimControlProps> = ({
  id,
  label,
  value,
  max,
  onChange,
}) => {
  const clamp = (val: number) => Math.min(Math.max(0, val), Math.max(0, max));

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-2">
        <label
          htmlFor={id}
          className="text-xs font-semibold text-gray-600 uppercase tracking-wider"
        >
          {label}
        </label>
        <div className="relative w-24 shrink-0">
          <input
            id={`${id}-value`}
            type="number"
            inputMode="numeric"
            min={0}
            max={max}
            value={value}
            aria-label={label}
            onChange={(e) => onChange(clamp(parseInt(e.target.value) || 0))}
            className="w-full pl-2.5 pr-7 py-1.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm font-medium"
          />
          <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-500 pointer-events-none">
            px
          </span>
        </div>
      </div>

      <input
        id={id}
        type="range"
        min={0}
        max={Math.max(0, max)}
        step={1}
        value={value}
        disabled={max <= 0}
        onChange={(e) => onChange(clamp(parseInt(e.target.value) || 0))}
        className="w-full h-6 accent-indigo-600 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
      />
    </div>
  );
};

export default TrimControl;