import React from 'react';

interface IconProps {
  size?: number | string;
  className?: string;
}

export const GitHubIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .297a12 12 0 0 0-3.794 23.388c.6.111.82-.26.82-.577l-.016-2.234c-3.338.724-4.042-1.61-4.042-1.61-.546-1.388-1.333-1.757-1.333-1.757-1.09-.745.083-.73.083-.73 1.205.085 1.838 1.237 1.838 1.237 1.07 1.835 2.809 1.305 3.494.998.108-.776.418-1.305.762-1.605-2.665-.305-5.466-1.332-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.177 0 0 1.008-.323 3.301 1.23a11.51 11.51 0 0 1 6.01 0c2.291-1.553 3.297-1.23 3.297-1.23.654 1.653.243 2.874.12 3.177.77.84 1.234 1.91 1.234 3.22 0 4.61-2.806 5.624-5.479 5.921.43.372.814 1.103.814 2.223l-.015 3.29c0 .32.216.694.825.576A12 12 0 0 0 12 .297Z"/>
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path fillRule="evenodd" d="M1.78 0h20.44C23.2 0 24 .77 24 1.73v20.54c0 .96-.8 1.73-1.78 1.73H1.78C.8 24 0 23.23 0 22.27V1.73C0 .77.8 0 1.78 0ZM3.56 9h3.56v11.45H3.56ZM5.34 3.32a2.06 2.06 0 1 0 0 4.12 2.06 2.06 0 1 0 0-4.12ZM9.35 9h3.41v1.56h.05c.47-.9 1.63-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35Z"/>
  </svg>
);

export const XIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const TelegramIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42l10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l-.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15l4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z" />
  </svg>
);
