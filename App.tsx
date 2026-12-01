import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Command,
  Copy,
  FolderGit2,
  Globe,
  LayoutGrid,
  Link2,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import { CommandPalette } from './components/CommandPalette';
import { ProjectCard } from './components/ProjectCard';
import { SegmentedControl } from './components/SegmentedControl';
import { SocialIcon } from './components/SocialIcon';
import {
  DICTIONARY,
  PROFILE,
  PROJECTS,
  SOCIAL_LINKS,
} from './data/portfolio';
import type { CommandItem, Language, ProjectCategory, TabId, Theme } from './types';

function detectInitialLang(): Language {
  if (typeof window === 'undefined') return 'tr';
  const saved = localStorage.getItem('user_lang');
  if (saved === 'tr' || saved === 'en') return saved;

  const langs = [navigator.language, ...(navigator.languages || [])].filter(Boolean);
  return langs.some((l) => l.toLowerCase().startsWith('tr')) ? 'tr' : 'en';
}

function detectInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const saved = localStorage.getItem('user_theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(detectInitialTheme);
  const [lang, setLang] = useState<Language>(detectInitialLang);
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [commandOpen, setCommandOpen] = useState(false);

  const [repoStars, setRepoStars] = useState<Record<string, number>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedEmailInline, setCopiedEmailInline] = useState(false);

  const t = DICTIONARY[lang];

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('user_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('user_lang', lang);
    window.document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    let active = true;

    fetch('https://api.github.com/users/ardakrt/repos?per_page=100')
      .then((res) => (res.ok ? res.json() : null))
      .then((repos) => {
        if (!active || !Array.isArray(repos)) return;
        const starsMap: Record<string, number> = {};
        for (const repo of repos) {
          if (repo?.full_name && typeof repo.stargazers_count === 'number') {
            starsMap[repo.full_name] = repo.stargazers_count;
          }
        }
        setRepoStars(starsMap);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopiedEmailInline(true);
    showToast(t.copiedEmailToast);
    window.setTimeout(() => setCopiedEmailInline(false), 2000);
  }, [showToast, t.copiedEmailToast]);

  const handleCopyLink = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.url).catch(() => {});
    showToast(t.copiedLinkToast);
  }, [showToast, t.copiedLinkToast]);

  const filteredProjects = useMemo(() => {
    if (category === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === category);
  }, [category]);

  const commandItems = useMemo<CommandItem[]>(() => {
    return [
      {
        id: 'copy-email',
        label: t.copyEmail,
        hint: PROFILE.email,
        group: t.quickActions,
        keywords: ['mail', 'email', 'eposta', 'kopyala', 'copy'],
        icon: Copy,
        action: handleCopyEmail,
      },
      {
        id: 'copy-link',
        label: t.copyLink,
        hint: PROFILE.domain,
        group: t.quickActions,
        keywords: ['url', 'link', 'bağlantı', 'share', 'paylaş'],
        icon: Link2,
        action: handleCopyLink,
      },
      {
        id: 'tab-overview',
        label: t.overview,
        group: t.commandNavigation,
        keywords: ['home', 'ana sayfa', 'overview', 'genel bakış'],
        icon: LayoutGrid,
        action: () => setActiveTab('overview'),
      },
      {
        id: 'tab-projects',
        label: t.projects,
        group: t.commandNavigation,
        keywords: ['projects', 'projeler', 'work'],
        icon: FolderGit2,
        action: () => setActiveTab('projects'),
      },
      {
        id: 'tab-contact',
        label: t.contact,
        group: t.commandNavigation,
        keywords: ['contact', 'iletişim', 'card', 'kartvizit'],
        icon: Mail,
        action: () => setActiveTab('contact'),
      },
      ...PROJECTS.map((proj) => ({
        id: `proj-${proj.id}`,
        label: proj.name,
        hint: proj.tagline[lang],
        group: t.projects,
        keywords: proj.tags,
        external: true,
        icon: proj.repo ? FolderGit2 : Globe,
        action: () => window.open(proj.url, '_blank', 'noopener,noreferrer'),
      })),
      {
        id: 'toggle-theme',
        label: theme === 'dark' ? t.switchToLight : t.switchToDark,
        group: t.commandPreferences,
        keywords: ['theme', 'tema', 'dark', 'light', 'koyu', 'açık', 'mode'],
        icon: theme === 'dark' ? Sun : Moon,
        action: () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
      },
      {
        id: 'toggle-lang',
        label: t.switchLanguage,
        group: t.commandPreferences,
        keywords: ['language', 'dil', 'english', 'türkçe', 'ingilizce', 'tr', 'en'],
        icon: Globe,
        action: () => setLang((prev) => (prev === 'tr' ? 'en' : 'tr')),
      },
      ...SOCIAL_LINKS.map((link) => ({
        id: `social-${link.platform}`,
        label: link.platform,
        hint: link.handle,
        group: t.commandSocials,
        external: true,
        icon: link.icon,
        action: () => window.open(link.url, '_blank', 'noopener,noreferrer'),
      })),
    ];
  }, [handleCopyEmail, handleCopyLink, lang, t, theme]);

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-white dark:bg-black text-black dark:text-white transition-colors duration-300 selection:bg-neutral-500/30 selection:text-inherit">
      {/* Dark Mode Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ease-in-out dark:opacity-100 opacity-0"
        style={{
          background:
            'radial-gradient(ellipse 100% 90% at 50% 0%, rgba(226, 232, 240, 0.15), transparent 80%), #000000',
        }}
      />

      {/* Light Mode Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ease-in-out dark:opacity-0 opacity-100"
        style={{
          background: 'radial-gradient(125% 125% at 50% 10%, #fff 40%, #475569 100%)',
        }}
      />

      {/* Top Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-4xl items-center justify-end gap-3 px-5 pt-6 sm:px-8">
        <nav className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label={t.quickActions}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-300/60 dark:border-white/[0.08] bg-white/80 dark:bg-neutral-900/90 px-2.5 py-1.5 text-[11px] font-mono text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-neutral-600 transition-colors cursor-pointer"
          >
            <Command size={11} />
            <span>K</span>
          </button>

          <SegmentedControl<Language>
            options={[
              { value: 'tr', label: 'TR' },
              { value: 'en', label: 'EN' },
            ]}
            value={lang}
            onChange={setLang}
          />

          <SegmentedControl<Theme>
            options={[
              { value: 'light', label: <Sun size={13} aria-hidden="true" />, ariaLabel: t.lightModeLabel },
              { value: 'dark', label: <Moon size={13} aria-hidden="true" />, ariaLabel: t.darkModeLabel },
            ]}
            value={theme}
            onChange={setTheme}
          />
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 pt-10 pb-7 sm:px-8 sm:pt-14">
        {/* Hero / Identity */}
        <section className="animate-blur-in">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-slate-950 via-slate-800 to-slate-600 dark:from-white dark:via-neutral-100 dark:to-neutral-400">
            {PROFILE.name}
          </h1>

          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-neutral-400">
            {PROFILE.bio[lang]}
          </p>

          {/* Primary Digital Card Actions + Socials */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 px-4 py-2 text-xs font-medium transition-all duration-200 hover:bg-slate-800 dark:hover:bg-neutral-200 cursor-pointer shadow-sm"
            >
              {copiedEmailInline ? <CheckCircle2 size={14} /> : <Copy size={14} />}
              <span>{copiedEmailInline ? t.copied : t.copyEmail}</span>
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300/90 dark:border-white/[0.12] bg-white/85 dark:bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-700 dark:text-neutral-200 transition-all duration-200 hover:border-slate-400 dark:hover:border-neutral-500 hover:text-slate-950 dark:hover:text-white"
            >
              <Mail size={14} />
              <span>{t.sendMail}</span>
            </a>

            <div className="flex items-center gap-2 sm:ml-auto">
              {SOCIAL_LINKS.map((link) => (
                <SocialIcon key={link.platform} link={link} />
              ))}
            </div>
          </div>
        </section>

        {/* Section Tabs */}
        <div className="mt-10 mb-7 flex items-center justify-between gap-4 border-b border-slate-200/80 dark:border-white/[0.07] pb-4 animate-fade-up">
          <SegmentedControl<TabId>
            size="md"
            equalWidth={false}
            options={[
              { value: 'overview', label: t.overview },
              { value: 'projects', label: t.projects },
              { value: 'contact', label: t.contact },
            ]}
            value={activeTab}
            onChange={setActiveTab}
          />

          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label={t.quickActions}
            className="sm:hidden inline-flex items-center gap-1 rounded-full border border-slate-200 dark:border-white/[0.1] px-2.5 py-1 text-[11px] font-mono text-slate-500 dark:text-neutral-400 cursor-pointer"
          >
            <Command size={11} />
            <span>K</span>
          </button>
        </div>

        {/* Tab Views */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-up">
            <div>
              <div className="mb-3.5 flex items-center justify-between">
                <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500 dark:text-neutral-400">
                  {t.featuredWork}
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('projects')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-950 dark:text-neutral-400 dark:hover:text-white transition-colors cursor-pointer"
                >
                  <span>{t.viewAllProjects}</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:[&>*:nth-child(odd):last-child]:col-span-2">
                {PROJECTS.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    lang={lang}
                    stars={project.repo ? repoStars[project.repo] : undefined}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-6 animate-fade-up">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SegmentedControl<ProjectCategory>
                equalWidth={false}
                options={[
                  { value: 'all', label: t.categoryAll },
                  { value: 'desktop', label: t.categoryDesktop },
                  { value: 'web-mobile', label: t.categoryWebMobile },
                ]}
                value={category}
                onChange={setCategory}
              />
              <a
                href="https://github.com/ardakrt?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-slate-950 dark:text-neutral-400 dark:hover:text-white transition-colors"
              >
                <span>github.com/ardakrt</span>
                <ArrowUpRight size={13} />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:[&>*:nth-child(odd):last-child]:col-span-2">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  lang={lang}
                  stars={project.repo ? repoStars[project.repo] : undefined}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="space-y-5 animate-fade-up">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 dark:border-neutral-800/90 bg-white/90 dark:bg-neutral-950/85 p-6 sm:p-7 backdrop-blur-md">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/[0.04] blur-3xl"
              />

              <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
                    {PROFILE.name}
                  </h2>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-neutral-400 max-w-md">
                    {t.digitalCardHint}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-neutral-200 hover:border-slate-400 dark:hover:border-neutral-600 transition-colors cursor-pointer"
                  >
                    <Link2 size={14} />
                    <span>{t.copyLink}</span>
                  </button>
                </div>
              </div>

              {/* Email Bar */}
              <div className="relative z-10 mt-6 flex flex-col gap-3 rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-slate-50/75 dark:bg-black/40 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail size={15} className="shrink-0 text-slate-700 dark:text-white" />
                  <span className="font-mono text-xs sm:text-sm text-slate-800 dark:text-neutral-100 truncate">
                    {PROFILE.email}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-slate-950 dark:text-neutral-300 dark:hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedEmailInline ? (
                      <CheckCircle2 size={13} className="text-slate-900 dark:text-white" />
                    ) : (
                      <Copy size={13} />
                    )}
                    <span>{copiedEmailInline ? t.copied : t.copyEmail}</span>
                  </button>
                  <span className="h-3 w-px bg-slate-300 dark:bg-white/[0.1]" />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1 font-medium text-slate-900 dark:text-white hover:underline"
                  >
                    <span>{t.sendMail}</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </div>

            {/* Social Directory Grid */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SOCIAL_LINKS.map((link) => (
                <SocialIcon key={link.platform} link={link} variant="pill" />
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-auto pt-14">
          <footer className="flex flex-col items-start justify-between gap-3 border-t border-slate-300/60 dark:border-white/[0.08] pt-6 text-[11px] font-mono text-slate-600 dark:text-neutral-500 sm:flex-row sm:items-center">
            <span>{PROFILE.domain}</span>
            <a
              href="https://github.com/ardakrt/ardakaratas.com.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-neutral-200 transition-colors"
            >
              <span>{t.openRepo}</span>
              <ArrowUpRight size={12} />
            </a>
          </footer>
        </div>
      </main>

      {/* Command Palette */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        items={commandItems}
        lang={lang}
        labels={{
          placeholder: t.commandPlaceholder,
          emptyText: t.noResults,
          close: t.closeLabel,
          closeHint: t.commandCloseHint,
          clear: t.clearLabel,
          navigate: t.commandNavigateHint,
          select: t.commandSelectHint,
          results: t.commandResultsLabel,
        }}
      />

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium shadow-2xl backdrop-blur-xl transition-all duration-300 ${
          toastMessage
            ? 'translate-y-0 opacity-100'
            : 'translate-y-4 opacity-0 pointer-events-none'
        } bg-slate-950/90 border-slate-800 text-white dark:bg-white/95 dark:border-neutral-200 dark:text-slate-950`}
      >
        <CheckCircle2 size={14} className="text-white dark:text-slate-950 shrink-0" />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}
