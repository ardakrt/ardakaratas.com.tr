import React,{useEffect,useRef,useState} from 'react';
import {Menu, Moon, Search, Sun, X} from 'lucide-react';
import './SiteNav.css';
import {archiveFor,homeFor} from '../archivePath';
import type {Language,Theme} from '../types';

type Props={
  avatar?:string; lang:Language; theme:Theme; page:'home'|'projects'|'archive';
  onLanguage:()=>void; onTheme:()=>void; onSearch?:()=>void; searchBox?:React.ReactNode; searching?:boolean;
  onArchive?:()=>void; onHome?:()=>void; onProjects?:()=>void;
};
import {site} from '../data/site';
export function SiteNav({searchBox,searching,avatar,lang,theme,page,onLanguage,onTheme,onSearch,onArchive,onHome,onProjects}:Props){
  const tr=lang==='tr', dark=theme==='dark', archive=page==='archive';
  const [more,setMore]=useState(false);
  const nav=useRef<HTMLElement>(null), toggle=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    if(searching){setMore(false);return}
    if(!more)return;
    const outside=(e:Event)=>{if(!nav.current?.contains(e.target as Node))setMore(false)};
    const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'){setMore(false);toggle.current?.focus()}};
    document.addEventListener('pointerdown',outside);
    document.addEventListener('focusin',outside);
    document.addEventListener('keydown',escape);
    return ()=>{
      document.removeEventListener('pointerdown',outside);
      document.removeEventListener('focusin',outside);
      document.removeEventListener('keydown',escape);
    }
  },[more,searching]);
  const go=(action?:()=>void)=>(e:React.MouseEvent)=>{
    setMore(false);
    if(action&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0){e.preventDefault();action()}
  };
  const search=archive?(tr?'Uygulama ara':'Search apps'):(tr?'Hızlı işlemler':'Quick actions');
  const langLabel=tr?'Switch to English':'Türkçeye geç';
  const themeLabel=dark?(tr?'Açık temaya geç':'Switch to light mode'):(tr?'Koyu temaya geç':'Switch to dark mode');
  return <div className="nav-pane" data-theme={theme}><nav ref={nav} aria-label={tr?'Ana menü':'Main navigation'} className="site-nav" data-searching={!!searching} data-archive={archive}>
    <a className="gn-home" href={homeFor(lang)} aria-label={tr?'Arda · Ana sayfa':'Arda · Home'} aria-current={page==='home'?'page':undefined} onClick={go(onHome)}>
      <img src={avatar||'/x/assets/profile.png'} onError={e=>{const img=e.currentTarget;if(img.getAttribute('src')!=='/x/assets/profile.png')img.src='/x/assets/profile.png'}} width="32" height="32" alt=""/>
    </a>
    <div className="gn-path">
      {(!site||site.projects.length>0)&&<a href={homeFor(lang)+'#projeler'} aria-current={page==='projects'?'location':undefined} onClick={go(onProjects)}>{tr?'Projelerim':'My projects'}</a>}
      <a href={archiveFor(lang)} aria-current={archive?'page':undefined} onClick={go(onArchive)}>{tr?'Paylaştıklarım':'My finds'}</a>
    </div>
    <div className="gn-tools">
      {searchBox??<button aria-keyshortcuts="Control+k Meta+k" title={search+' (Ctrl+K)'} aria-label={search} onClick={()=>{setMore(false);onSearch?.()}}><Search size={18}/></button>}
      <button ref={toggle} className="gn-more" aria-label={tr?'Dil ve tema':'Language and theme'} aria-expanded={more} aria-controls="gn-settings" onClick={()=>setMore(!more)}>{more?<X size={19}/>:<Menu size={19}/>}</button>
      <div id="gn-settings" className="gn-settings" data-open={more}>
        <button title={langLabel} onClick={onLanguage}>{tr?'EN':'TR'}{' '}<span>{tr?'English':'Türkçe'}</span></button>
        <button title={themeLabel} aria-label={themeLabel} onClick={onTheme}>{dark?<Sun size={18}/>:<Moon size={18}/>}<span>{themeLabel}</span></button>
      </div>
    </div>
  </nav></div>
}
