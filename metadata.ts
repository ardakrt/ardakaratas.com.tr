import {pageLinks,englishMeta} from './pageMeta';
import {site} from './data/site';
import {PROFILE,SOCIAL_LINKS} from './data/portfolio';
import type {Language,Project} from './types';

function meta(key:string,value:string) {
  const attr=key.startsWith('og:')?'property':'name';
  let element=document.head.querySelector<HTMLMetaElement>('meta['+attr+'="'+key+'"]');
  if(!element){
    element=document.createElement('meta');
    element.setAttribute(attr,key);
    document.head.append(element);
  }
  element.content=value;
}

export function updateMetadata(lang:Language,archive:boolean,project?:Project){
  const tr=lang==='tr';
  const links=pageLinks(archive);
  const en=englishMeta(archive);
  const url=links[lang];
  for(const link of document.querySelectorAll<HTMLLinkElement>('link[hreflang]')){
    link.href=link.hreflang==='en'?links.en:links.tr;
  }
  const seo=!project&&site?.seo[archive?'archive':'home'];
  const title=seo?.title?.[lang]||((archive?(tr?'Paylaştıklarım · ':'My finds · '):project?project.name+' · ':'')+PROFILE.name);
  const description=seo?.description?.[lang]||(archive?(tr?'X’te paylaştığım uygulamalar ve kendi projelerim.':en.description):project?.description[lang]||PROFILE.bio[lang]);
  const alt=seo?.alt?.[lang]||(archive?(tr?'Uygulama logolarıyla sarı arşiv klasörü':en.alt):
    (tr?'Arda Karataş’ın çift monitörlü çalışma masası':en.alt));
  document.title=title;
  document.querySelector('link[rel="canonical"]')?.setAttribute('href',url);
  meta('description',description);
  meta('og:locale',tr?'tr_TR':'en_US');
  for(const prefix of ['og:','twitter:']){
    meta(prefix+'title',title);
    meta(prefix+'description',description);
    meta(prefix+'url',url);
    meta(prefix+'image',PROFILE.url+(archive?'/arsiv-paylasim':'/arda-masa-v2')+(tr?'':'-en')+'.png');
    meta(prefix+'image:alt',alt);
  }
  let schema=document.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
  if(!schema){
    schema=document.createElement('script');
    schema.type='application/ld+json';
    document.head.append(schema);
  }
  schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':archive?'CollectionPage':'ProfilePage',url,name:title,description,inLanguage:lang,
    [archive?'author':'mainEntity']:{'@type':'Person',name:PROFILE.name,url:PROFILE.url+'/',email:'mailto:'+PROFILE.email,jobTitle:tr?'Yazılım geliştirici':'Software developer',
    sameAs:site?SOCIAL_LINKS.map(s=>s.url):['https://x.com/ardkaratas','https://www.instagram.com/ardakaratas/','https://www.linkedin.com/in/arda-karata%C5%9F-974782258/','https://t.me/ardakrt','https://github.com/ardakrt']}});
}
