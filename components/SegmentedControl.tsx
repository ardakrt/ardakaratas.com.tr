import React from 'react';

export interface SegmentOption<T extends string> {
  value: T;
  label: React.ReactNode;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: SegmentedControlProps<T>) {
  const activeIndex = options.findIndex((opt) => opt.value === value);
  const safeIndex = activeIndex >= 0 ? activeIndex : 0;

  return (
    <div className={`relative flex items-center p-1 rounded-full bg-neutral-200/70 dark:bg-neutral-900/80 border border-neutral-300/60 dark:border-neutral-800/80 backdrop-blur-md ${className}`}>
      {/* Active sliding background indicator */}
      <div
        className="absolute top-1 bottom-1 rounded-full bg-white dark:bg-neutral-800 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)]"
        style={{
          width: `calc((100% - 0.5rem) / ${options.length})`,
          transform: `translateX(${safeIndex * 100}%)`,
        }}
      />

      {/* Segment Option Buttons */}
      {options.map((opt) => {
        const isActive = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`relative z-10 flex items-center justify-center gap-1.5 px-3 py-1 text-xs font-semibold tracking-wider transition-colors duration-200 text-center select-none ${
              isActive
                ? 'text-black dark:text-white'
                : 'text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
