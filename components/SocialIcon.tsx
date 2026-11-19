import React from 'react';
import type { SocialLink } from '../types';

interface SocialIconProps {
  link: SocialLink;
  variant?: 'icon' | 'pill';
}

export const SocialIcon: React.FC<SocialIconProps> = ({ link, variant = 'icon' }) => {
  const Icon = link.icon;

  if (variant === 'pill') {
    return (
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${link.platform} (${link.handle})`}
        className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.02] px-3.5 py-2.5 transition-all duration-200 hover:border-slate-300 dark:hover:border-neutral-600 hover:bg-white dark:hover:bg-white/[0.05]"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <Icon
            size={16}
            className="shrink-0 text-slate-500 dark:text-neutral-400 group-hover:text-slate-950 dark:group-hover:text-white transition-colors"
          />
          <span className="text-xs font-medium text-slate-800 dark:text-neutral-200 truncate">
            {link.platform}
          </span>
        </div>
        <span className="text-[11px] font-mono text-slate-400 dark:text-neutral-500 group-hover:text-slate-700 dark:group-hover:text-neutral-300 truncate">
          {link.handle}
        </span>
      </a>
    );
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.platform}
      title={`${link.platform} · ${link.handle}`}
      className="group relative flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.03] text-slate-600 dark:text-neutral-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 dark:hover:border-neutral-600 hover:text-slate-950 dark:hover:text-white"
    >
      <Icon size={16} className="transition-transform duration-200 group-hover:scale-110" />
    </a>
  );
};
