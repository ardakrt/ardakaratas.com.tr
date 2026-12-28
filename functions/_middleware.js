// Only public archive data and images. Never forward browser cookies or credentials.
const base = 'https://arda-gateway.ardakaratas.com.tr/public-x/';
const file = /^assets\/[a-zA-Z0-9_-]+\.(?:png|jpe?g|webp|ico|svg|gif|woff2)$/;
const failure = status => new Response(null, {status, headers:{'Cache-Control':'no-store'}});

export async function onRequest({request, next}) {
  const url = new URL(request.url);
  if (!url.pathname.startsWith('/x/')) return next();
  if (!['GET','HEAD'].includes(request.method)) return failure(405);
  const path = url.pathname.slice(3);
  if (!path) {
    url.pathname = '/x';
    return Response.redirect(url.toString(), 308);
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
    return new Response(request.method === 'HEAD' ? null : res.body, {headers});
  } catch {
    return failure(502);
  }
}
