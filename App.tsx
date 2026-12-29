import {site,record} from './data/site';
import {flushSync} from 'react-dom';
import {localizedPreview} from './data/preview';
import {localCard} from './components/archive/locale.js';
import {updateMetadata} from './metadata';
import {archiveFor,homeFor,localizedUrl,isArchivePath} from './archivePath';
import {ArchivePage} from './components/archive/ArchivePage';
import {SiteNav} from './components/SiteNav';
import React, {useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {ChevronDown, Maximize2, X, ArrowUpRight, Check, Copy, FolderGit2, Globe, LayoutGrid, Link2, Mail, Moon, Sun} from 'lucide-react';
import {Desk} from './components/Desk';
import {CommandPalette} from './components/CommandPalette';
import {onLogoLoad} from './components/logoSurface';
import {LatestShares,ProjectPlatforms,type SharedApp} from './components/LatestShares';
import platformSymbols from './components/platforms.svg?raw';
import {DICTIONARY, PROFILE, PROJECTS, SOCIAL_LINKS} from './data/portfolio';
import type {CommandItem, Language, Theme} from './types';

function preference(key:string) {
  if(site?.draft)return key==='lang'?site.lang:site.theme;
  try {return localStorage.getItem('user_'+key);} catch {return null;}
}
function readLang():Language {
  if(/^\/en(?:\/|$)/.test(location.pathname))return 'en';
  const saved=preference('lang');
  if(saved==='en'||saved==='tr')return saved;
  return /^en(?:-|$)/i.test(navigator.languages?.[0]||navigator.language)?'en':'tr';
}
function homeHash(id:string){
  if(id && location.hash!=='#'+id)location.hash=id;
  else if(!id){
    if(location.hash)location.hash='';
    window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  } else document.getElementById('work-'+id)?.scrollIntoView({block:'nearest'});
}
type Archive={edge?:boolean;profile:{img:string};cards:SharedApp[]};
function useArchive(){
  const [archive,setArchive]=useState<Archive>();
  const [failed,setFailed]=useState(false);
  const [attempt,setAttempt]=useState(0);
  const retry=useCallback(()=>{setFailed(false);setAttempt(n=>n+1)},[]);
  useEffect(()=>{
    const controller=new AbortController();
    let busy=false;
    async function load(){
      if(document.hidden||busy)return;
      busy=true;
      try{
        const response=await fetch(site?.draft?'/admin/preview.json':'/x/archive.json',{signal:controller.signal,cache:'no-cache'});
        if(!response.ok)throw Error();
        const next:Archive=await response.json();
        if((!next.profile?.img?.startsWith('/x/assets/')&&!(site?.draft&&next.profile?.img?.startsWith('/admin/assets/')))||!Array.isArray(next.cards))throw Error();
        next.edge=!site?.draft && response.headers.get('X-Archive-Source')==='public-x';
        setFailed(false);
        setArchive(prev=>JSON.stringify(prev)===JSON.stringify(next)?prev:next);
      }catch{if(!controller.signal.aborted)setFailed(true)}
      finally{busy=false}
    }
    load();
    const timer=window.setInterval(load,60000);
    window.addEventListener('focus',load);
    document.addEventListener('visibilitychange',load);
    return ()=>{controller.abort();clearInterval(timer);window.removeEventListener('focus',load);document.removeEventListener('visibilitychange',load)};
  },[attempt]);
  return {archive,failed:failed&&!archive,retry};
}
const newTab={target:'_blank',rel:'noopener noreferrer'};

function SocialLinks({lang,withEmail=false}:{lang:Language;withEmail?:boolean}){
  const emailLabel=lang==='tr'?'E-posta':'Email';
  return <nav className="social-links" aria-label={DICTIONARY[lang].commandSocials}>
    {SOCIAL_LINKS.map(({platform,url,icon:Icon})=>
      <a key={platform} href={url} {...newTab} data-brand={platform.trim().toLowerCase()} aria-label={platform} title={platform}>
        <Icon size={21}/>
      </a>
    )}
    {withEmail&&<a href={'mailto:'+PROFILE.email} aria-label={emailLabel} title={emailLabel}><Mail size={21} aria-hidden="true"/></a>}
  </nav>;
}

export default function App(){
  const {archive,failed,retry}=useArchive();
  const [lang,setLang]=useState<Language>(readLang);
  const zoom=useRef<HTMLDialogElement>(null);
  useLayoutEffect(()=>{
    const path=(isArchivePath(location.pathname)?archiveFor:homeFor)(lang);
    if(location.pathname!==path)history.replaceState(history.state,'',path+location.search+location.hash);
  },[lang]);
  const toggleLanguage=useCallback(()=>{
    const next=lang==='tr'?'en':'tr';
    const url=new URL(location.href);
    url.pathname=(isArchivePath(url.pathname)?archiveFor:homeFor)(next);
    if(site?.draft)url.searchParams.set('lang',next);
    history.replaceState(history.state,'',url);
    try{if(!site?.draft)localStorage.setItem('user_lang',next)}catch{}
    setLang(next);
  },[lang]);
  const [theme,setTheme]=useState<Theme>(()=>preference('theme')==='light'?'light':'dark');
  const [hash,setHash]=useState(()=>location.hash.slice(1));
  const [hover,setHover]=useState('');
  const [commandOpen,setCommandOpen]=useState(false);
  const [copied,setCopied]=useState('');
  const timer=useRef<number>(0);
  const tr=lang==='tr',t=DICTIONARY[lang];
  const [isArchive,setArchivePage]=useState(()=>isArchivePath(location.pathname));
  const selected=isArchive?undefined:PROJECTS.find(p=>p.id===hash);
  const sectionJump=useRef(true);
  const currentPage=useRef(isArchive);
  const syncedUrl=useRef(location.href);
  const syncLocation=useCallback((fromLink=false)=>{
    syncedUrl.current=location.href;
    const next=isArchivePath(location.pathname);
    const hash=location.hash.slice(1);
    const changed=next!==currentPage.current;
    const commit=()=>{
      currentPage.current=next;
      setLang(location.pathname.startsWith('/en/')?'en':'tr');
      sectionJump.current=changed;
      setHash(hash);
      setHover('');
      setCommandOpen(false);
      setArchivePage(next);
      if(changed||(fromLink&&!hash))window.scrollTo({top:0,behavior:'instant'});
    };
    if(!changed||!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches||document.hidden){
      commit();
      return;
    }
    // The URL is already updated. A second navigation can supersede this snapshot.
    const url=location.href;
    const motion=document.startViewTransition(()=>{
      if(location.href===url)flushSync(commit);
    });
    // A quick Back/Forward can legally interrupt a pending capture.
    void motion.ready.catch(error=>{
      if(error.name!=='AbortError')console.warn('Page transition unavailable',error);
    });
  },[]);
  const goTo=useCallback((path:string)=>{
    const nextArchive=isArchivePath(path.split('#')[0]);
    const sameSection=nextArchive===(isArchivePath(location.pathname));
    if(site?.draft){
      const target=new URL(path,location.href);
      target.search=location.search;
      path=target.pathname+target.search+target.hash;
    }
    if(location.pathname+location.search+location.hash!==path){
      history.pushState(nextArchive&&sameSection&&path.includes('#')?{archiveItem:true}:null,'',path);
    }
    syncLocation(true);
    if(sameSection&&nextArchive)window.dispatchEvent(new Event('archive-route'));
  },[syncLocation]);
  const navigate=useCallback((id:string)=>{
    if(location.pathname!==homeFor(lang))goTo(homeFor(lang)+(id?'#'+id:''));
    else homeHash(id);
  },[goTo,lang]);
  useEffect(()=>{record(isArchive?'archive':'home','visit')},[isArchive]);
  useEffect(()=>{if(selected)record('home','open',selected.id)},[selected]);
  const active=hover || selected?.id || 'linkten';

  useLayoutEffect(()=>{
    document.documentElement.lang=lang;
    document.documentElement.classList.toggle('dark',theme==='dark');
    try{if(!site?.draft)localStorage.setItem('user_theme',theme);}catch{}
  },[lang,theme]);
  useEffect(()=>{
    const change=()=>syncLocation();
    // Back may emit hashchange after popstate. Do not dismiss a newly opened search twice.
    const hashChange=(event:HashChangeEvent)=>{
      if(event.newURL===location.href&&syncedUrl.current!==location.href)change();
    };
    const key=(e:KeyboardEvent)=>{
      if(zoom.current?.open)return;
      if(document.querySelector('.archive-body')?.shadowRoot?.querySelector('dialog[open]'))return;
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
        e.preventDefault();setCommandOpen(open=>!open);
      }else if(e.key==='Escape'&&!commandOpen&&selected){
        document.getElementById('title-'+selected.id)?.focus({preventScroll:true});
        navigate('projeler');
      }
    };
    window.addEventListener('popstate',change);
    window.addEventListener('hashchange',hashChange);
    window.addEventListener('keydown',key);
    return ()=>{window.removeEventListener('popstate',change);window.removeEventListener('hashchange',hashChange);window.removeEventListener('keydown',key);};
  },[selected,commandOpen,syncLocation,navigate]);
  useLayoutEffect(()=>{
    updateMetadata(lang,isArchive,selected);
    const switched=sectionJump.current;
    sectionJump.current=false;
    if(isArchive||!hash)return;
    const item=document.getElementById('work-'+hash);
    if(!item)return;
    if(switched){
      item.scrollIntoView({block:'start',behavior:'instant'});
      return;
    }
    const id=requestAnimationFrame(()=>{
      const box=item.getBoundingClientRect();
      if(hash==="projeler" || box.top<90 || (selected && box.bottom>innerHeight-24) || box.top>innerHeight-64)
        item.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    });
    return ()=>cancelAnimationFrame(id);
  },[hash,selected,isArchive,tr]);

  const copy=useCallback(async (value:string,kind:string)=>{
    try{
      await navigator.clipboard.writeText(value);
      setCopied(kind);clearTimeout(timer.current);
      timer.current=window.setTimeout(()=>setCopied(''),1900);
    }catch{window.prompt(tr?'Kopyalamak için metni seç':'Select text to copy',value);}
  },[tr]);
  const handleCopyEmail=useCallback(()=>copy(PROFILE.email,'mail'),[copy]);
  const handleCopyLink=useCallback(()=>{
    const url=new URL(location.href);
    if(site?.draft)url.search='';
    if(!tr)url.pathname=isArchive?'/en/paylasimlar/':'/en/';
    return copy(url.href,'link');
  },[copy,tr,isArchive]);
  const commandItems = useMemo<CommandItem[]>(() => {
    const shared=archive?.cards.filter(card=>!PROJECTS.some(proj=>proj.id===card.id))??[];
    return [
      ...PROJECTS.map((proj) => ({
        id: 'proj-'+proj.id,
        label: proj.name,
        hint: proj.tagline[lang],
        group: t.projects,
        keywords: [...proj.tags,proj.description[lang]],
        image: proj.icon,
        icon: FolderGit2,
        action: () => navigate(proj.id),
      })),
      ...shared.map(item=>localCard(item,!tr)).map(card=>({
        id:'archive-'+card.id,
        label:card.name,
        hint:card.category,
        group:tr?'Paylaştıklarım':'My finds',
        keywords:[card.category,card.desc,'X','arşiv','app'],
        image:card.img,
        icon:LayoutGrid,
        action:()=>goTo(archiveFor(lang)+'#'+encodeURIComponent(card.id))
      })),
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
      ...(PROJECTS.length?[{
        id: 'tab-projects',
        label: t.projects,
        group: t.commandNavigation,
        keywords: ['projects', 'projeler', 'work'],
        icon: FolderGit2,
        action: () => navigate('projeler'),
      }]:[]),
      {
        id: 'archive',
        label: tr?'Paylaştıklarım':'My finds',
        group: t.commandNavigation,
        keywords: ['x','archive','arşiv','paylaşım','uygulama'],
        icon: LayoutGrid,
        action: () => goTo(archiveFor(lang)),
      },
      {
        id: 'send-email',
        label: t.sendMail,
        group: t.commandNavigation,
        keywords: ['contact', 'iletişim', 'card', 'kartvizit'],
        icon: Mail,
        action: () => {location.href='mailto:'+PROFILE.email;},
      },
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
        action: toggleLanguage,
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
  }, [handleCopyEmail, handleCopyLink, lang, t, theme, selected, archive, navigate, goTo]);


  return <>
    {commandOpen&&<div className="find-shade" aria-hidden="true"/>}
    <SiteNav lang={lang} theme={theme} onArchive={()=>goTo(archiveFor(lang))} page={isArchive?'archive':selected||hash==='projeler'?'projects':'home'}
      avatar={archive?.profile.img} searching={commandOpen}
      searchBox={<CommandPalette open={commandOpen} onOpen={()=>setCommandOpen(true)}
        onClose={()=>setCommandOpen(false)} items={commandItems} lang={lang}/>}
      onLanguage={toggleLanguage}
      onTheme={()=>setTheme(theme==='dark'?'light':'dark')} onHome={()=>navigate('')}
      onProjects={()=>{
        if(isArchive||hash!=='projeler')navigate('projeler');
        else document.getElementById('work-projeler')?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
      }}/>
    <main className={isArchive?'home':'home portfolio'}>
      <div className="page-section" key={isArchive?'archive':'home'}>
      {isArchive?<ArchivePage data={archive} failed={failed} retry={retry} lang={lang} theme={theme}/>:<>
      <header className="hello">
        <div className="intro">
          <div className="signature">
            <h1>{PROFILE.name}</h1>
          </div>
          <p>{PROFILE.bio[lang].trim().replace(/[\r\n]\s*/g, '\n')}</p>
          <div className="mail">
            <a href={'mailto:'+PROFILE.email}>{PROFILE.email}</a>
            <button onClick={handleCopyEmail} aria-label={t.copyEmail} title={t.copyEmail}>
              {copied==='mail'?<Check size={15}/>:<Copy size={14}/>}
            </button>
          </div>
          {SOCIAL_LINKS.length>0&&<SocialLinks lang={lang}/>}
        </div>
        {site?.sections.desk!==false&&<div className="studio"><Desk theme={theme} lang={lang} project={active}/></div>}
      </header>
      {PROJECTS.length>0&&<section id="work-projeler" aria-labelledby="projects-heading">
        <div aria-hidden="true" dangerouslySetInnerHTML={{__html:platformSymbols}}/>
        <h2 id="projects-heading">{tr?'Projelerim':'My projects'}</h2>
        <ul className="works" onPointerLeave={()=>setHover('')}>
          {PROJECTS.map(project=>{
            const {id,name,repo}=project;
            const url=localizedUrl(id,project.url,lang);
            const open=id===selected?.id;
            const preview=localizedPreview(id,lang,{shot:project.preview},(project.preview.startsWith('/x/assets/')||project.preview.startsWith('/admin/assets/'))?{shot:project.preview}:undefined);
            return <li key={id} id={'work-'+id} data-project={id} className={open?"expanded":undefined}
              onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(id);}}
              onFocus={e=>{if(e.target.matches(':focus-visible'))setHover(id);}}
              onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setHover('');}}>
              <div className="line">
                <button className="work" id={'title-'+id} aria-expanded={open} aria-controls={'detail-'+id}
                  onClick={()=>navigate(open?'projeler':id)}>
                  <img src={project.icon} onLoad={onLogoLoad} alt="" width={40} height={40}/>
                  <span className="summary"><strong>{name}</strong><span>{project.tagline[lang]}</span></span>
                  <ProjectPlatforms os={project.os??archive?.cards.find(app=>app.id===id)?.os}/>
                  <ChevronDown className="disclose" size={18} strokeWidth={1.65}/>
                </button>
              </div>
              <div id={'detail-'+id} hidden={!open} className="detail">
                {open&&<>
                  <div className="detail-copy">
                    <p>{project.description[lang]}</p>
                    <div className="detail-links">
                      <a href={url} onClick={()=>record('home','out',id)} {...newTab}>{repo?(tr?'GitHub’da incele':'View on GitHub'):new URL(url).hostname} <ArrowUpRight size={16}/></a>
                      <button onClick={handleCopyLink} title={t.copyLink}>{copied==='link'?<Check size={16}/>:<Link2 size={16}/>}{copied==='link'?t.copiedLinkToast:tr?'Bağlantıyı kopyala':'Copy link'}</button>
                    </div>
                  </div>
                  {preview.shot&&<><button className="project-shot" onClick={()=>zoom.current?.showModal()} aria-label={name+(tr?' görselini büyüt':' · Enlarge screenshot')}>
                    <img src={preview.thumb||preview.shot} width={project.previewSize[0]} height={project.previewSize[1]} alt={project.tagline[lang]}/>
                    <Maximize2 size={16}/>
                  </button>
                  <dialog className="project-zoom" ref={zoom} aria-label={name} onClick={e=>{if(e.target===e.currentTarget)zoom.current?.close()}}>
                    <button autoFocus onClick={()=>zoom.current?.close()} aria-label={t.closeLabel}><X size={21}/></button>
                    <img src={preview.shot} alt={project.tagline[lang]}/>
                  </dialog></>}
                </>}
              </div>
            </li>;
          })}
        </ul>
      </section>}
      {site?.sections.latest!==false&&<LatestShares cards={archive?.cards} lang={lang} goTo={goTo} failed={failed} retry={retry}/>}
      </>}
      </div>
      {isArchive&&SOCIAL_LINKS.length>0&&<footer><SocialLinks lang={lang} withEmail/></footer>}
      <span role="status" className="sr-only">{copied==='mail'?t.copiedEmailToast:copied==='link'?t.copiedLinkToast:''}</span>
    </main>
  </>;
}
