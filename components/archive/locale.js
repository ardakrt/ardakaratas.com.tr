import {localizedUrl} from '../../archivePath';
import {localizedPreview} from '../../data/preview';
const categories=new Map(Object.entries({
  Müzik:'Music', Video:'Video', İletişim:'Communication', Güvenlik:'Security',
  Özelleştirme:'Customization', Otomotiv:'Automotive', Araçlar:'Tools',
  Üretkenlik:'Productivity', Geliştirme:'Development', Oyun:'Games'
}))

// Legacy feeds may not yet have the bilingual fields. Keep the UI in English.
export function localCard(item,english){
  if(!english)return {...item}
  const category=categories.get(item.category)||'Apps'
  const text=typeof item.descEn==='string'?item.descEn.trim():''
  const fallback=category==='Apps'?'An app from my collection.':'Part of my '+category.toLowerCase()+' collection.'
  const localImage=value=>typeof value==='string'&&/^\/(?:(?:x|admin)\/assets|projects)\/[\w-]+\.(?:png|jpe?g|webp|avif)$/i.test(value)
  const override=localImage(item.shotEn)?{shot:item.shotEn,thumb:localImage(item.thumbEn)?item.thumbEn:item.shotEn}:undefined
  const {shot,thumb}=localizedPreview(item.id,'en',item,override)
  return {...item,web:localizedUrl(item.id,item.web,'en'),category,desc:text||fallback,shot,thumb}
}
