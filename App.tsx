import React, {useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {ArrowUpRight, Check, Copy, FolderGit2, Globe, LayoutGrid, Link2, Mail, Moon, Search, Sun} from 'lucide-react';
import {Desk} from './components/Desk';
import {CommandPalette} from './components/CommandPalette';
import {DICTIONARY, PROFILE, PROJECTS, SOCIAL_LINKS} from './data/portfolio';
import type {CommandItem, Language, Theme} from './types';

function preference(key:string) {
  try {return localStorage.getItem('user_'+key);} catch {return null;}
}
function readLang():Language {
  const saved=preference('lang');
  if(saved==='en'||saved==='tr')return saved;
  return navigator.languages.some(l=>l.toLowerCase().startsWith('tr'))?'tr':'en';
}
function navigate(id:string){
  if(id && location.hash!=='#'+id)location.hash=id;
  else if(!id){
    if(location.hash)location.hash='';
    window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  } else document.getElementById('work-'+id)?.scrollIntoView({block:'nearest'});
}
const newTab={target:'_blank',rel:'noopener noreferrer'};

export default function App(){
  const [lang,setLang]=useState<Language>(readLang);
  const [theme,setTheme]=useState<Theme>(()=>preference('theme')==='light'?'light':'dark');
  const [hash,setHash]=useState(()=>location.hash.slice(1));
  const [hover,setHover]=useState('');
  const [commandOpen,setCommandOpen]=useState(false);
  const [copied,setCopied]=useState('');
  const timer=useRef<number>(0);
  const tr=lang==='tr',t=DICTIONARY[lang];
  const selected=PROJECTS.find(p=>p.id===hash);
  const active=hover || selected?.id || 'linkten';

  useLayoutEffect(()=>{
    document.documentElement.lang=lang;
    document.documentElement.classList.toggle('dark',theme==='dark');
    try{localStorage.setItem('user_lang',lang);localStorage.setItem('user_theme',theme);}catch{}
  },[lang,theme]);
  useEffect(()=>{
    const change=()=>{setHash(location.hash.slice(1));setHover('');};
    const key=(e:KeyboardEvent)=>{
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
        e.preventDefault();setCommandOpen(open=>!open);
      }else if(e.key==='Escape'&&!commandOpen&&selected){
        document.getElementById('title-'+selected.id)?.focus({preventScroll:true});
        navigate('projeler');
      }
    };
    window.addEventListener('hashchange',change);
    window.addEventListener('keydown',key);
    return ()=>{window.removeEventListener('hashchange',change);window.removeEventListener('keydown',key);};
  },[selected,commandOpen]);
  useEffect(()=>{
    document.title=(selected?selected.name+' · ':'')+PROFILE.name;
    if(!hash)return;
    const item=document.getElementById('work-'+hash);
    if(!item)return;
    const id=requestAnimationFrame(()=>{
      const box=item.getBoundingClientRect();
      if(box.top<0 || (selected && box.bottom>innerHeight-24) || box.top>innerHeight-64)
        item.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    });
    return ()=>cancelAnimationFrame(id);
  },[hash,selected]);

  const copy=useCallback(async (value:string,kind:string)=>{
    try{
      await navigator.clipboard.writeText(value);
      setCopied(kind);clearTimeout(timer.current);
      timer.current=window.setTimeout(()=>setCopied(''),1900);
    }catch{window.prompt(tr?'Kopyalamak için metni seç':'Select text to copy',value);}
  },[tr]);
  const handleCopyEmail=useCallback(()=>copy(PROFILE.email,'mail'),[copy]);
  const handleCopyLink=useCallback(()=>copy(location.href,'link'),[copy]);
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
        hint: selected?.name??PROFILE.domain,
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
        action: () => navigate(''),
      },
      {
        id: 'tab-projects',
        label: t.projects,
        group: t.commandNavigation,
        keywords: ['projects', 'projeler', 'work'],
        icon: FolderGit2,
        action: () => navigate('projeler'),
      },
      {
        id: 'send-email',
        label: t.sendMail,
        group: t.commandNavigation,
        keywords: ['contact', 'iletişim', 'card', 'kartvizit'],
        icon: Mail,
        action: () => {location.href='mailto:'+PROFILE.email;},
      },
      ...PROJECTS.map((proj) => ({
        id: `proj-${proj.id}`,
        label: proj.name,
        hint: proj.tagline[lang],
        group: t.projects,
        keywords: proj.tags,
        icon: proj.repo ? FolderGit2 : Globe,
        action: () => navigate(proj.id),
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
  }, [handleCopyEmail, handleCopyLink, lang, t, theme, selected]);


  return <>
    <main className="home">
      <header className="hello">
        <div className="intro">
          <div className="signature">
            <img src={import.meta.env.BASE_URL+'avatar.jpg'} alt="" width="56" height="56"/>
            <h1>Arda Karataş</h1>
          </div>
          <p>{PROFILE.bio[lang]}</p>
          <div className="mail">
            <a href={'mailto:'+PROFILE.email}>{PROFILE.email}</a>
            <button onClick={handleCopyEmail} aria-label={t.copyEmail} title={t.copyEmail}>
              {copied==='mail'?<Check size={15}/>:<Copy size={14}/>}
            </button>
          </div>
        </div>
        <div className="studio"><Desk theme={theme} lang={lang} project={active}/></div>
      </header>
      <section id="work-projeler" aria-labelledby="projects-heading">
        <h2 id="projects-heading">{tr?'Projelerim':'My projects'}</h2>
        <ul className="works" onPointerLeave={()=>setHover('')}>
          {PROJECTS.map(project=>{
            const {id,name,repo,url}=project;
            const open=id===selected?.id;
            return <li key={id} id={'work-'+id} data-project={id}
              onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(id);}}
              onFocus={e=>{if(e.target.matches(':focus-visible'))setHover(id);}}
              onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setHover('');}}>
              <div className="line">
                <button className="work" id={'title-'+id} aria-expanded={open} aria-controls={'detail-'+id}
                  onClick={()=>navigate(open?'projeler':id)}>
                  <img src={project.icon} alt="" width={40} height={40}/>
                  <span className="summary"><strong>{name}</strong><span>{project.tagline[lang]}</span></span>
                </button>
                <a className="external" href={url} {...newTab} aria-label={name+' · '+(repo?'GitHub':'linkten.app')}>
                  <span>{repo?'GitHub':'linkten.app'}</span><ArrowUpRight size={15} strokeWidth={1.7}/>
                </a>
              </div>
              <div id={'detail-'+id} hidden={!open}>
                {open&&<div className="detail">
                  <p>{project.description[lang]}</p>
                  <a href={url} {...newTab} aria-label={name+' · '+(repo?'GitHub':'linkten.app')}>
                    <img src={project.preview} width={project.previewSize[0]} height={project.previewSize[1]} alt={project.tagline[lang]}/>
                  </a>
                  <div className="detail-links">
                    <a href={url} {...newTab}>{repo?(tr?'GitHub’da incele':'View on GitHub'):'linkten.app'} <ArrowUpRight size={14}/></a>
                    <button onClick={handleCopyLink}><Link2 size={14}/>{copied==='link'?t.copiedLinkToast:tr?'Bağlantıyı kopyala':'Copy link'}</button>
                  </div>
                </div>}
              </div>
            </li>;
          })}
        </ul>
      </section>
      <footer>
        <nav aria-label={t.commandSocials}>
          {SOCIAL_LINKS.map(s=><a href={s.url} key={s.platform} {...newTab}>{s.platform}</a>)}
        </nav>
        <div className="prefs">
          <button className="shortcut" onClick={()=>setCommandOpen(true)} title={t.quickActions} aria-label={t.quickActions}>
            <Search size={16}/><kbd>{/Mac|iPhone|iPad/.test(navigator.platform)?'⌘ K':'Ctrl K'}</kbd>
          </button>
          <button onClick={()=>setLang(tr?'en':'tr')} aria-label={t.switchLanguage} title={t.switchLanguage}>{tr?'EN':'TR'}</button>
          <button onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label={theme==='dark'?t.switchToLight:t.switchToDark} title={theme==='dark'?t.lightModeLabel:t.darkModeLabel}>
            {theme==='dark'?<Sun size={17}/>:<Moon size={17}/>}
          </button>
        </div>
      </footer>
      <span role="status" className="sr-only">{copied==='mail'?t.copiedEmailToast:copied==='link'?t.copiedLinkToast:''}</span>
    </main>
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


  </>;
}
