// Dextra Sinistra · funciona sin conexión. Sube VERSION al publicar cambios.
const VERSION = "ds-v61";
// v2.7: portada en la raíz (index.html, en.html) y la app en /app/ (app/index.html, app/en.html)
const PAGES = {es: "index.html", en: "en.html", app: "app/index.html", appEn: "app/en.html"};
const ASSETS = ["manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/maskable-512.png",
  "app/app-es.js?v=2.15", "app/app-en.js?v=2.15",   // v2.15: el código de la app va aparte para que Chrome lo guarde ya compilado; sube ?v= a la vez que en app/index.html y app/en.html
  "fonts/sans-400.woff", "fonts/sans-500.woff", "fonts/sans-600.woff", "fonts/mono-400.woff", "fonts/mono-500.woff"];
const NET_WAIT = 3500; // ms: con wifi de avión o de tren que no responde, se abre la copia guardada

// Cloudflare redirige /index.html → / y /en.html → /en. Una respuesta «redirigida» no sirve para abrir
// una página, así que se guarda siempre una copia limpia, pidiendo las direcciones sin redirección.
const clean = r => r.redirected ? r.blob().then(b => new Response(b, {status: r.status, statusText: r.statusText, headers: r.headers})) : Promise.resolve(r);
const pageUrl = k => ({"index.html": "./", "en.html": "en", "app/index.html": "app/", "app/en.html": "app/en"})[k];
// qué copia guarda cada dirección; otras páginas (privacidad) no se guardan con el nombre de ninguna de estas
const keyOf = url => {
  const p = url.pathname.replace(/\/index\.html$/, "/");
  if(/^\/app(\/|$)/.test(p)) return /^\/app\/en(\.html)?$/.test(p) ? PAGES.appEn : PAGES.app;
  if(p === "/") return PAGES.es;
  if(/^\/en(\.html)?$/.test(p)) return PAGES.en;
  return null;
};
const ALT = {"index.html": ["en.html", "app/index.html"], "en.html": ["index.html", "app/en.html"], "app/index.html": ["app/en.html"], "app/en.html": ["app/index.html"]};
const isHtml = r => r && r.ok && (r.headers.get("content-type") || "").includes("text/html");

async function savePage(c, key, r){ if(isHtml(r)) await c.put(key, await clean(r)); }

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await Promise.all(Object.values(PAGES).map(async k => {
      const r = await fetch(new Request(pageUrl(k), {cache: "reload"}));
      if(!isHtml(r)) throw new Error("page " + k);
      await savePage(c, k, r);
    }));
    await Promise.all(ASSETS.map(u => fetch(new Request(u, {cache: "reload"})).then(r => r.ok ? c.put(u, r) : null).catch(() => null)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function cachedPage(key){
  const c = await caches.open(VERSION);
  let r = await c.match(key);
  for(const k of ALT[key] || []){ if(r) break; r = await c.match(k); }
  if(!r){ for(const k of await caches.keys()){ r = await (await caches.open(k)).match(key); if(r) break; } }
  return r ? clean(r) : new Response("<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width'><body style='font:16px system-ui;padding:40px;background:#ECEFF4;color:#2E3440'>Dextra Sinistra: abre la app una vez con conexión para poder usarla sin ella.", {headers: {"Content-Type": "text/html; charset=utf-8"}});
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if(req.method !== "GET") return;
  const url = new URL(req.url);
  if(req.mode === "navigate"){
    // página: la red si contesta rápido (así se ven las versiones nuevas); si no hay red o tarda, la copia guardada
    const key = keyOf(url);
    if(!key){ e.respondWith(fetch(req).catch(() => caches.match(req).then(r => r || cachedPage(PAGES.es)))); return; }
    const net = fetch(url.href, {cache: "no-store", credentials: "same-origin"});
    e.waitUntil(net.then(r => caches.open(VERSION).then(c => savePage(c, key, r.clone()))).catch(() => {}));
    // v2.15: si ya hay copia guardada, se abre al instante y la red solo la actualiza para la próxima vez
    // (antes se esperaba a descargar la página entera, hasta 3,5 s con datos móviles, en cada apertura)
    e.respondWith(caches.open(VERSION).then(c => c.match(key)).then(hit => hit ? clean(hit) : new Promise(resolve => {
      let done = false;
      const fallback = () => { if(!done){ done = true; cachedPage(key).then(resolve); } };
      const t = setTimeout(fallback, NET_WAIT);
      net.then(r => { if(done) return; if(!r.ok && r.status >= 500){ fallback(); return; } clearTimeout(t); done = true; clean(r).then(resolve); })
         .catch(() => { clearTimeout(t); fallback(); });
    })));
    return;
  }
  // resto (iconos, fuentes de Google): caché primero; sin red y sin copia, se responde vacío en vez de esperar
  e.respondWith(caches.match(req).then(hit => hit || Promise.race([
    fetch(req).then(r => {
      if(r.ok || r.type === "opaque"){ const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); }
      return r;
    }),
    new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), url.origin === location.origin ? 15000 : NET_WAIT))
  ]).catch(() => new Response("", {status: 504}))));
});
