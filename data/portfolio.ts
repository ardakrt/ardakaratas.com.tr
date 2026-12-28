import {site} from './site';
import { Globe, Instagram } from 'lucide-react';
import type { Project, SocialLink } from '../types';
import { GitHubIcon as Github, LinkedInIcon as Linkedin, TelegramIcon, XIcon } from '../components/BrandIcons';

export const PROFILE = {
  name: 'Arda Karataş',
  email: 'ardakaratasmail@gmail.com',
  domain: 'ardakaratas.com.tr',
  url: 'https://ardakaratas.com.tr',
  bio: {
    tr: 'Kendi kullanacağım uygulamaları yazıyorum. Belki senin de işine yarar.',
    en: 'I make apps for my own everyday use. You might find them useful too.',
  },
};

export const DICTIONARY = {
  tr: {
    overview: 'Genel Bakış',
    projects: 'Projeler',
    featuredWork: 'Öne çıkan projeler',
    copyEmail: 'E-posta kopyala',
    copiedEmailToast: 'E-posta adresi kopyalandı!',
    copiedLinkToast: 'Bağlantı kopyalandı',
    sendMail: 'E-posta gönder',
    copyLink: 'Linki Kopyala',
    quickActions: 'Hızlı Komutlar',
    commandNavigation: 'Gezinme',
    commandPreferences: 'Tercihler',
    commandSocials: 'Sosyal Medya',
    switchToLight: 'Açık Temaya Geç',
    switchToDark: 'Koyu Temaya Geç',
    switchLanguage: 'İngilizce Diline Geç',
    lightModeLabel: 'Açık tema',
    darkModeLabel: 'Koyu tema',
    closeLabel: 'Kapat',
    clearLabel: 'Temizle',
    commandNavigateHint: 'gezin',
    commandSelectHint: 'seç',
    commandCloseHint: 'kapat',
    commandResultsLabel: 'sonuç',
    commandPlaceholder: 'Proje, sosyal medya veya komut ara...',
    noResults: 'Aramanızla eşleşen sonuç bulunamadı.',
    categoryAll: 'Tümü',
    categoryDesktop: 'Masaüstü',
    categoryWebMobile: 'Web & Mobil',
  },
  en: {
    overview: 'Overview',
    projects: 'Projects',
    featuredWork: 'Selected Work',
    copyEmail: 'Copy Email',
    copiedEmailToast: 'Email address copied to clipboard!',
    copiedLinkToast: 'Link copied',
    sendMail: 'Send Email',
    copyLink: 'Copy Link',
    quickActions: 'Quick Actions',
    commandNavigation: 'Navigation',
    commandPreferences: 'Preferences',
    commandSocials: 'Socials',
    switchToLight: 'Switch to Light Mode',
    switchToDark: 'Switch to Dark Mode',
    switchLanguage: 'Switch to Turkish',
    lightModeLabel: 'Light mode',
    darkModeLabel: 'Dark mode',
    closeLabel: 'Close',
    clearLabel: 'Clear',
    commandNavigateHint: 'navigate',
    commandSelectHint: 'select',
    commandCloseHint: 'close',
    commandResultsLabel: 'results',
    commandPlaceholder: 'Search projects, links, or commands...',
    noResults: 'No matching results found.',
    categoryAll: 'All',
    categoryDesktop: 'Desktop',
    categoryWebMobile: 'Web & Mobile',
  },
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'GitHub', handle: '@ardakrt', url: 'https://github.com/ardakrt', icon: Github },
  { platform: 'X', handle: '@ardkaratas', url: 'https://x.com/ardkaratas', icon: XIcon },
  {
    platform: 'LinkedIn',
    handle: 'arda-karatas',
    url: 'https://www.linkedin.com/in/arda-karata%C5%9F-974782258/',
    icon: Linkedin,
  },
  { platform: 'Telegram', handle: '@ardakrt', url: 'https://t.me/ardakrt', icon: TelegramIcon },
  { platform: 'Instagram', handle: '@ardkaratas', url: 'https://www.instagram.com/ardkaratas/', icon: Instagram },
];

export const PROJECTS: Project[] = [
  {
    id: 'linkten',
    icon: import.meta.env.BASE_URL+'projects/linkten.svg',
    preview: import.meta.env.BASE_URL+'projects/linkten.png',
    previewSize: [1960, 1076],
    name: 'Linkten',
    tagline: {
      tr: 'Video, ses ve fotoğraf indirme aracı',
      en: 'Video, audio and photo downloader',
    },
    description: {
      tr: 'Video, müzik ve fotoğrafları tek bağlantıyla indir. Formatı seç, dilersen videonun sadece bir bölümünü kaydet.',
      en: 'Download videos, music and photos from a link. Pick a format and save just the part you want.',
    },
    status: { tr: 'Yayında', en: 'Live' },
    category: 'web-mobile',
    tags: ['Web', 'MP4', 'MP3', 'FLAC'],
    url: 'https://linkten.app',
    featured: true,
  },
  {
    id: 'authly',
    icon: import.meta.env.BASE_URL+'projects/authly-icon.png',
    preview: import.meta.env.BASE_URL+'projects/authly.png',
    previewSize: [1280, 860],
    repo: 'ardakrt/Authly-Rust',
    name: 'Authly',
    tagline: {
      tr: 'Çevrimdışı iki adımlı doğrulama',
      en: 'Offline two-factor authentication',
    },
    description: {
      tr: 'İki adımlı doğrulama kodlarını bilgisayarında üret. İnternet bağlantısı veya bulut hesabı gerekmez.',
      en: 'Generate two-factor authentication codes on your computer, even offline. No cloud account required.',
    },
    status: { tr: 'Aktif · MIT', en: 'Active · MIT' },
    category: 'desktop',
    tags: ['Tauri', 'Rust', 'TOTP', 'MIT'],
    url: 'https://github.com/ardakrt/Authly-Rust',
    featured: true,
  },
  {
    id: 'strmly',
    icon: import.meta.env.BASE_URL+'projects/strmly-icon.png',
    preview: import.meta.env.BASE_URL+'projects/strmly-movies.png',
    previewSize: [1440, 960],
    repo: 'ardakrt/strmly-player',
    name: 'Strmly Player',
    tagline: {
      tr: 'Masaüstü için IPTV oynatıcı',
      en: 'IPTV player for desktop',
    },
    description: {
      tr: 'Canlı TV, film ve dizilerini tek bir kütüphanede topla. Kendi IPTV listeni ekle, kaldığın yerden izle.',
      en: 'Keep live TV, movies and series in one library. Import your IPTV playlist and pick up where you left off.',
    },
    status: { tr: 'Aktif · MIT', en: 'Active · MIT' },
    category: 'desktop',
    tags: ['Electron', 'M3U', 'Xtream', 'MIT'],
    url: 'https://github.com/ardakrt/strmly-player',
    featured: true,
  },
];

if(site){
  Object.assign(PROFILE,site.profile);
  const socials=site.socials.map(item=>({...item,icon:SOCIAL_LINKS.find(s=>s.platform.toLowerCase()===item.platform.trim().toLowerCase())?.icon||Globe}));
  SOCIAL_LINKS.splice(0,SOCIAL_LINKS.length,...socials);
  PROJECTS.splice(0,PROJECTS.length,...site.projects);
}
