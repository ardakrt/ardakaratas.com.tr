import { LucideIcon } from 'lucide-react';
import { ComponentType } from 'react';

export interface SocialLink {
  platform: string;
  url: string;
  icon: LucideIcon | ComponentType<any>;
}

export interface Project {
  name: string;
  description: string;
  url?: string;
  isPrivate?: boolean;
}