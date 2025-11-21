
import React from 'react';
import { Project } from '../types';
import { ArrowUpRight, Lock } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const isPublic = !project.isPrivate;

  return (
    <a
      href={project.url || '#'}
      className={`group relative block w-full rounded-xl transition-all duration-500 outline-none ${
        !isPublic ? 'cursor-default' : ''
      }`}
      target={project.url ? "_blank" : undefined}
      rel={project.url ? "noopener noreferrer" : undefined}
      onClick={(e) => !isPublic && e.preventDefault()}
    >
      {/* 1. The Glow Layer (Behind) - Localized to this card via 'group' */}
      <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-r from-neutral-400 to-neutral-600 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-30 dark:group-hover:opacity-25 -z-10" />

      {/* 2. The Content Layer (Front) */}
      <div className="
        relative h-full w-full rounded-xl border 
        bg-white dark:bg-black 
        px-5 py-4 
        transition-all duration-500
        border-neutral-200 dark:border-neutral-800 group-hover:border-neutral-300 dark:group-hover:border-neutral-700
      ">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-base font-medium tracking-wide transition-colors duration-300 text-neutral-900 dark:text-neutral-100 group-hover:text-black dark:group-hover:text-white">
              {project.name}
            </span>
          </div>
          
          <div className="flex items-center gap-3 text-slate-600 dark:text-neutral-500">
            <span className="text-[10px] uppercase tracking-widest font-light opacity-60 group-hover:opacity-100 transition-opacity duration-300">
              {project.description}
            </span>
            {isPublic ? (
              <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-out text-neutral-600 dark:text-neutral-400" />
            ) : (
              <Lock size={12} className="opacity-40 group-hover:opacity-80 transition-opacity duration-300" />
            )}
          </div>
        </div>
      </div>
    </a>
  );
};
