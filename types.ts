import type { ComponentType } from 'react';
import type { LucideIcon } from 'lucide-react';

export type Language = 'tr' | 'en';
export type Theme = 'dark' | 'light';
export type TabId = 'overview' | 'projects';
export type ProjectCategory = 'all' | 'desktop' | 'web-mobile';

export interface LocalizedText {
  tr: string;
  en: string;
}

export interface SocialLink {
  platform: string;
  handle: string;
  url: string;
  icon: LucideIcon | ComponentType<{ size?: number | string; className?: string }>;
}

export interface Project {
  id: string;
  repo?: string;
  name: string;
  tagline: LocalizedText;
  description: LocalizedText;
  status: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>;
  tags: string[];
  url: string;
  featured?: boolean;
  icon: string;
  os?:string[];
  preview: string;
  previewSize: [number, number];
}

export interface CommandItem {
  image?: string;
  id: string;
  label: string;
  hint?: string;
  group: string;
  keywords?: string[];
  external?: boolean;
  icon: ComponentType<{ size?: number | string; className?: string }>;
  action: () => void;
}
