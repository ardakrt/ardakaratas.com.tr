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
export const site:Content|undefined=source?JSON.parse(source.textContent || '{}'):undefined
export function record(page:string,kind:string,card=''){
  if(!site?.metrics||navigator.doNotTrack==='1'||(navigator as any).globalPrivacyControl)return
  try {
    const today=new Date(Date.now()+10800000).toISOString().slice(0,10)
    const key='local-visit'
    let id=localStorage.getItem(key)
    if(!id?.startsWith(today)) {
      id=today+crypto.randomUUID()
      localStorage.setItem(key,id)
    }
    void fetch('/event',{method:'POST',body:JSON.stringify({page,kind,card,visitor:id}),headers:{'Content-Type':'application/json'},keepalive:true,referrerPolicy:'no-referrer'}).catch(()=>{})
  } catch {}
}
