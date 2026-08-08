import React, { useState, useEffect } from 'react';
import { Instagram, Linkedin, Github, Mail, Moon, Sun, ArrowUpRight, Lock, Star, CheckCircle2 } from 'lucide-react';
import { SegmentedControl } from './components/SegmentedControl';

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

// --- DICTIONARY ---
const DICTIONARY = {
  tr: {
    projects: "Projeler",
    contact: "İletişim",
    completed: "Tamamlandı",
    inDevelopment: "Geliştirme Aşamasında",
    copiedEmail: "E-posta adresi kopyalandı!",
    emailLabel: "E-posta",
    quickConnect: "Hızlı İletişim Kanalları",
    toggleTheme: "Temayı Değiştir",
    toggleLang: "Dili Değiştir"
  },
  en: {
    projects: "Projects",
    contact: "Contact",
    completed: "Completed",
    inDevelopment: "In Development",
    copiedEmail: "Email address copied to clipboard!",
    emailLabel: "Email",
    quickConnect: "Quick Contact Channels",
    toggleTheme: "Toggle Theme",
    toggleLang: "Switch Language"
  }
};

// --- CUSTOM ICONS ---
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
}> = ({ href, icon: Icon, label }) => {
  return (
    <a
      href={href}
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
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'tr';
    const saved = localStorage.getItem('user_lang');
    if (saved === 'tr' || saved === 'en') return saved as Language;

    const browserLangs = [
      navigator.language,
      ...(navigator.languages || [])
    ].filter(Boolean);

    for (const l of browserLangs) {
      const lower = l.toLowerCase();
      if (lower.startsWith('tr')) return 'tr';
    }
    return 'tr';
  });
  
  const [version, setVersion] = useState<string>("v1.0.0");
  const [stars, setStars] = useState<number | null>(null);
  const [copiedToast, setCopiedToast] = useState(false);
  const [activeTab, setActiveTab] = useState<'projects' | 'contact'>('projects');
  
  const t = DICTIONARY[lang];
  const isDark = theme === 'dark';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('ardakaratasmail@gmail.com');
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2500);
  };

  // Colors for badge dynamic styling
  const badgeColor = isDark ? "white" : "black";
  const badgeBg = isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.05)";
  const badgeBorder = isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)";
  const badgeHoverBg = isDark ? "rgba(255, 255, 255, 0.15)" : "rgba(0, 0, 0, 0.1)";

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  const toggleLang = () => setLang(prev => {
    const next = prev === 'tr' ? 'en' : 'tr';
    localStorage.setItem('user_lang', next);
    return next;
  });

  useEffect(() => {
    // GitHub API: Son sürüm / etiketi çek
    fetch('https://api.github.com/repos/ardakrt/ardakaratas.com.tr/releases/latest')
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.tag_name) {
          setVersion(data.tag_name.startsWith('v') ? data.tag_name : `v${data.tag_name}`);
        } else {
          fetch('https://api.github.com/repos/ardakrt/ardakaratas.com.tr/tags')
            .then(res => res.ok ? res.json() : null)
            .then(tags => {
              if (tags && tags.length > 0 && tags[0].name) {
                const tagName = tags[0].name;
                setVersion(tagName.startsWith('v') ? tagName : `v${tagName}`);
              }
            })
            .catch(() => {});
        }
      })
      .catch(() => {});

    // GitHub API: Repo yıldız sayısını çek
    fetch('https://api.github.com/repos/ardakrt/ardakaratas.com.tr')
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && typeof data.stargazers_count === 'number') {
          setStars(data.stargazers_count);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const socialLinks: SocialLink[] = [
    { platform: 'X', url: 'https://x.com/ardkaratas', icon: XIcon },
    { platform: 'Instagram', url: 'https://www.instagram.com/ardkaratas/', icon: Instagram },
    { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/arda-karata%C5%9F-974782258/', icon: Linkedin },
    { platform: 'Telegram', url: 'https://t.me/ardakrt', icon: TelegramIcon },
    { platform: 'GitHub', url: 'https://github.com/ardakrt', icon: Github },
  ];

  const projects: Project[] = [
    {
      name: 'Keeper',
      description: t.completed,
      url: 'https://github.com/ardakrt/keepermobil',
      isPrivate: false,
    },
    {
      name: 'strmly-player',
      description: t.inDevelopment,
      url: 'https://github.com/ardakrt/strmly-player',
      isPrivate: false,
    },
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
          display: inline-flex; align-items: center; gap: 6px;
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
        .badge span.sparkle {
          width: 25px; height: 25px; position: absolute; top: -12px; right: -2px;
          transform: rotate(-20deg); filter: blur(0.5px); opacity: 0; transition: opacity 0.3s;
          pointer-events: none;
        }
        .badge:hover span.sparkle { opacity: 1; }
        .badge span.sparkle:before {
          content: ""; position: absolute; width: 1px; height: 100%; left: 12px;
          background: linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.8), transparent);
          animation: rotate 3s linear infinite;
        }
        .badge span.sparkle:after {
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

      {/* Main Content */}
      <main className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-6 py-12 selection:bg-neutral-500/30 selection:text-inherit">
        
        {/* Top Navigation */}
        <nav className="absolute top-6 right-6 flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-700">
          <SegmentedControl<Language>
            options={[
              { value: 'tr', label: 'TR' },
              { value: 'en', label: 'EN' },
            ]}
            value={lang}
            onChange={(val) => {
              setLang(val);
              localStorage.setItem('user_lang', val);
            }}
          />
          <SegmentedControl<Theme>
            options={[
              { value: 'light', label: <Sun size={13} /> },
              { value: 'dark', label: <Moon size={13} /> },
            ]}
            value={theme}
            onChange={(val) => setTheme(val)}
          />
        </nav>

        <div className="w-full max-w-lg flex flex-col items-center">
          
          <header className="mb-10 text-center w-full flex flex-col items-center">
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
                />
              ))}
            </div>
          </header>

          <div className="w-12 h-px bg-neutral-300 dark:bg-neutral-800 my-8 opacity-50 animate-in fade-in zoom-in-95 duration-1000 delay-500 fill-mode-backwards" />

          <section className="w-full">
            {/* Section Switcher: PROJELER | İLETİŞİM */}
            <div className="flex justify-center mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700 fill-mode-backwards">
              <SegmentedControl<'projects' | 'contact'>
                options={[
                  { value: 'projects', label: t.projects },
                  { value: 'contact', label: t.contact },
                ]}
                value={activeTab}
                onChange={(val) => setActiveTab(val)}
              />
            </div>

            {/* Tab Content */}
            {activeTab === 'projects' ? (
              <div className="flex flex-col gap-4">
                {projects.map((project, index) => (
                  <div 
                    key={project.name} 
                    className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-backwards"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <ProjectCard project={project} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="animate-in fade-in duration-500">
                {/* Minimalist Single-Line Contact Card inside Border */}
                <div className="group relative w-full rounded-xl border bg-white dark:bg-black px-5 py-4 border-neutral-200 dark:border-neutral-800 transition-all duration-300 hover:border-neutral-300 dark:hover:border-neutral-700">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-mono font-medium text-neutral-900 dark:text-neutral-100 selection:bg-neutral-500/30">
                      ardakaratasmail@gmail.com
                    </span>

                    <div className="flex items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="font-semibold text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-white transition-colors flex items-center gap-1 cursor-pointer outline-none"
                      >
                        {copiedToast ? (
                          <span className="text-emerald-500 dark:text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 size={13} />
                            {lang === 'tr' ? 'Kopyalandı' : 'Copied'}
                          </span>
                        ) : (
                          <span>{lang === 'tr' ? 'Kopyala' : 'Copy'}</span>
                        )}
                      </button>

                      <div className="w-px h-3 bg-neutral-300 dark:bg-neutral-800" />

                      <a
                        href="mailto:ardakaratasmail@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-white transition-colors flex items-center gap-1"
                        title={lang === 'tr' ? 'E-posta Gönder' : 'Send Mail'}
                      >
                        <span>{lang === 'tr' ? 'Gönder' : 'Send'}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        
        </div>
      </main>

      {/* Bottom-Right Badge */}
      <a 
        href="https://github.com/ardakrt/ardakaratas.com.tr" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="badge group"
        title="View on GitHub"
      >
        <Star size={14} className="fill-amber-400 text-amber-400 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
        {stars !== null && stars > 0 && <span className="opacity-80">{stars}</span>}
        <span>{version}</span>
        <span className="sparkle"></span>
      </a>

      {/* Toast Notification for Email Copy */}
      <div 
        className={`
          fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] 
          flex items-center gap-2.5 px-4 py-2 rounded-full
          shadow-2xl backdrop-blur-xl border
          transition-all duration-300 ease-out
          ${copiedToast ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'}
          bg-neutral-900/90 border-neutral-700 text-white text-xs font-medium
          dark:bg-white/90 dark:border-neutral-200 dark:text-black
        `}
      >
        <CheckCircle2 size={15} className="text-emerald-400 dark:text-emerald-600" />
        <span>{t.copiedEmail}</span>
      </div>
    </div>
  );
}