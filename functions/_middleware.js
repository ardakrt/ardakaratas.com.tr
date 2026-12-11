const origin = "https://video.ardakaratas.com.tr";

export async function onRequest({ request, next }) {
  const { pathname, search } = new URL(request.url);
  if (pathname !== "/imax" && !pathname.startsWith("/imax/")) return next();

  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  }
  if (pathname === "/imax") {
    return new Response(null, {
      status: 308,
      headers: { Location: "/imax/" + search },
    });
  }

  const upstream = new URL(origin);
  upstream.pathname = pathname;
  upstream.search = search;
  const headers = new Headers();
  for (const name of ["Range", "If-Range", "If-None-Match", "If-Modified-Since"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  try {
    return await fetch(upstream, {
      method: request.method,
      headers,
      redirect: "manual",
    });
  } catch {
    return new Response("Salon sunucusuna ulaşılamıyor.", {
      status: 502,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
}
