import React, { useRef, useState } from 'react';
import { ArrowUpRight, Lock, Star } from 'lucide-react';
import type { Language, Project } from '../types';

interface ProjectCardProps {
  project: Project;
  lang: Language;
  stars?: number;
  compact?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  lang,
  stars,
  compact = false,
}) => {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 });
  const isPublic = !project.isPrivate;

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <a
      ref={cardRef}
      href={project.url || '#'}
      target={isPublic ? '_blank' : undefined}
      rel={isPublic ? 'noopener noreferrer' : undefined}
      onClick={(e) => !isPublic && e.preventDefault()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 dark:border-neutral-800/90 bg-white/85 dark:bg-neutral-950/75 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 dark:hover:border-neutral-600 hover:shadow-[0_12px_36px_-16px_rgba(15,23,42,0.18)] dark:hover:shadow-[0_12px_36px_-16px_rgba(255,255,255,0.1)] outline-none ${
        compact ? 'p-5' : 'p-5 sm:p-6'
      } ${!isPublic ? 'cursor-default' : ''}`}
    >
      {/* Subtle mouse-following spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(280px circle at ${spotlight.x}px ${spotlight.y}px, rgba(255, 255, 255, 0.06), transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-base font-semibold tracking-tight text-slate-900 dark:text-white group-hover:text-black dark:group-hover:text-white transition-colors">
                {project.name}
              </h3>
              <span className="inline-flex items-center rounded-full border border-slate-200 dark:border-white/[0.08] bg-slate-100/80 dark:bg-white/[0.04] px-2 py-0.5 text-[10px] font-mono text-slate-600 dark:text-neutral-400">
                {project.status[lang]}
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-slate-500 dark:text-neutral-400">
              {project.tagline[lang]}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {typeof stars === 'number' && stars > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] font-mono text-amber-600 dark:text-amber-400">
                <Star size={11} className="fill-current" />
                {stars}
              </span>
            )}
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 dark:border-white/[0.08] text-slate-400 dark:text-neutral-500 transition-all duration-200 group-hover:border-slate-300 dark:group-hover:border-neutral-600 group-hover:bg-slate-100 dark:group-hover:bg-white/[0.08] group-hover:text-slate-900 dark:group-hover:text-white">
              {isPublic ? (
                <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              ) : (
                <Lock size={12} />
              )}
            </span>
          </div>
        </div>

        <p className="mt-3 text-[13px] leading-relaxed text-slate-600 dark:text-neutral-400">
          {project.description[lang]}
        </p>
      </div>

      <div className="relative z-10 mt-4 pt-3.5 border-t border-slate-100 dark:border-white/[0.05] flex flex-wrap items-center gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-slate-100 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/[0.06] px-2 py-0.5 text-[11px] font-mono text-slate-600 dark:text-neutral-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
  );
};
