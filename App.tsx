import React, { useState, useEffect } from 'react';
import { Instagram, Linkedin, Github, Mail, Moon, Sun, ArrowUpRight, Lock } from 'lucide-react';

// --- TYPES ---
type Language = 'tr' | 'en';
type Theme = 'dark' | 'light';

interface Project {
  name: string;
  description: string;
  url?: string;
  isPrivate?: boolean;
}

interface SocialLink {
  platform: string;
  url: string;
  icon: React.ElementType;
}

interface NotificationState {
  show: boolean;
  platform: string;
  icon: React.ElementType | null;
  message: string;
}

// --- DICTIONARY ---
const DICTIONARY = {
  tr: {
    projects: "Projeler",
    keeperDesc: "Geliştirme Aşamasında",
    toggleTheme: "Temayı Değiştir",
    toggleLang: "Dili Değiştir",
    redirecting: "Yönlendiriliyor...",
    copied: "Kopyalandı",
    copyEmail: "E-posta Kopyala"
  },
  en: {
    projects: "Projects",
    keeperDesc: "In Development",
    toggleTheme: "Toggle Theme",
    toggleLang: "Switch Language",
    redirecting: "Redirecting...",
    copied: "Copied to clipboard",
    copyEmail: "Copy Email"
  }
};

// --- CUSTOM ICONS ---
// Not: Bu ikonlar "fill" (dolgu) kullanır, stroke değil.
const XIcon = ({ size = 24, className, ...props }: { size?: number | string, className?: string, [key: string]: any }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className} {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const TelegramIcon = ({ size = 24, className, ...props }: { size?: number | string, className?: string, [key: string]: any }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className} {...props}>
    <path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42l10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l-.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15l4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z" />
  </svg>
);

// --- SUB-COMPONENTS ---

const SocialIcon: React.FC<{
  href: string;
  icon: React.ElementType;
  label: string;
  onClick: (e: React.MouseEvent) => void;
}> = ({ href, icon: Icon, label, onClick }) => {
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

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const isPublic = !project.isPrivate;

  return (
    <a
      href={project.url || '#'}
      className={`group relative block w-full rounded-xl transition-all duration-500 outline-none ${!isPublic ? 'cursor-default' : ''}`}
      target={project.url ? "_blank" : undefined}
      rel={project.url ? "noopener noreferrer" : undefined}
      onClick={(e) => !isPublic && e.preventDefault()}
    >
      {/* Glow Layer */}
      <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-r from-neutral-400 to-neutral-600 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-30 dark:group-hover:opacity-25 -z-10" />

      {/* Content Layer */}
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

// --- MAIN COMPONENT ---

export default function App() {
  // State
  const [theme, setTheme] = useState<Theme>('dark');
  const [lang, setLang] = useState<Language>('tr');
  const [time, setTime] = useState<string>("");
  const [mounted, setMounted] = useState(false);
  const [notification, setNotification] = useState<NotificationState>({
    show: false,
    platform: '',
    icon: null,
    message: ''
  });
  
  const t = DICTIONARY[lang];
  const isDark = theme === 'dark';

  // Helper: Render edilen ikon bileşeni
  const NotificationIcon = notification.icon;

  // Colors for badge dynamic styling
  const badgeColor = isDark ? "white" : "black";
  const badgeBg = isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.05)";
  const badgeBorder = isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)";
  const badgeHoverBg = isDark ? "rgba(255, 255, 255, 0.15)" : "rgba(0, 0, 0, 0.1)";

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  const toggleLang = () => setLang(prev => prev === 'tr' ? 'en' : 'tr');

  useEffect(() => {
    setMounted(true);
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('tr-TR', { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const handleSocialClick = (e: React.MouseEvent, platform: string, url: string, Icon: React.ElementType) => {
    e.preventDefault(); 

    const isEmail = platform === 'Email';
    
    setNotification({
      show: true,
      platform: platform,
      icon: Icon,
      message: isEmail ? t.copied : t.redirecting
    });

    if (isEmail) {
      const emailAddress = url.replace('mailto:', '');
      navigator.clipboard.writeText(emailAddress);
      
      setTimeout(() => {
        setNotification(prev => ({ ...prev, show: false }));
      }, 800);
    } else {
      setTimeout(() => {
        window.open(url, '_blank');
        setNotification(prev => ({ ...prev, show: false }));
      }, 2000);
    }
  };

  const socialLinks: SocialLink[] = [
    { platform: 'X', url: 'https://x.com/ardkaratas', icon: XIcon },
    { platform: 'Instagram', url: 'https://www.instagram.com/ardkaratas/', icon: Instagram },
    { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/arda-karata%C5%9F-974782258/', icon: Linkedin },
    { platform: 'Telegram', url: 'https://t.me/ardakrt', icon: TelegramIcon },
    { platform: 'GitHub', url: 'https://github.com/ardakrt', icon: Github },
    { platform: 'Email', url: 'mailto:ardakaratasmail@gmail.com', icon: Mail },
  ];

  const projects: Project[] = [
    {
      name: 'Keeper',
      description: t.keeperDesc,
      url: 'https://keeper.ardakaratas.com.tr',
      isPrivate: false,
    }
  ];

  return (
    <div 
      className={`relative min-h-screen w-full overflow-x-hidden ${isDark ? 'dark' : ''}`}
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* --- STYLES --- */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&subset=latin,latin-ext&display=swap');

        @keyframes blur-in-up {
          0% { opacity: 0; filter: blur(12px); transform: translateY(20px); }
          100% { opacity: 1; filter: blur(0); transform: translateY(0); }
        }
        .animate-blur-in {
          animation: blur-in-up 1.2s cubic-bezier(0.25, 0.4, 0.25, 1) forwards;
        }

        .badge {
          position: fixed; bottom: 1.5rem; right: 1.5rem;
          text-decoration: none; padding: 8px 16px;
          font-size: 0.8rem; font-weight: 500;
          backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
          border-radius: 999px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
          transition: all 0.3s ease; z-index: 50;
          color: ${badgeColor};
          background: ${badgeBg};
          border: 1px solid ${badgeBorder};
        }
        .badge:hover { 
          background: ${badgeHoverBg}; 
          transform: scale(1.05); 
        }
        .badge span {
          width: 25px; height: 25px; position: absolute; top: -12px; right: -2px;
          transform: rotate(-20deg); filter: blur(0.5px); opacity: 0; transition: opacity 0.3s;
        }
        .badge:hover span { opacity: 1; }
        .badge span:before {
          content: ""; position: absolute; width: 1px; height: 100%; left: 12px;
          background: linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.8), transparent);
          animation: rotate 3s linear infinite;
        }
        .badge span:after {
          content: ""; position: absolute; width: 100%; height: 1px; top: 12px;
          background: linear-gradient(to left, transparent, rgba(255, 255, 255, 0.8), transparent);
          animation: rotate 3s linear infinite;
        }
        @keyframes rotate {
          0% { transform: rotate(0deg) scale(0.8); opacity: 0; }
          50% { transform: rotate(180deg) scale(1.2); opacity: 1; }
          100% { transform: rotate(360deg) scale(0.8); opacity: 0; }
        }
      `}</style>

      {/* --- TAILWIND TOAST NOTIFICATION --- */}
      <div 
        className={`
          fixed top-24 right-6 z-[100] 
          flex items-center gap-4 p-4 pr-6 rounded-2xl
          shadow-2xl backdrop-blur-xl border
          transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)]
          ${notification.show ? 'translate-x-0 opacity-100' : 'translate-x-[120%] opacity-0'}

          /* Light Mode Styles */
          bg-white/80 border-gray-200/60 text-gray-900

          /* Dark Mode Styles */
          dark:bg-neutral-900/80 dark:border-white/10 dark:text-white
        `}
      >
        {/* Icon Box */}
        <div className={`
          flex items-center justify-center w-10 h-10 rounded-full shrink-0
          shadow-sm
          bg-gray-100 
          dark:bg-white/10 
        `}>
           {/* DÜZELTME: ClassName yerine 'style' prop'u kullanarak rengi zorluyoruz.
              Bu sayede SVG'nin stroke veya fill kullanması fark etmeksizin renk değişir.
           */}
           {NotificationIcon && (
             <NotificationIcon 
               size={20} 
               style={{ 
                 color: isDark ? '#ffffff' : '#374151' /* Koyu modda beyaz, açıkta koyu gri (gray-700) */
               }}
             />
           )}
        </div>

        {/* Text Content */}
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-wide text-gray-900 dark:text-white">
            {notification.platform}
          </span>
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
            {notification.message}
          </span>
        </div>
      </div>

      {/* Dark Mode Background */}
      <div 
        className={`fixed inset-0 z-0 transition-opacity duration-700 ease-in-out ${isDark ? 'opacity-100' : 'opacity-0'}`} 
        style={{ background: "radial-gradient(ellipse 100% 90% at 50% 0%, rgba(226, 232, 240, 0.15), transparent 80%), #000000" }} 
      />
      
      {/* Light Mode Background */}
      <div 
        className={`fixed inset-0 z-0 transition-opacity duration-700 ease-in-out ${!isDark ? 'opacity-100' : 'opacity-0'}`} 
        style={{ background: "radial-gradient(125% 125% at 50% 10%, #fff 40%, #475569 100%)" }} 
      />

      {/* Top-Left Widget */}
      <div className="absolute top-6 left-6 z-20 animate-in fade-in slide-in-from-top-4 duration-700">
        <span className="text-xs font-medium tracking-wider text-neutral-500 dark:text-neutral-500">
          Ankara, TR • {mounted && time ? time : '--:--:--'}
        </span>
      </div>

      {/* Main Content */}
      <main className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-6 py-12 selection:bg-neutral-500/30 selection:text-inherit">
        
        {/* Top Navigation */}
        <nav className="absolute top-6 right-6 flex items-center gap-4 animate-in fade-in slide-in-from-top-4 duration-700">
          <button onClick={toggleLang} className="text-xs font-medium tracking-widest text-neutral-500 hover:text-black dark:hover:text-white transition-colors">
            {lang === 'tr' ? 'EN' : 'TR'}
          </button>
          <div className="w-px h-3 bg-neutral-300 dark:bg-neutral-800" />
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 transition-colors text-neutral-500 hover:text-black dark:hover:text-white">
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </nav>

        <div className="w-full max-w-lg flex flex-col items-center">
          
          <header className="mb-10 text-center w-full">
            <h1 className="
              text-4xl md:text-5xl font-semibold tracking-tight mb-4 pb-2
              text-transparent bg-clip-text
              animate-blur-in cursor-default
              transition-all duration-700 ease-out
              bg-gradient-to-b from-slate-800 to-slate-600 dark:from-white dark:to-neutral-400 dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]
            ">
              Arda Karataş
            </h1>
            
            <div className="flex items-center justify-center gap-5 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300 fill-mode-backwards opacity-60 hover:opacity-100 transition-opacity duration-500">
              {socialLinks.map((link) => (
                <SocialIcon 
                  key={link.platform}
                  href={link.url}
                  icon={link.icon}
                  label={link.platform}
                  onClick={(e) => handleSocialClick(e, link.platform, link.url, link.icon)}
                />
              ))}
            </div>
          </header>

          <div className="w-12 h-px bg-neutral-300 dark:bg-neutral-800 my-8 opacity-50 animate-in fade-in zoom-in-95 duration-1000 delay-500 fill-mode-backwards" />

          <section className="w-full">
            <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-neutral-900 dark:text-neutral-100 mb-8 text-center opacity-90 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700 fill-mode-backwards">
              {t.projects}
            </h2>
            
            <div className="flex flex-col gap-4">
              {projects.map((project, index) => (
                <div 
                  key={project.name} 
                  className="animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-backwards"
                  style={{ animationDelay: `${900 + (index * 150)}ms` }}
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </section>
        
        </div>
      </main>

      {/* Bottom-Right Badge */}
      <a href="https://github.com/ardakaratas" target="_blank" rel="noopener noreferrer" className="badge">
        v1.0
        <span></span>
      </a>
    </div>
  );
}