import React, {useMemo} from 'react';
import {ArrowRight, ChevronRight} from 'lucide-react';
import {archiveFor} from '../archivePath';
import {localCard} from './archive/locale.js';
import {newestFirst, platforms, sharedAt} from './archive/sharing';
import {onLogoLoad} from './logoSurface';
import type {Language} from '../types';
import './Portfolio.css';

export type SharedApp = {
  id:string; name:string; category:string; desc:string; descEn?:string;
  img:string; os?:string[]; tweet?:string;
};

export function ProjectPlatforms({os}: {os?:string[]}) {
  const keys = (os ?? []).filter((id):id is keyof typeof platforms=>Object.hasOwn(platforms,id));
  if (!keys.length) return null;
  const names = keys.map(id=>platforms[id]).join(', ');
  return <span className="project-platforms" title={names}>
    <span className="sr-only">{names}</span>
    {keys.map(id=><svg key={id} aria-hidden="true" width="16" height="16" viewBox="0 0 24 24">
      <use href={'#'+id}/>
    </svg>)}
  </span>;
}

type Props = {
  cards?:SharedApp[]; lang:Language; failed:boolean; retry:()=>void; goTo:(path:string)=>void;
};

export function LatestShares({cards,lang,failed,retry,goTo}:Props) {
  const tr = lang==='tr';
  const latest = useMemo(() => (cards ?? [])
    .map(card=>({card,tweet:card.tweet,sharedAt:sharedAt(card.tweet)}))
    .filter(entry=>entry.sharedAt>0)
    .sort(newestFirst)
    .slice(0,3)
    .map(({card})=>localCard(card,!tr)),[cards,tr]);
  if (cards && !latest.length) return null;
  const path = archiveFor(lang);
  const open = (event:React.MouseEvent<HTMLAnchorElement>)=>{
    if (event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    goTo(event.currentTarget.pathname+event.currentTarget.hash);
  };
  return <section className="latest" aria-labelledby="latest-heading">
    <div className="latest-heading">
      <h2 id="latest-heading">{tr?'Son paylaştıklarım':'Latest finds'}</h2>
      <a href={path} onClick={open}>{tr?'Tümünü gör':'View all'} <ArrowRight size={16} aria-hidden="true"/></a>
    </div>
    {failed ? <div className="latest-error" role="status">
      {tr?'Paylaşımlar yüklenemedi.':'Couldn’t load recent finds.'}
      <button onClick={retry}>{tr?'Tekrar dene':'Retry'}</button>
    </div> :
    <ul className="latest-grid" aria-busy={!cards}>
      {!cards && [0,1,2].map(n=><li className="latest-placeholder" key={n} aria-hidden="true"/>)}
      {latest.map(app=><li key={app.id}>
        <a className="latest-link" href={path+'#'+encodeURIComponent(app.id)} onClick={open}>
          <img src={app.img} width="42" height="42" onLoad={onLogoLoad} alt=""/>
          <span className="latest-label"><strong>{app.name}</strong><span>{app.category}</span></span>
          <ChevronRight size={17} aria-hidden="true"/>
          <span className="latest-desc">{app.desc}</span>
        </a>
      </li>)}
    </ul>}
  </section>;
}
