// Anonymous archive events, public cards and images only. Never forward cookies.
const base = 'https://arda-gateway.ardakaratas.com.tr/public-x/';
const file = /^assets\/[a-zA-Z0-9_-]+\.(?:png|jpe?g|webp|ico|svg|gif|woff2)$/;
const failure = status => new Response(null, {status, headers:{'Cache-Control':'no-store'}});

export async function onRequest({request, next}) {
  const url = new URL(request.url);
  if (!url.pathname.startsWith('/x/')) {
    if (request.method !== 'GET' || !['/', '/en/', '/paylasimlar', '/en/paylasimlar/'].includes(url.pathname)) return next();
    const page = next();
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 1600);
    try {
      const config = await fetch(base+'site.json', {redirect:'manual', signal:abort.signal});
      if (!config.ok) return page;
      const site = await config.json();
      if (!site || !site.profile || !site.seo || site.draft) return page;
      const lang = url.pathname.startsWith('/en/') ? 'en' : 'tr';
      const archive = url.pathname.includes('paylasimlar');
      const seo = site.seo[archive ? 'archive' : 'home'];
      const title = seo.title[lang], description = seo.description[lang];
      const schema = {'@context':'https://schema.org', '@type':archive?'CollectionPage':'ProfilePage',
        name:title,description,inLanguage:lang,url:url.origin+url.pathname,
        [archive?'author':'mainEntity']:{'@type':'Person',name:site.profile.name,email:'mailto:'+site.profile.email,
          url:url.origin+'/',sameAs:site.socials.map(s=>s.url)}};
      const safe = obj => JSON.stringify(obj).replaceAll('<','\\u003c').replaceAll('>','\\u003e').replaceAll('&','\\u0026');
      const html = await page;
      if (!html.ok || !html.headers.get('content-type')?.includes('text/html')) return html;
      const rewriter = new HTMLRewriter()
        .on('title',{element:e=>{e.setInnerContent(title)}})
        .on('script[type="application/ld+json"]',{element:e=>{e.remove()}})
        .on('head',{element:e=>{e.append('<script id="site-content" type="application/json">'+safe(site)+'</script><script type="application/ld+json">'+safe(schema)+'</script>',{html:true})}})
        .on('meta',{element:e=>{
          const key=e.getAttribute('property') || e.getAttribute('name') || '';
          if (key==='author') e.setAttribute('content', site.profile.name);
          if (['og:title','twitter:title'].includes(key)) e.setAttribute('content',title);
          if (['description','og:description','twitter:description'].includes(key)) e.setAttribute('content',description);
          if (['og:image:alt','twitter:image:alt'].includes(key)) e.setAttribute('content',seo.alt[lang]);
        }});
      const response=rewriter.transform(html);
      response.headers.delete('etag');
      response.headers.set('Cache-Control','no-store');
      return response;
    } catch { return page; }
    finally { clearTimeout(timer); }
  }
  if (url.pathname === '/x/event' && request.method === 'POST') {
    const origin = 'https://ardakaratas.com.tr';
    if (url.origin !== origin || request.headers.get('Origin') !== origin ||
        request.headers.get('Content-Type') !== 'application/json' ||
        !request.body || Number(request.headers.get('content-length')) > 256) return failure(403);
    try {
      const reader = request.body.getReader();
      const bytes = new Uint8Array(256);
      let size = 0;
      for (;;) {
        const {value,done} = await reader.read();
        if (done) break;
        if (size + value.byteLength > 256) { await reader.cancel(); return failure(413); }
        bytes.set(value,size);
        size += value.byteLength;
      }
      const res = await fetch(base+'event', {method:'POST', redirect:'manual',
        headers:{Origin:origin,'Content-Type':'application/json'}, body:bytes.slice(0,size)});
      return failure(res.status === 204 ? 204 : 400);
    } catch { return failure(502); }
  }
  if (!['GET','HEAD'].includes(request.method)) return failure(405);
  const path = url.pathname.slice(3);
  if (!path) {
    url.pathname = '/paylasimlar';
    return Response.redirect(url.toString(), 301);
  }
  const json = path === 'archive.json';
  if (!json && !file.test(path)) return failure(404);
  try {
    const res = await fetch(base + path, {redirect:'manual'});
    if (!res.ok) return failure(res.status === 404 ? 404 : 502);
    const mime = res.headers.get('Content-Type') || '';
    if (!(json ? mime.startsWith('application/json') : /^(image\/|font\/woff2)/.test(mime))) return failure(502);
    const headers = new Headers({
      'Content-Type': mime,
      'Cache-Control': json ? 'no-store' : 'public, max-age=300',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox",
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex',
    });
    if(json)headers.set('X-Archive-Source','public-x');
    return new Response(request.method === 'HEAD' ? null : res.body, {headers});
  } catch {
    return failure(502);
  }
}
