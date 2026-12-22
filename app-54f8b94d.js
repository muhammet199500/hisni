

const PAGE_URL='https://azkar.tevhidim.com/';
const UI={
 ar:{title:'حصني',subtitle:'أذكار الصباح والمساء',morning:'أذكار الصباح',evening:'أذكار المساء',sleep:'أذكار النوم',
  cont:'تابع من حيث توقّفت',doneToday:'أتممتها اليوم',prev:'السابق',next:'التالي',fadl:'فضله:',src:'التخريج',fromBook:'من «حصن المسلم»',
  inT:'ثبّت «حصني» على هاتفك',inS:'يُفتح كتطبيق، والأذكار تعمل دون إنترنت',inGo:'تثبيت',inIos:'اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية»',inOk:'حسنًا',lang:'اللغة',voice:'القارئ',v1:'القارئ الأول',v2:'القارئ الثاني',theme:'المظهر',auto:'تلقائي',day:'نهار',night:'ليل',view:'العرض',one:'ذكر واحد',seq:'متتابعة',size:'حجم الخط',calm:'القراءة الهادئة',on:'تشغيل',off:'إيقاف',
  shareOne:'مشاركة هذا الذكر عبر واتساب',sharePage:'مشاركة رابط الصفحة عبر واتساب',home:'الرئيسية',restart:'ابدأ هذه القائمة من جديد',accept:'تقبّل الله منك',
  book:n=>'حصن المسلم من أذكار الكتاب والسنة، الذكر رقم '+n,
  credits:'منصة Tevhidim · وتواصوا بالحق',
  shareTail:'— حصني',pageMsg:'حصني — أذكار الصباح والمساء'},
 tr:{title:'Kalkanım',subtitle:'Sabah ve Akşam Zikirleri',morning:'Sabah Zikirleri',evening:'Akşam Zikirleri',sleep:'Uyku Zikirleri',
  cont:'Kaldığın yerden devam et',doneToday:'Bugün tamamlandı',prev:'Önceki',next:'Sonraki',fadl:'Fazileti:',src:'Kaynak',fromBook:"Hisnu'l-Muslim'den",
  inT:'Kalkanım’ı telefonuna kur',inS:'Uygulama gibi açılır; zikirler internetsiz çalışır',inGo:'Kur',inIos:'Paylaş düğmesine, sonra «Ana Ekrana Ekle»ye dokun',inOk:'Tamam',lang:'Dil',voice:'Okuyucu',v1:'Birinci okuyucu',v2:'İkinci okuyucu',theme:'Görünüm',auto:'Otomatik',day:'Gündüz',night:'Gece',view:'Görünüm şekli',one:'Tek zikir',seq:'Art arda',size:'Yazı boyutu',calm:'Sakin okuma',on:'Açık',off:'Kapalı',
  shareOne:"Bu zikri WhatsApp'ta paylaş",sharePage:"Sayfa bağlantısını WhatsApp'ta paylaş",home:'Ana sayfa',restart:'Bu listeyi baştan başlat',accept:'Allah kabul etsin',
  book:n=>"Hisnu'l-Muslim, zikir no: "+n,
  credits:'Tevhidim · Ve Tevâsav bi’l-Hak',
  shareTail:'— Kalkanım',pageMsg:'Kalkanım — Sabah ve akşam zikirleri'}
};
function toAr(n){return String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])}
const LISTS={m:ITEMS.filter(x=>x.list==='m'||x.list==='b'),e:ITEMS.filter(x=>x.list==='e'||x.list==='b'),s:ITEMS.filter(x=>x.list==='s')};
const listName=l=>t(l==='m'?'morning':l==='e'?'evening':'sleep');
const SIZES=[.85,1,1.15,1.3,1.45];
const R2_ON=true;    // أُعيد بقرار المالك 2026-12-16 قبل اكتمال الفحص؛ مقطع 81 مساءً مستثنى لأنه معروف الخطأ
const KEY='hisni-v1';
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
let S={theme:'auto',lang:'ar',voice:'d',view:'one',size:1,calm:false,m:{date:'',idx:0,c:{},fin:false},e:{date:'',idx:0,c:{},fin:false},s:{date:'',idx:0,c:{},fin:false}};
try{const r=localStorage.getItem(KEY); if(r) S=Object.assign(S,JSON.parse(r));}catch(e){}
if(!['ar','tr','both'].includes(S.mode)) S.mode=S.lang;
if(!R2_ON) S.voice='d';
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function fresh(l){if(S[l].date!==today()) S[l]={date:today(),idx:0,c:{},fin:false}}
const $=id=>document.getElementById(id), B=document.body;
const t=k=>UI[S.lang][k];
const recommended=()=>{const h=new Date().getHours(); return (h>=3&&h<14)?'m':'e'};
let cur=recommended(), seqBuilt='';

/* ===== المظهر واللغة ===== */
function applyTheme(){
  const th = S.theme==='auto' ? (B.dataset.sec==='e'?'dark':'light') : S.theme;
  B.dataset.theme=th;
  document.querySelector('meta[name=theme-color]').content = th==='dark'?'#121310':'#F4F1E8';
  sel('seg-theme',S.theme);
}
function sel(id,v){document.querySelectorAll('#'+id+' button').forEach(b=>b.classList.toggle('sel',b.dataset.v===String(v)))}
function applyLang(){
  const L=S.lang; B.dataset.lang=L; document.documentElement.lang=L; document.documentElement.dir=L==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-t]').forEach(el=>{const v=UI[L][el.dataset.t]; if(typeof v==='string') el.textContent=v;});
  document.title = L==='ar' ? 'حصني — أذكار الصباح والمساء' : 'Kalkanım — Sabah ve Akşam Zikirleri';
  const NV=k=>'<span class="ic"><svg><use href="#i-chev"/></svg></span><span class="lb">'+t(k)+'</span>'; $('prev').innerHTML=NV('prev'); $('next').innerHTML=NV('next');
  const A=L==='ar'?{more:'الإعدادات',s:['أصغر','الأصل','أكبر']}:{more:'Ayarlar',s:['Küçült','Varsayılan','Büyüt']};
  document.querySelectorAll('.more').forEach(b=>b.setAttribute('aria-label',A.more));
  document.querySelectorAll('#seg-size button').forEach((b,i)=>b.setAttribute('aria-label',A.s[i]));
  $('listen').setAttribute('aria-label',L==='ar'?'استمع':'Dinle');
  $('all').setAttribute('aria-label',L==='ar'?'استمع للأذكار كلها متتابعة':'Tüm zikirleri art arda dinle'); $('seek').setAttribute('aria-label',L==='ar'?'موضع الاستماع':'Dinleme konumu');
  sel('seg-lang',S.mode); sel('seg-voice',S.voice); if(!R2_ON) $('opt-voice').style.display='none'; B.dataset.mode=S.mode; hints();
}
function applyOpts(){
  B.classList.toggle('calm',!!S.calm); sel('seg-calm',S.calm?1:0);
  B.classList.toggle('seq',S.view==='seq'); sel('seg-view',S.view);
  document.documentElement.style.setProperty('--scale',SIZES[S.size]);
}
function hints(){
  const rec=recommended();
  ['m','e','s'].forEach(l=>{
    const s=S[l],h=$('hint-'+l); document.querySelector('.choice[data-list="'+l+'"]').classList.toggle('rec',l===rec);
    h.textContent = s.date!==today() ? '' : (s.fin ? t('doneToday') : ((s.idx>0||Object.keys(s.c).length) ? t('cont') : ''));
  });
}
function setSec(l){
  if(l==='e'){ const n=document.querySelector('.land-n'); if(n&&!n.src) n.src=n.dataset.src; }
  B.dataset.sec=l; applyTheme();
}
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function placeGlow(){ const h=document.querySelector('.hero'), f=document.querySelector('.frame'); if(!h||!f) return;
  const hr=h.getBoundingClientRect(), fr=f.getBoundingClientRect(); h.style.setProperty('--cy',((fr.top-hr.top)+fr.height*0.56)+'px'); }

/* ===== التنقّل بين الشاشات ===== */
// ===== التثبيت كتطبيق =====
let instEv=null;
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=()=>{const ua=navigator.userAgent; const dev=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1); return dev&&/Safari\//.test(ua)&&!/FBAN|FBAV|Instagram|Line\/|GSA\//.test(ua);};
function instSnoozed(){try{const t=+localStorage.getItem('hisni-inst')||0;return Date.now()-t<7*864e5}catch(e){return false}}
function instShow(){
  if(isStandalone()||instSnoozed()) return;
  const ios=isIOS()&&!instEv; if(!instEv&&!ios) return;
  $('inst-t').textContent=t('inT'); $('inst-s').textContent=ios?t('inIos'):t('inS');
  $('inst-go').textContent=ios?t('inOk'):t('inGo'); $('inst').dataset.ios=ios?1:0; $('inst').classList.add('on');
}
function instHide(snooze){$('inst').classList.remove('on'); if(snooze){try{localStorage.setItem('hisni-inst',String(Date.now()))}catch(e){}}}
addEventListener('beforeinstallprompt',e=>{e.preventDefault(); instEv=e; setTimeout(instShow,1200);});
addEventListener('appinstalled',()=>{instEv=null; instHide(true);});
function show(id){if(advT){clearTimeout(advT);advT=0;} if(id!=='read') stopAudio(); if(id==='home') stopAll(); document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id)); B.classList.toggle('reading',id!=='home');}
function openList(l){
  cur=l; fresh(l); if(S[l].fin){S[l].fin=false; S[l].idx=LISTS[l].length-1;}
  save(); setSec(l==='s'?'e':l); B.classList.toggle('cur-s',l==='s'); $('ftitle').textContent = listName(l);
  buildDots(); renderRead(false); show('read');
  try{history.pushState({r:1},'')}catch(e){}
}
function goHome(){closeSheets(); setSec(recommended()); hints(); show('home');}
function back(){ if(history.state&&history.state.r) history.back(); else goHome(); }

/* ===== النص ===== */
function esc(s){return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function fmtAr(s){
  return esc(s).replace(/([^\s﴿]+) (\u06DD[٠-٩]+)/g,'<span class="nw">$1\u00A0$2</span>').replace(/﴿[^﴾]*﴾/g,m=>'<span class="q">'+m+'</span>').replace(/⟦([^⟧]*)⟧/g,'<span class="q">$1</span>');
}
function textOf(it,L){
  const ev=cur==='e'; L=L||S.lang;
  if(L==='ar') return it.arParts || it.ar || (ev?it.arE:it.arM);
  return it.trParts || it.tr || (ev?it.trE:it.trM);
}
function paras(it,L){const tx=textOf(it,L), parts=Array.isArray(tx)?tx:tx.split('\n'); return {h:parts.map(p=>'<p>'+(L==='ar'?fmtAr(p):esc(p))+'</p>').join(''), len:parts.join(' ').length};}
function dhikrHTML(it){
  // qParts: السورتان كاملتين في الذكر 110، وqTr معناهما من Tevhid Meali: التركي وحده في وضع التركي، وتحت كل سورة في وضع «معًا»
  const qa=p=>'<div class="ar qp long" lang="ar" dir="rtl"><p>'+fmtAr(p)+'</p></div>',
    qt=s=>'<div class="tr qt" lang="tr"><h4>'+esc(s.t)+'</h4>'+s.v.map((v,i)=>'<p>'+(i?'<b>'+i+'</b> ':'')+esc(v)+'</p>').join('')+'</div>';
  const q=(it.qParts||[]).map((p,i)=>(S.mode==='tr'?'':qa(p))+(S.mode==='ar'?'':qt(it.qTr[i]))).join('');
  if(S.mode==='both'){const a=paras(it,'ar'), b=paras(it,'tr');
    return {html:'<div class="ar'+(a.len>110?' long':'')+'" lang="ar">'+a.h+'</div><div class="tr" lang="tr">'+b.h+'</div>'+q, len:0};}
  const L=S.mode==='tr'?'tr':'ar', d=paras(it,L); return {html:d.h+q, len:d.len+(q?999:0)};
}
function sideHTML(it){
  const f=S.lang==='ar'?it.fadlAr:it.fadlTr;
  return f ? {cls:'side',html:'<b>'+t('fadl')+'</b> '+esc(f)} : {cls:'side src',html:esc(t('src'))};
}
const curItem=()=>LISTS[cur][S[cur].idx];

/* ===== ذكر واحد ===== */
function buildDots(){const d=$('dots'); d.innerHTML=''; LISTS[cur].forEach(()=>d.appendChild(document.createElement('i')));}
function paintDots(){const st=S[cur]; [...$('dots').children].forEach((el,i)=>{const it=LISTS[cur][i]; el.className=i===st.idx?'now':((st.c[it.id]||0)>=it.count?'done':'');});}
function fillCard(){
  const it=curItem(), d=dhikrHTML(it), s=sideHTML(it);
  $('dhikr').innerHTML=d.html; $('dhikr').classList.toggle('long',d.len>110);
  let note=S.lang==='ar'?it.noteAr:it.noteTr;
  $('listen').style.visibility=hasAudio(it)?'':'hidden';
  if(S.voice!=='r2' && cur==='e' && AVAR.includes(it.id)) note=(note?note+' · ':'')+(S.lang==='ar'?'التسجيل الصوتي يقرأ صيغة الصباح ثم يذكر ما يتغيّر في المساء':'Ses kaydı sabah metnini okur, ardından akşamdaki farkı söyler');
  if(S.voice!=='r2' && cur==='e' && AMORN.includes(it.id)) note=(note?note+' · ':'')+(S.lang==='ar'?'التسجيل الصوتي بصيغة الصباح، وصيغة المساء في النص أعلاه':'Ses kaydı sabah metnini okur; akşam okunuşu yukarıdaki metindedir');
  $('note').textContent=note||''; $('note').style.display=note?'':'none';
  $('side').className=s.cls; $('side').innerHTML=s.html;
  fit();
}
function fit(){
  if(S.view!=='one') return;
  const wide=innerWidth>=960, stage=$('stage'), box=$('fit'), both=S.mode==='both', AR=both||S.mode==='ar', max=AR?(wide?46:34):(wide?32:24), min=both?(wide?30:23):(AR?14:12);
  let lo=min,hi=max,best=min; stage.style.overflowY='hidden'; stage.classList.remove('over');
  while(hi-lo>0.25){const mid=(lo+hi)/2; box.style.setProperty('--s',mid+'px'); if(box.scrollHeight<=stage.clientHeight){best=mid;lo=mid}else hi=mid;}
  let size=best*SIZES[S.size]; box.style.setProperty('--s',size+'px');
  // نص لا يتسع حتى بأصغر خط (كالسورتين في الذكر 110): خط مريح للقراءة مع التمرير، بدل تصغيره
  if(best===min && box.scrollHeight>stage.clientHeight+1){ size=Math.max(min,AR?(wide?30:22):(wide?24:18))*SIZES[S.size]; box.style.setProperty('--s',size+'px'); }
  const over=box.scrollHeight>stage.clientHeight+1;
  stage.classList.toggle('over',over);
  stage.style.overflowY=over?'auto':'hidden'; stage.style.justifyContent=over?'flex-start':'center'; if(over) stage.scrollTop=0;
  window.__fit={id:curItem().id,size:+size.toFixed(2),over};
}
function paintRing(btn,it){
  const n=S[cur].c[it.id]||0, C=2*Math.PI*62, arc=btn.querySelector('.arc');
  arc.style.strokeDasharray=C; arc.style.strokeDashoffset=C*(1-Math.min(n,it.count)/it.count);
  const left=Math.max(it.count-n,0); btn.querySelector('.num').textContent=left;   // الرقم = المتبقي
  const done=n>=it.count; btn.classList.toggle('complete',done); btn.setAttribute('aria-label',done?(S.lang==='ar'?'تمّ — اضغط للتالي':'Tamamlandı — sonraki'):(S.lang==='ar'?'المتبقي ':'Kalan ')+left);
  return done;
}
/* ===== الاستماع: يُحمَّل عند الطلب فقط، ولا يُشغَّل تلقائيًا، ولا يمسّ العدّاد ===== */
const AVAR=[77,78,89,90];   // في المساء: التسجيل الكامل (صيغة الصباح ثم «وإذا أمسى قال…»)
const AMORN=[80,81];        // تسجيل الدريهم بصيغة الصباح فقط
let AU=null, AUkey=null;
const R2={m:[75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],e:[75,76,77,78,79,80,82,83,84,85,86,87,88,89,90,91,92,96,97]};  // 81 مساءً: المقطع فيه جزء من الذكر 89
const NAWM_URL='https://tevhidim.com/media/azkar-nawm.mp4';   // الملف في مستودع المنصة docs/media (رُفع هناك بموافقة المالك 2026-12-22)
const NAWM={"106a":[69.8,73.9],"106b":[73.9,78.1],"106c":[78.1,82.1],"102":[91.2,107.3],"103":[109.0,127.4],"105":[129.2,132.8],"108":[134.5,146.2],"107":[147.9,190.7],"111":[195.4,220.4],"109":[230.3,255.6],"104":[257.4,263.7]};   // أذكار النوم: تسجيل واحد متصل؛ لكل بطاقة موضعها فيه بالثواني
const hasAudio=it=>cur==='s'?!!NAWM[it.id]:(S.voice==='r2'?R2[cur].includes(it.id):true);
function audioSrc(it){
  if(cur==='s') return NAWM_URL;
  if(S.voice==='r2') return 'audio/r2/'+it.id+(cur==='e'?'-e':'')+'.mp4';
  return 'audio/'+it.id+(cur==='e'&&AVAR.includes(it.id)?'-e':'')+'.mp4';}
function stopAudio(){
  if(AU){AU.pause(); AU.removeAttribute('src'); AU.load(); AU=null;} AUkey=null;
  const b=$('listen'), pr=$('aprog'); b.classList.remove('playing','loading','err'); pr.classList.remove('on'); pr.style.transform='scaleX(0)';
}
function listen(){
  const it=curItem(), b=$('listen'), pr=$('aprog'), key=cur+it.id, g=cur==='s'?NAWM[it.id]:null;   // g: [بداية، نهاية] داخل تسجيل النوم
  if(AU && AUkey===key){ AU.paused ? AU.play().catch(()=>{}) : AU.pause(); return; }
  stopAudio(); stopAll(true); AUkey=key; AU=new Audio(); AU.preload='none'; AU.src=audioSrc(it); b.classList.add('loading');
  AU.onplaying=()=>{b.classList.remove('loading'); b.classList.add('playing'); pr.classList.add('on');};
  AU.onpause=()=>b.classList.remove('playing');
  if(g) AU.onloadedmetadata=()=>{ if(AU) AU.currentTime=g[0]; };
  AU.ontimeupdate=()=>{ if(!AU || !AU.duration) return;
    const a=g?g[0]:0, z=g?g[1]:AU.duration, p=Math.min(1,Math.max(0,(AU.currentTime-a)/(z-a)));
    if(g && AU.currentTime>=g[1]){ AU.pause(); AU.onended(); return; }
    pr.style.transform='scaleX('+p.toFixed(3)+')'; };
  AU.onended=()=>{b.classList.remove('playing'); pr.classList.remove('on'); pr.style.transform='scaleX(0)'; AU.currentTime=g?g[0]:0;};
  AU.onerror=()=>{b.classList.remove('loading','playing'); b.classList.add('err');};
  AU.play().catch(()=>{});
}
/* ===== استمع للكل: يبدأ بضغطة المستخدم فقط، ويقرأ مقاطع القائمة متتابعة كما سُجّلت، ولا يمسّ العدّاد ولا الشاشة ===== */
const DUR={"75.mp4":74.5,"76.mp4":90.58,"77-e.mp4":53.86,"77.mp4":40.9,"78-e.mp4":22.96,"78.mp4":12.45,"79.mp4":26.39,"80.mp4":21.19,"81.mp4":10.31,"82.mp4":31.07,"83.mp4":9.88,"84.mp4":35.84,"85.mp4":26.8,"86.mp4":11.35,"87.mp4":13.01,"88.mp4":14.99,"89-e.mp4":20.88,"89.mp4":10.0,"90-e.mp4":22.48,"90.mp4":14.06,"91.mp4":5.02,"92.mp4":17.58,"93.mp4":13.84,"94.mp4":14.97,"95.mp4":11.01,"96.mp4":7.71,"97.mp4":9.94,"98.mp4":9.58,"r2/75-e.mp4":67.46,"r2/75.mp4":66.54,"r2/76-e.mp4":78.92,"r2/76.mp4":78.7,"r2/77-e.mp4":39.21,"r2/77.mp4":38.89,"r2/78-e.mp4":14.33,"r2/78.mp4":9.77,"r2/79-e.mp4":28.67,"r2/79.mp4":27.7,"r2/80-e.mp4":22.2,"r2/80.mp4":25.0,"r2/81-e.mp4":8.78,"r2/81.mp4":13.2,"r2/82-e.mp4":33.84,"r2/82.mp4":33.5,"r2/83-e.mp4":10.16,"r2/83.mp4":12.92,"r2/84-e.mp4":39.28,"r2/84.mp4":37.83,"r2/85-e.mp4":30.92,"r2/85.mp4":28.77,"r2/86-e.mp4":13.5,"r2/86.mp4":10.95,"r2/87-e.mp4":14.26,"r2/87.mp4":14.92,"r2/88-e.mp4":16.39,"r2/88.mp4":17.65,"r2/89-e.mp4":9.72,"r2/89.mp4":9.97,"r2/90-e.mp4":14.64,"r2/90.mp4":14.65,"r2/91-e.mp4":8.24,"r2/91.mp4":5.31,"r2/92-e.mp4":9.48,"r2/92.mp4":10.49,"r2/93.mp4":16.98,"r2/94.mp4":18.52,"r2/95.mp4":9.76,"r2/96-e.mp4":7.31,"r2/96.mp4":7.93,"r2/97-e.mp4":12.13,"https://tevhidim.com/media/azkar-nawm.mp4":316.1};   // مدة كل مقطع بالثواني، تُحسب عند البناء
let ALL=null, APOS=0, seeking=false;   // APOS: الموضع بالثواني في التسجيل المتتابع كله
const allList=()=>cur==='s'?[{id:'nawm'}]:LISTS[cur].filter(hasAudio),   // النوم: التسجيل كاملًا بلا تقطيع
   durOf=it=>DUR[audioSrc(it).replace('audio/','')]||0;
const sumDur=(list,n)=>list.slice(0,n).reduce((a,it)=>a+durOf(it),0);
const mmss=x=>{x=Math.max(0,Math.floor(x)); return String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0');};
function locate(list,pos){ let i=0; while(i<list.length-1 && pos>=durOf(list[i])){pos-=durOf(list[i]); i++;} return [i,Math.max(0,pos)]; }
function paintPlayer(){
  const list=allList(), tot=sumDur(list,list.length), k=$('seek'), p=Math.min(APOS,tot);
  k.max=Math.max(1,Math.floor(tot)); if(!seeking) k.value=Math.floor(p);
  k.style.setProperty('--p',(tot?p/tot*100:0).toFixed(2)+'%'); k.setAttribute('aria-valuetext',mmss(p)+' / '+mmss(tot));
  $('t-cur').textContent=mmss(p); $('t-tot').textContent=mmss(tot);
}
function stopAll(keep){   // keep: يحفظ الموضع ليُكمل منه
  if(ALL){const el=ALL.el; ALL=null; el.pause(); el.removeAttribute('src'); el.load();}
  $('all').classList.remove('playing','loading','err');
  if(!keep) APOS=0;
  paintPlayer();
  try{ if('mediaSession' in navigator) navigator.mediaSession.metadata=null; }catch(e){}
}
function playAll(){
  if(ALL && ALL.l===cur && ALL.v===S.voice){ ALL.el.paused ? ALL.el.play().catch(()=>{}) : ALL.el.pause(); return; }
  stopAudio(); stopAll(true);
  const list=allList(); if(!list.length) return;
  const el=new Audio(), b=$('all'), me={el,list,i:0,off:0,l:cur,v:S.voice,bad:0}; ALL=me; el.preload='auto';
  const load=(i,off,play)=>{
    me.i=i; me.off=off||0; el.src=audioSrc(list[i]);
    if(play){ b.classList.add('loading'); el.play().catch(()=>{}); }
    const nx=list[i+1]; if(nx && !isIOS()) fetch(audioSrc(nx)).catch(()=>{});   // تجهيز المقطع التالي لتقليل الفاصل
    try{ if('mediaSession' in navigator) navigator.mediaSession.metadata=new MediaMetadata({title:listName(me.l)+(list.length>1?' · '+(i+1)+'/'+list.length:''),artist:t('title'),artwork:[{src:'icon-192.png',sizes:'192x192',type:'image/png'}]}); }catch(e){}
  };
  me.seek=pos=>{ const [i,off]=locate(list,pos); if(i===me.i && el.readyState>=1){ me.off=0; el.currentTime=off; } else load(i,off,!el.paused); };
  const step=()=>{ if(ALL!==me) return; if(me.i<list.length-1) load(me.i+1,0,true); else stopAll(); };
  el.onloadedmetadata=()=>{ if(ALL===me && me.off){ el.currentTime=me.off; me.off=0; } };
  el.ontimeupdate=()=>{ if(ALL!==me || seeking || me.off) return; APOS=sumDur(list,me.i)+Math.min(el.currentTime,durOf(list[me.i])); paintPlayer(); };
  el.onplaying=()=>{ if(ALL!==me) return; me.bad=0; b.classList.remove('loading','err'); b.classList.add('playing'); };
  el.onpause=()=>{ if(ALL===me && !el.ended) b.classList.remove('playing','loading'); };
  el.onended=step;
  el.onerror=()=>{ if(ALL!==me) return; if(++me.bad>=2){ stopAll(true); b.classList.add('err'); return; } step(); };   // مقطع معطوب: يتخطاه، ومقطعان متتاليان: يتوقف
  const [i0,o0]=locate(list,APOS); load(i0,o0,true);
}
$('seek').addEventListener('input',e=>{ seeking=true; APOS=+e.target.value; paintPlayer(); });
$('seek').addEventListener('change',e=>{ seeking=false; APOS=+e.target.value; if(ALL) ALL.seek(APOS); paintPlayer(); });   // السحب لا يبدأ الصوت من نفسه
function renderRead(animate){
  stopAudio(); paintPlayer();
  if(S.view==='seq'){ buildFlow(); return; }
  const go=()=>{fillCard(); paintRing($('counter'),curItem()); paintDots(); $('prev').disabled=S[cur].idx===0;};
  if(animate && !matchMedia('(prefers-reduced-motion: reduce)').matches){ $('stage').classList.add('fade'); setTimeout(()=>{go(); $('stage').classList.remove('fade');},200); } else go();
}
let advT=0, lockUntil=0;
function move(dir){
  if(advT){clearTimeout(advT); advT=0;}
  const s=S[cur], n=LISTS[cur].length;
  if(dir>0 && s.idx===n-1){ finish(); return; }
  s.idx=Math.max(0,Math.min(n-1,s.idx+dir)); save(); renderRead(true);
}
function finish(){ S[cur].fin=true; save(); show('end'); }
function pulse(el){el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse'); try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}
function tap(fromScreen){
  if(advT || Date.now()<lockUntil) return;   // أثناء الانتقال التلقائي لا تُحسب لمسة على الذكر التالي
  const it=curItem(), c=S[cur].c, n=c[it.id]||0;
  if(n>=it.count){ if(fromScreen) return; lockUntil=Date.now()+400; move(1); return; }   // ذكر مكتمل: لمس الشاشة لا ينقل، وزر العدّاد ينقل
  c[it.id]=n+1; save(); pulse($('counter')); paintRing($('counter'),it); paintDots();
  if(n+1>=it.count){ const l0=cur, i0=S[cur].idx;
    advT=setTimeout(()=>{advT=0; if(!$('read').classList.contains('on')||S.view!=='one'||cur!==l0||S[cur].idx!==i0) return; lockUntil=Date.now()+400; move(1);},650); }   // اكتمل العدد: ينتقل تلقائيًا
}
/* العدّ بلمس أي مكان في شاشة القراءة عدا الأزرار؛ السحب لتمرير النص وتحديد النص لا يُحسبان */
const selected=()=>{try{return String(getSelection())!==''}catch(e){return false}};
$('read').addEventListener('click',e=>{
  if(S.view!=='one' || !$('read').classList.contains('on') || document.querySelector('.sheet.on')) return;
  if(e.target.closest('button,a,[role=button],input,select,.sheet,.player') || selected()) return;
  if(window.__fit && window.__fit.over) return;   // نص طويل يُمرَّر (كالسورتين): العدّ بزر العدّاد وحده، حتى لا تنقل لمسةٌ عابرة القارئ
  tap(true);
});

/* ===== القراءة المتتابعة ===== */
const RING='<svg class="ring" viewBox="0 0 132 132" aria-hidden="true"><circle class="track" cx="66" cy="66" r="62" fill="none" stroke-width="4"/><circle class="arc" cx="66" cy="66" r="62" fill="none" stroke-width="6"/></svg><span class="num">0</span><svg class="check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function buildFlow(){
  const key=cur+S.lang; const f=$('flow');
  if(seqBuilt!==key){
    f.innerHTML=LISTS[cur].map((it,i)=>{const d=dhikrHTML(it), s=sideHTML(it), note=S.lang==='ar'?it.noteAr:it.noteTr;
      return '<article class="it" data-i="'+i+'">'+(note?'<div class="note">'+esc(note)+'</div>':'')+'<div class="dhikr'+(d.len>110?' long':'')+'">'+d.html+'</div><div class="'+s.cls+'" data-src="'+i+'" role="button" tabindex="0">'+s.html+'</div><div class="row"><button class="counter mc" data-c="'+i+'">'+RING+'</button></div></article>';}).join('')
      +'<div style="text-align:center;padding:10px 0 20px"><button class="pill" id="flow-end">'+esc(t('accept'))+'</button></div>';
    seqBuilt=key;
    const el=f.querySelector('.it[data-i="'+S[cur].idx+'"]'); f.style.scrollBehavior='auto'; f.scrollTop=0; if(el&&S[cur].idx>0) f.scrollTop=el.getBoundingClientRect().top-f.getBoundingClientRect().top-8; f.style.scrollBehavior='';
  }
  f.querySelectorAll('.it').forEach(a=>{const it=LISTS[cur][+a.dataset.i]; a.classList.toggle('finished',paintRing(a.querySelector('.mc'),it));});
}
$('flow').addEventListener('click',e=>{
  const b=e.target.closest('.mc'); const s=e.target.closest('[data-src]');
  if(e.target.id==='flow-end'){ finish(); return; }
  if(s){ openSource(LISTS[cur][+s.dataset.src]); return; }
  let btn=b;
  if(!btn){ const a=e.target.closest('.it'); if(!a || e.target.closest('button,a') || selected()) return; btn=a.querySelector('.mc'); }
  const i=+btn.dataset.c, it=LISTS[cur][i], c=S[cur].c, n=c[it.id]||0;
  if(n>=it.count) return;
  c[it.id]=n+1; S[cur].idx=i; save(); pulse(btn);
  btn.closest('.it').classList.toggle('finished',paintRing(btn,it));
  if(n+1>=it.count) setTimeout(()=>{   // اكتمل العدد: ينزل إلى الذكر التالي
    const f=$('flow'), nx=f.querySelector('.it[data-i="'+(i+1)+'"]')||$('flow-end'); if(!nx) return;
    const top=nx.getBoundingClientRect().top-f.getBoundingClientRect().top+f.scrollTop-8;
    f.scrollTo({top, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  },500);
});

/* ===== الأوراق والمشاركة ===== */
function openSheet(id){ if(id==='settings') setShare(); $('veil').classList.add('on'); $(id).classList.add('on');}
function closeSheets(){$('veil').classList.remove('on'); document.querySelectorAll('.sheet').forEach(s=>s.classList.remove('on'));}
function openSource(it){
  it=it||curItem(); const L=S.lang, f=L==='ar'?it.fadlAr:it.fadlTr;
  $('src-fadl').textContent=f||''; $('src-fadl').style.display=f?'':'none';
  $('src-ref').textContent=L==='ar'?it.srcAr:it.srcTr; $('src-book').textContent=t('book')(it.ref||it.id);
  openSheet('source');
}
function plain(it){
  const tx=textOf(it); const s=((Array.isArray(tx)?tx.join('\n'):tx)+(it.qParts?'\n'+(S.lang==='tr'?it.qTr.map(s=>s.t+'\n'+s.v.map((v,i)=>(i?i+'. ':'')+v).join('\n')):it.qParts).join('\n\n'):'')).replace(/[⟦⟧]/g,'');
  const note=S.lang==='ar'?it.noteAr:it.noteTr;
  return s+(note?'\n'+note:'')+'\n\n'+t('shareTail')+'\n'+PAGE_URL;
}
const waURL=text=>'https://wa.me/?text='+encodeURIComponent(text);
function setShare(){ const it=S.view==='seq'?LISTS[cur][S[cur].idx]:curItem(); $('share-one').href=waURL(plain(it)); $('share-page').href=waURL(t('pageMsg')+'\n'+PAGE_URL); }

/* ===== الأحداث ===== */
document.querySelectorAll('[data-list]').forEach(b=>b.onclick=()=>{
  const l=b.dataset.list, sc=l==='s'?'e':l;
  if(l==='s' && !still()){ sleepIn(); return; }
  if(B.dataset.sec===sc||still()){ openList(l); return; }
  setSec(sc); setTimeout(()=>openList(l),1100);   // الأجواء تتحول أولًا ثم يفتح القسم
});
function sleepIn(){
  const d=$('dim'), m=d.querySelector('img'), w=document.querySelector('.moonw'), r=w&&w.getBoundingClientRect();
  const ok=r&&r.bottom>0&&r.top<innerHeight;
  m.style.left=(ok?r.left:innerWidth/2-32)+'px'; m.style.top=(ok?r.top:Math.round(innerHeight*.18))+'px';
  setSec('e'); d.className=''; void d.offsetWidth; d.classList.add('on');
  setTimeout(()=>{ openList('s'); d.classList.add('out'); setTimeout(()=>{d.className='';},850); },1750);
}
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openSheet(b.dataset.open));
$('veil').onclick=closeSheets;
$('end-home').onclick=back;
$('go-home').onclick=()=>{closeSheets(); back();};
$('restart').onclick=()=>{closeSheets(); S[cur]={date:today(),idx:0,c:{},fin:false}; save(); seqBuilt=''; show('read'); renderRead(true);};
$('share-one').addEventListener('click',()=>setTimeout(closeSheets,50));
$('share-page').addEventListener('click',()=>setTimeout(closeSheets,50));
$('listen').onclick=listen; $('all').onclick=playAll;
$('seg-voice').onclick=e=>{const v=e.target.dataset.v; if(!v)return; if(v!==S.voice) stopAll(); S.voice=v; save(); sel('seg-voice',v); if(B.classList.contains('reading')) renderRead(false);};
$('seg-lang').onclick=e=>{const v=e.target.dataset.v; if(!v)return; S.mode=v; if(v!=='both') S.lang=v; save(); applyLang(); seqBuilt=''; if(B.classList.contains('reading')){$('ftitle').textContent=listName(cur); renderRead(false);}};
$('seg-theme').onclick=e=>{const v=e.target.dataset.v; if(!v)return; S.theme=v; save(); applyTheme();};
$('seg-view').onclick=e=>{const v=e.target.dataset.v; if(!v)return; S.view=v; save(); applyOpts(); seqBuilt=''; closeSheets(); renderRead(false);};
$('seg-size').onclick=e=>{const v=e.target.dataset.v; if(v==null)return; S.size = v==='0'?1:Math.max(0,Math.min(SIZES.length-1,S.size+(+v))); save(); applyOpts(); if(S.view==='one') fit();};
$('seg-calm').onclick=e=>{const v=e.target.dataset.v; if(v==null)return; S.calm=v==='1'; save(); applyOpts(); if(S.view==='one'&&B.classList.contains('reading')) fit();};
$('counter').onclick=()=>tap(false); $('prev').onclick=()=>move(-1); $('next').onclick=()=>move(1);
$('side').onclick=()=>openSource(); $('side').onkeydown=e=>{if(e.key==='Enter')openSource()};
window.addEventListener('popstate',goHome);
window.addEventListener('resize',()=>{if($('read').classList.contains('on')) fit();});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeSheets();return}
  if(!$('read').classList.contains('on')||S.view!=='one'||document.querySelector('.sheet.on')) return;
  if((e.key===' '||e.key==='Enter')&&e.target===document.body){e.preventDefault();tap();}
});
if(document.fonts){const refit=()=>{if($('read').classList.contains('on')) fit();}; document.fonts.ready.then(refit); document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',refit);}

applyOpts(); applyLang(); setSec(cur); hints(); placeGlow();
window.addEventListener('resize',placeGlow);
requestAnimationFrame(()=>requestAnimationFrame(()=>B.classList.add('lit')));
setTimeout(()=>{const n=document.querySelector('.land-n'); if(n&&!n.src) n.src=n.dataset.src;},2500);
$('inst-x').onclick=()=>instHide(true);
$('inst-go').onclick=async()=>{ if($('inst').dataset.ios==='1'){instHide(true);return;} if(!instEv) return; instEv.prompt(); try{const r=await instEv.userChoice; instHide(r&&r.outcome!=='accepted');}catch(e){instHide(false);} instEv=null; };
if(isIOS()) setTimeout(instShow,1500);
if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')) navigator.serviceWorker.register('sw.js').catch(()=>{});
