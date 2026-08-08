import React from 'react';
import { LucideIcon } from 'lucide-react';

interface SocialIconProps {
  href: string;
  icon: LucideIcon | React.ComponentType<any>;
  label: string;
  onClick?: (e: React.MouseEvent) => void;
}

export const SocialIcon: React.FC<SocialIconProps> = ({ href, icon: Icon, label, onClick }) => {
  return (
    <a
      href={href}
      onClick={onClick}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-white/10 transition-all duration-300 ease-out"
    >
      <Icon 
        size={18} 
        className="text-neutral-500 dark:text-neutral-500 group-hover:text-black dark:group-hover:text-white group-hover:scale-110 transition-all duration-300 ease-out" 
        strokeWidth={1.5}
      />
    </a>
  );
};