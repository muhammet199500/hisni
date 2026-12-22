// «حصني»: يعمل دون إنترنت. الصفحة تُجلب من الشبكة أولًا (لتصل التحديثات)، وعند الانقطاع من النسخة المحفوظة.
// الخطوط والصور تُحفظ بعد أول تحميل. الصوت لا يُحفظ، ويحتاج إنترنت.
const V='hisni-v1-1c40520892';
const CORE=['./','index.html','manifest.webmanifest','icon.png','icon-192.png','icon-512.png','logo.webp','app.js?v=8f8f998b','fonts/amiri-ar.woff2','fonts/amiriq-ar.woff2','fonts/garamond-la.woff2','fonts/garamond-lx.woff2','fonts/naskh-ar.woff2','fonts/readex-ar.woff2','fonts/readex-la.woff2','fonts/readex-lx.woff2','img/arch.webp','img/glow.webp','img/mist.webp','img/moon.webp','img/paper-dark.webp','img/paper-light.webp','img/scene-dawn.webp','img/scene-night.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url); if(u.origin!==location.origin) return;
  if(u.pathname.startsWith('/audio/')) return;            // الصوت من الشبكة دائمًا
  if(r.mode==='navigate'||u.pathname==='/'||u.pathname.endsWith('.html')){
    e.respondWith(fetch(r).then(res=>{if(res.ok&&res.type==='basic'){const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp))}return res}).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
});
