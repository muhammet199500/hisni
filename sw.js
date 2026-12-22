// «حصني»: يعمل دون إنترنت. الصفحة تُجلب من الشبكة أولًا (لتصل التحديثات)، وعند الانقطاع من النسخة المحفوظة.
// الخطوط والصور تُحفظ بعد أول تحميل. الصوت لا يُحفظ، ويحتاج إنترنت.
const V='hisni-v1-0ff5ece454';
const CORE=['./','index.html','manifest.webmanifest','icon.png','icon-192.png','icon-512.png','logo.webp','adhkar-3a954b07.js','nawm-1f5d92ba.js','app-cefe5a25.js','fonts/amiri-ar.woff2','fonts/amiriq-ar.woff2','fonts/garamond-la.woff2','fonts/garamond-lx.woff2','fonts/naskh-ar.woff2','fonts/readex-ar.woff2','fonts/readex-la.woff2','fonts/readex-lx.woff2','img/arch.webp','img/glow.webp','img/mist.webp','img/moon.webp','img/paper-dark.webp','img/paper-light.webp','img/scene-dawn.webp','img/scene-night.webp'];
// خطّان من موقع المنصة: يُحفظان إن أمكن، ولا يتعطل التثبيت بدونهما
const XF=['https://tevhidim.com/assets/fonts/amiri-quran-arabic-400-normal.woff2','https://tevhidim.com/assets/fonts/eb-garamond-latin-wght-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'}))).then(()=>Promise.all(XF.map(u=>c.add(new Request(u,{mode:'cors',credentials:'omit'})).catch(()=>{}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url); if(u.origin!==location.origin&&!XF.includes(r.url)) return;
  if(u.pathname.startsWith('/audio/')) return;            // الصوت من الشبكة دائمًا
  if(r.mode==='navigate'||u.pathname==='/'||u.pathname.endsWith('.html')){
    e.respondWith(fetch(r).then(res=>{if(res.ok&&res.type==='basic'){const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp))}return res}).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
});
