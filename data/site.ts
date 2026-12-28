import type {Project,SocialLink,Language} from '../types'
type Texts=Record<Language,string>
type Content={
  profile:{name:string;email:string;bio:Texts}
  projects:Project[]
  socials:SocialLink[]
  sections:Record<string,boolean>
  seo:Record<string,{title:Texts;description:Texts;alt:Texts}>
  draft?:boolean;theme?:string;lang?:Language;metrics?:boolean
}
const source=typeof document!=='undefined' && document.getElementById('site-content')
function draftFromPanel():Content|undefined{
  if(typeof window==='undefined'||window.parent===window)return
  try{
    const params=new URLSearchParams(location.search)
    if(params.get('draft')!=='1'||parent.location.origin!==location.origin||!['/admin','/admin/'].includes(parent.location.pathname))return
    const draft=(window.parent as Window & {studioPreview?:Content}).studioPreview
    if(draft)return {...draft,draft:true,theme:params.get('theme')==='dark'?'dark':'light',lang:params.get('lang')==='en'?'en':'tr'}
  }catch{return}
}
export const site:Content|undefined=draftFromPanel()||(source?JSON.parse(source.textContent || '{}'):undefined)
export function record(page:string,kind:string,card=''){
  if(site?.draft||page!=='home'||location.origin!=='https://ardakaratas.com.tr'||navigator.doNotTrack==='1'||(navigator as any).globalPrivacyControl)return
  try {
    if(JSON.parse(localStorage.getItem('ax_optOut')||'false'))return
    const day=new Date(Date.now()+10800000).toISOString().slice(0,10)
    const key='home-daily'
    let info=JSON.parse(localStorage.getItem(key)||'{}')
    if(info.day!==day){
      info={day,visitor:crypto.randomUUID().replaceAll('-','')}
      localStorage.setItem(key,JSON.stringify(info))
    }
    void fetch('/x/event',{method:'POST',credentials:'omit',body:JSON.stringify({page,kind,card,visitor:info.visitor,source:'other'}),headers:{'Content-Type':'application/json'},keepalive:true,referrerPolicy:'no-referrer'}).catch(()=>{})
  } catch {}
}
