export const archivePath = '/paylasimlar';
export const isArchivePath = (path:string) => /^\/(?:en\/)?paylasimlar\/?$/.test(path);

export const homeFor = (lang:string) => lang==='en'?'/en/':'/';
export const archiveFor = (lang:string) => lang==='en'?'/en/paylasimlar/':archivePath;
export function localizedUrl(id:string, value:string, lang:string) {
  if(id!=='linkten'||!value)return value;
  try {
    const url=new URL(value);
    if(url.origin==='https://linkten.app' && ['/', '/en', '/en/'].includes(url.pathname)){
      url.pathname=homeFor(lang);
      return url.href;
    }
  }catch{/* Relative links are already local. */}
  return value;
}
