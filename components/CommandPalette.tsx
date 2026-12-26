import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, CornerDownLeft, Search, X } from 'lucide-react';
import type { CommandItem, Language } from '../types';

export interface CommandPaletteLabels {
  placeholder: string;
  emptyText: string;
  close: string;
  closeHint: string;
  clear: string;
  navigate: string;
  select: string;
  results: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: CommandItem[];
  lang: Language;
  labels: CommandPaletteLabels;
}

interface GroupedItems {
  group: string;
  entries: Array<{ item: CommandItem; flatIndex: number }>;
}

const Kbd: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-slate-200 dark:border-white/[0.12] bg-slate-100/80 dark:bg-white/[0.05] px-1.5 text-[10px] font-mono text-slate-600 dark:text-neutral-300">
    {children}
  </kbd>
);

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  items,
  lang,
  labels,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const locale = lang === 'tr' ? 'tr-TR' : 'en-US';

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase(locale);
    if (!q) return items;
    return items.filter((item) => {
      const fields = [item.label, item.group, item.hint ?? '', ...(item.keywords ?? [])];
      return fields.some((field) => field.toLocaleLowerCase(locale).includes(q));
    });
  }, [items, locale, query]);

  const grouped = useMemo<GroupedItems[]>(() => {
    const groups: GroupedItems[] = [];
    const indexByGroup = new Map<string, number>();

    filtered.forEach((item, flatIndex) => {
      const existingIdx = indexByGroup.get(item.group);
      if (existingIdx === undefined) {
        indexByGroup.set(item.group, groups.length);
        groups.push({ group: item.group, entries: [{ item, flatIndex }] });
      } else {
        groups[existingIdx].entries.push({ item, flatIndex });
      }
    });

    return groups;
  }, [filtered]);

  useEffect(() => {
    if (open) {
      const trigger = document.activeElement;
      const oldOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      setQuery('');
      setSelectedIndex(0);
      const timer = window.setTimeout(() => inputRef.current?.focus(), 10);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = oldOverflow;
        if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
      };
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    itemRefs.current[selectedIndex]?.scrollIntoView({ block: 'nearest' });
  }, [open, selectedIndex, filtered]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 dark:bg-black/75 backdrop-blur-md px-4 pt-[12vh] sm:pt-[14vh]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={labels.placeholder}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200/90 dark:border-white/[0.12] bg-white/95 dark:bg-neutral-950/95 shadow-[0_24px_80px_-16px_rgba(0,0,0,0.65)] backdrop-blur-2xl animate-command-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-slate-200/80 dark:border-white/[0.08] px-4 py-3.5">
          <Search size={16} className="shrink-0 text-slate-400 dark:text-neutral-500" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.placeholder}
            aria-label={labels.placeholder}
            className="min-w-0 w-full bg-transparent text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-neutral-500 outline-none"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label={labels.clear}
              className="rounded-md p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.07] hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X size={14} />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={labels.close}
            className="shrink-0 rounded-md border border-slate-200 dark:border-white/[0.1] bg-slate-100/80 dark:bg-white/[0.04] px-2 py-0.5 text-[10px] font-mono text-slate-500 dark:text-neutral-400 hover:border-slate-300 dark:hover:border-white/25 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">ESC</span>
            <X className="sm:hidden" size={16} />
          </button>
        </div>

        {/* Results List */}
        <div className="custom-scrollbar max-h-[min(23rem,58vh)] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2.5 py-12 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.03] text-slate-400 dark:text-neutral-500">
                <Search size={16} />
              </span>
              <p className="text-xs text-slate-500 dark:text-neutral-400">{labels.emptyText}</p>
            </div>
          ) : (
            <div className="space-y-3 py-1">
              {grouped.map((section) => (
                <div key={section.group} role="group" aria-label={section.group}>
                  <div className="px-3 pb-1 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400 dark:text-neutral-500">
                    {section.group}
                  </div>
                  <div className="space-y-0.5">
                    {section.entries.map(({ item, flatIndex }) => {
                      const Icon = item.icon;
                      const isSelected = flatIndex === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          ref={(el) => {
                            itemRefs.current[flatIndex] = el;
                          }}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(flatIndex)}
                          onClick={() => {
                            item.action();
                            onClose();
                          }}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-slate-100/95 dark:bg-white/[0.08] text-slate-950 dark:text-white ring-1 ring-slate-200/90 dark:ring-white/[0.08]'
                              : 'text-slate-700 dark:text-neutral-300 hover:bg-slate-100/60 dark:hover:bg-white/[0.04]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                isSelected
                                  ? 'border-slate-300 dark:border-white/25 bg-white dark:bg-white/[0.1] text-slate-950 dark:text-white'
                                  : 'border-slate-200/90 dark:border-white/[0.08] bg-slate-50/90 dark:bg-white/[0.03] text-slate-500 dark:text-neutral-400'
                              }`}
                            >
                              <Icon size={14} />
                            </span>
                            <div className="min-w-0">
                              <div className="text-[13px] font-medium truncate">{item.label}</div>
                              {item.hint && (
                                <div className="text-[11px] font-mono text-slate-400 dark:text-neutral-500 truncate">
                                  {item.hint}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {isSelected ? (
                              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 dark:border-white/[0.14] bg-white dark:bg-white/[0.06] text-slate-800 dark:text-white">
                                <CornerDownLeft size={12} />
                              </span>
                            ) : (
                              item.external && (
                                <ArrowUpRight
                                  size={13}
                                  className="text-slate-400 dark:text-neutral-600"
                                />
                              )
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 dark:border-white/[0.08] bg-slate-50/60 dark:bg-white/[0.015] px-4 py-2.5 text-[11px] text-slate-500 dark:text-neutral-500">
          <div className="hidden sm:flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-flex items-center gap-0.5">
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd>
              </span>
              <span>{labels.navigate}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Kbd>↵</Kbd>
              <span>{labels.select}</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Kbd>ESC</Kbd>
              <span>{labels.closeHint}</span>
            </span>
          </div>

          <span className="font-mono text-[10px] text-slate-400 dark:text-neutral-500">
            {filtered.length} {labels.results}
          </span>
        </div>
      </div>
    </div>
  );
};
