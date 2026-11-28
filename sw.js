const V='rr-v2';
const CORE=["./", "index.html", "completo.html", "alianzas.html", "ciberseguridad.html", "problemas.html", "privacidad.html", "salud.html", "saneamiento.html", "rubro-agro.html", "rubro-comercio.html", "rubro-construccion.html", "rubro-educacion.html", "rubro-salud.html", "en/index.html", "en/completo.html", "assets/site.css", "assets/danze.css", "assets/forms.css", "assets/inner.css", "assets/common.js", "assets/fonts/albert-sans-latin-wght-normal.woff2", "assets/fonts/plus-jakarta-sans-latin-500-normal.woff2", "assets/fonts/plus-jakarta-sans-latin-600-normal.woff2", "assets/fonts/plus-jakarta-sans-latin-700-normal.woff2", "assets/fonts/plus-jakarta-sans-latin-800-normal.woff2", "assets/fonts/source-sans-3-latin-400-normal.woff2", "assets/fonts/source-sans-3-latin-600-normal.woff2", "assets/fonts/source-sans-3-latin-700-normal.woff2", "favicon.svg", "logo.svg", "marca-nombre.svg", "marca-nombre-navy.svg", "icons/icon-192.png", "offline.html","config.json"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(/\.(mp4|webm)$/.test(u.pathname))return;
  if(/config\.json$/.test(u.pathname)){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r)));return}
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('offline.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m=>{const n=fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>m);return m||n}));
});
