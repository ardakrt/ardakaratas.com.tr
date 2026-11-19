import React from 'react';

export interface SegmentOption<T extends string> {
  value: T;
  label: React.ReactNode;
  ariaLabel?: string;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  size?: 'sm' | 'md';
  equalWidth?: boolean;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  className = '',
  size = 'sm',
  equalWidth = true,
}: SegmentedControlProps<T>) {
  const activeIndex = Math.max(
    0,
    options.findIndex((opt) => opt.value === value)
  );

  const paddingClass = size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3.5 py-1.5 text-xs';

  return (
    <div
      role="tablist"
      className={`relative inline-grid items-center p-1 rounded-full bg-slate-200/75 dark:bg-neutral-900/90 border border-slate-300/60 dark:border-white/[0.08] backdrop-blur-md ${className}`}
      style={{
        gridTemplateColumns: equalWidth
          ? `repeat(${options.length}, minmax(0, 1fr))`
          : `repeat(${options.length}, auto)`,
      }}
    >
      {equalWidth && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-full bg-white dark:bg-neutral-800 shadow-sm border border-slate-200/60 dark:border-white/[0.06] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            width: `calc((100% - 0.5rem) / ${options.length})`,
            transform: `translateX(${activeIndex * 100}%)`,
          }}
        />
      )}

      {options.map((opt) => {
        const isActive = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-label={opt.ariaLabel}
            aria-selected={isActive}
            onClick={() => onChange(opt.value)}
            className={`relative z-10 flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-medium tracking-wide transition-colors duration-200 select-none cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-slate-400 dark:focus-visible:ring-white/40 ${paddingClass} ${
              !equalWidth && isActive
                ? 'bg-white dark:bg-neutral-800 shadow-sm'
                : ''
            } ${
              isActive
                ? 'text-slate-950 dark:text-white'
                : 'text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-neutral-200'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
