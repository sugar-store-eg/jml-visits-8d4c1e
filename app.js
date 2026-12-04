/* ---------- helpers ---------- */
var KEY = 'jamil.visits.v1';
var SUPA_URL = 'https://yomiwucdhbnkktafijpo.supabase.co';
var SUPA_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlvbWl3dWNkaGJua2t0YWZpanBvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU2MjQ0MDQsImV4cCI6MjExMTIwMDQwNH0.IVamjsFldeKKUEU5SmG7txlU1vdZNbYX_QyZNvYSz7U';
var TBL = SUPA_URL + '/rest/v1/jamil_visits';
var PENDING = 'jamil.pending.v1';
var LEGACY_WATER = 540;
var $app = document.getElementById('app');
var $toast = document.getElementById('toast');

var ICO = {
  camel: '<svg viewBox="0 0 72 72" width="100%" height="100%" fill="currentColor"><path d="M15 45c-3.4 1-5.4 4-5.4 7.2" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="33" cy="47" rx="17" ry="9.5"/><ellipse cx="29" cy="33" rx="10.5" ry="8.6"/><path d="M44 42c0-10 1.6-17 5-22" stroke="currentColor" stroke-width="7.5" fill="none" stroke-linecap="round"/><ellipse cx="55.5" cy="15" rx="7.6" ry="5.2"/><rect x="60" y="12.2" width="7" height="4.2" rx="2.1"/><path d="M50.4 9.6l2.3-4.6 2.9 4.2z"/><rect x="21" y="54" width="4.4" height="13" rx="2.2"/><rect x="29.5" y="54" width="4.4" height="13" rx="2.2"/><rect x="38" y="54" width="4.4" height="13" rx="2.2"/><rect x="45" y="52" width="4.4" height="13" rx="2.2"/></svg>',
  drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3.2c3.6 4.3 6 7.4 6 10.2a6 6 0 0 1-12 0c0-2.8 2.4-5.9 6-10.2z"/></svg>',
  road: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6.8 18.6c3.2 0 3.2-6.6 6.8-6.6s3.4 4.6 6.6 4.6"/><circle cx="5.4" cy="18.6" r="2.1"/><circle cx="20.4" cy="16.6" r="2.1"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.2" y="5" width="17.6" height="16" rx="4"/><path d="M3.2 10h17.6M8 3v4M16 3v4"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.6" y="6" width="13" height="12" rx="3.4"/><path d="M15.6 11l5.2-3.2v8.4L15.6 13z"/></svg>',
  person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.6 20.4c1.2-3.8 4-5.8 7.4-5.8s6.2 2 7.4 5.8"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.8l4.6 4.4L19.5 6.8"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4.2-1 10-10a2.6 2.6 0 0 0-3.7-3.7l-10 10z"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.6L12 4l8 6.6V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r="1.3" fill="currentColor" stroke="none"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5M4 19h16"/><path d="M7 15l4-4 3 2.6 4-5.6"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.8l5.9-.8z"/></svg>',
  note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.4h9l4.6 4.6v12.6H6z"/><path d="M15 3.4V8h4.6M9 12h6M9 16h4"/></svg>',
  basket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.4 9.4h17.2l-1.5 9.1a2.2 2.2 0 0 1-2.2 1.8H7.1a2.2 2.2 0 0 1-2.2-1.8z"/><path d="M8.6 9.4l3.4-5.2 3.4 5.2"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M4.5 7.4l2 1.2M17.5 15.4l2 1.2M4.5 16.6l2-1.2M17.5 8.6l2-1.2"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3.6h11L20.4 8v12.4H5z"/><path d="M8 3.6v5h7v-5M8 20.4v-6h8v6"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V5M6 11l6-6 6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15M6 13l6 6 6-6"/></svg>'
};

var FOODS = [
  {id:'berseem', t:'برسيم', c:'#8DBE6E'},
  {id:'shaeer',  t:'شعير',  c:'#C7B37A'},
  {id:'gazar',   t:'جزر',   c:'#E0A24A'},
  {id:'khass',   t:'خس',    c:'#A6CF8B'},
  {id:'aish',    t:'عيش',   c:'#D8B07A'},
  {id:'kosa',    t:'كوسة',  c:'#9FCB7A'},
  {id:'moz',     t:'موز',   c:'#E8CE6A'},
  {id:'balah',   t:'بلح',   c:'#B27A4C'},
  {id:'tofaah',  t:'تفاح',  c:'#D9807A'},
  {id:'battikh', t:'بطيخ',  c:'#9ED08A'},
  {id:'khiyar',  t:'خيار',  c:'#7FBF8A'},
  {id:'batata',  t:'بطاطا', c:'#C98F6B'},
  {id:'sprout',  t:'عروش البطاطا', c:'#7FB07A'},
  {id:'romman',  t:'رمان',  c:'#C0564F'}
];
var CONDS = ['تعبان', 'ضعيف', 'زي ما هو', 'أحسن', 'أحسن كتير'];

function foodById(id){ for (var i=0;i<FOODS.length;i++) if (FOODS[i].id===id) return FOODS[i]; return {id:id,t:id,c:'#BBB'}; }

function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }

function todayISO(){ var d=new Date(); return isoOf(d); }
function isoOf(d){ return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
function pad(n){ return (n<10?'0':'')+n; }
function parseISO(s){ var p=String(s||'').split('-'); return new Date(+p[0], (+p[1])-1, +p[2]); }
function fmtLong(iso){
  if(!iso) return '';
  try{ return new Intl.DateTimeFormat('ar-EG-u-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(parseISO(iso)); }
  catch(e){ return iso; }
}
function fmtShort(iso){
  if(!iso) return '';
  try{ return new Intl.DateTimeFormat('ar-EG-u-nu-latn',{day:'numeric',month:'long'}).format(parseISO(iso)); }
  catch(e){ return iso; }
}
function monthLabel(ym){
  if(!ym) return '';
  try{ var p=ym.split('-'); return new Intl.DateTimeFormat('ar-EG-u-nu-latn',{month:'long',year:'numeric'}).format(new Date(+p[0],(+p[1])-1,1)); }
  catch(e){ return ym; }
}
function vDate(v){ return v && v.date ? fmtLong(v.date) : (v && v.month ? monthLabel(v.month) : 'تاريخ غير مسجل'); }
function vDateShort(v){ return v && v.date ? fmtShort(v.date) : (v && v.month ? monthLabel(v.month) : '—'); }
function vKey(v){ return (v.date || v.month || '0000-00'); }
function waterLabel(v){ return (v.water===null || v.water===undefined) ? 'مش مسجلة' : fmtNum(v.water)+' لتر'; }
function condLabel(v){ return (v.condition>0) ? CONDS[v.condition-1] : 'مش مسجلة'; }
function fmtNum(n){ return new Intl.NumberFormat('en-US').format(n||0); }
function toast(msg){ $toast.textContent=msg; $toast.className='show'; clearTimeout(toast._t); toast._t=setTimeout(function(){ $toast.className=''; },2400); }

/* ---------- state ---------- */
var S = { visits: [], demo: false, draft: null, month: null };

function load(){
  try{
    var raw = localStorage.getItem(KEY);
    if(raw){
      var d = JSON.parse(raw);
      if(d && Array.isArray(d.visits)) S.visits = d.visits;
    }
  }catch(e){ console.warn('load failed', e); }
}
function persist(){
  try{ localStorage.setItem(KEY, JSON.stringify({version:1, visits:S.visits})); return true; }
  catch(e){ toast('مش قادر أحفظ على الجهاز ده'); return false; }
}
function hdr(extra){
  var h={apikey:SUPA_KEY, Authorization:'Bearer '+SUPA_KEY, 'Content-Type':'application/json'};
  if(extra) for(var k in extra) h[k]=extra[k];
  return h;
}
function rowToVisit(r){
  return { id:r.id, n:+r.n, date:r.date||null, month:r.month||null, found:!!r.found,
    foods:Array.isArray(r.foods)?r.foods:[], water:(r.water===null||r.water===undefined)?null:+r.water,
    km:+r.km||0, companions:Array.isArray(r.companions)?r.companions:[], video:!!r.video,
    videoLinks:Array.isArray(r.video_links)?r.video_links:[], condition:+r.condition||0, notes:r.notes||'' };
}
function visitToRow(v){
  return { id:v.id, n:+v.n, month:v.month || (v.date?v.date.slice(0,7):null), date:v.date||null,
    found:!!v.found, foods:v.foods||[], water:(v.water===null||v.water===undefined)?null:+v.water,
    km:+v.km||0, companions:v.companions||[], video:!!v.video, video_links:v.videoLinks||[],
    condition:+v.condition||0, notes:v.notes||'', deleted:!!v.deleted };
}
function resolveRows(rows){
  var byN={};
  for(var i=0;i<rows.length;i++){
    var r=rows[i], k=String(r.n), cur=byN[k];
    if(!cur || String(r.created_at) >= String(cur.created_at)) byN[k]=r;
  }
  var out=[];
  for(var k2 in byN){ if(!byN[k2].deleted) out.push(rowToVisit(byN[k2])); }
  return out.sort(function(a,b){ var ka=vKey(a), kb=vKey(b); return ka===kb?(a.n-b.n):(ka<kb?-1:1); });
}
function pendingList(){ try{ return JSON.parse(localStorage.getItem(PENDING)||'[]'); }catch(e){ return []; } }
function setPending(l){ try{ localStorage.setItem(PENDING, JSON.stringify(l)); }catch(e){} }
function queueRow(row){ var l=pendingList(); l.push(row); setPending(l); }
async function postRow(row){
  var r = await fetch(TBL, { method:'POST', headers:hdr({Prefer:'return=minimal'}), body:JSON.stringify(row) });
  if(!r.ok) throw new Error('push '+r.status);
}
async function pushRow(row){
  try{ await postRow(row); return true; }
  catch(e){ queueRow(row); return false; }
}
async function flushPending(){
  var l=pendingList(); if(!l.length) return;
  var left=[];
  for(var i=0;i<l.length;i++){
    try{ await postRow(l[i]); }catch(e){ left.push(l[i]); }
  }
  setPending(left);
}
async function pull(){
  try{
    await flushPending();
    var r = await fetch(TBL+'?select=*&order=created_at.asc&limit=5000', { headers:hdr() });
    if(!r.ok) throw new Error('pull '+r.status);
    var rows = await r.json();
    if(Array.isArray(rows) && rows.length){
      S.visits = resolveRows(rows);
      persist();
      S.online = true;
      render();
    }
  }catch(e){
    S.online = false;
    console.warn('offline', e);
  }
}
function data(){ return S.demo ? DEMO : S.visits; }
function sorted(){
  return data().slice().sort(function(a,b){ var ka=vKey(a), kb=vKey(b); return ka===kb ? (a.n-b.n) : (ka<kb?-1:1); });
}
function byId(id){ var arr=data(); for(var i=0;i<arr.length;i++) if(arr[i].id===id) return arr[i]; return null; }
function totals(){
  var v=data(), t={trips:v.length, litres:LEGACY_WATER, km:0, missed:0, seen:0, waterKnown:0, waterMissing:0};
  for(var i=0;i<v.length;i++){
    t.km += +v[i].km||0;
    if(v[i].found){
      t.seen++;
      if(v[i].water===null || v[i].water===undefined){ t.waterMissing++; }
      else { t.litres += +v[i].water||0; t.waterKnown++; }
    } else { t.missed++; }
  }
  return t;
}
function nextN(){
  var v=data(), m=0;
  for(var i=0;i<v.length;i++) if(+v[i].n>m) m=+v[i].n;
  return m+1;
}
function knownCompanions(){
  var out=[], seen={}, v=data();
  for(var i=0;i<v.length;i++){ var cs=v[i].companions||[]; for(var j=0;j<cs.length;j++){ if(cs[j] && !seen[cs[j]]){ seen[cs[j]]=1; out.push(cs[j]); } } }
  return out;
}

/* ---------- demo data (clearly marked, never saved to the real store) ---------- */
var DEMO = [
  {id:'demo1', n:1, date:'2026-09-09', found:true,  foods:['berseem'], water:6,  km:9,  companions:[], video:false, videoLinks:[], condition:1, notes:'لقيته ضعيف وتعبان، قعدت معاه لحد ما الدنيا ظلمت.'},
  {id:'demo2', n:2, date:'2026-09-27', found:true,  foods:['berseem','gazar'], water:8, km:6, companions:['محمد'], video:true, videoLinks:[], condition:2, notes:'أول مرة ياكل من إيدي.'},
  {id:'demo3', n:3, date:'2026-10-15', found:true,  foods:['berseem','khass'], water:10, km:21, companions:['محمد','علي'], video:true, videoLinks:[], condition:3, notes:'مشي معايا 21 كم في يوم واحد.'},
  {id:'demo4', n:4, date:'2026-11-08', found:true,  foods:['aish','gazar'], water:9, km:12, companions:['علي'], video:false, videoLinks:[], condition:3, notes:''},
  {id:'demo5', n:5, date:'2026-11-29', found:false, foods:[], water:0, km:14, companions:[], video:false, videoLinks:[], condition:0, notes:'دورت عليه كتير وما لقيتهوش.'},
  {id:'demo6', n:6, date:'2026-12-02', found:true,  foods:['berseem','balah'], water:12, km:14, companions:['محمد'], video:true, videoLinks:[], condition:4, notes:''},
  {id:'demo7', n:7, date:'2026-12-04', found:true,  foods:['berseem','gazar'], water:9, km:20, companions:['محمد','علي'], video:true, videoLinks:[], condition:4, notes:'بقى بياخد الأكل من إيدي وبيجري عليّا لما بيشوفني.'}
];

/* ---------- icons / bits ---------- */
function navBar(active){
  var items=[['#/home','الرئيسية',ICO.home,'home'],['#/history','السجل',ICO.list,'history'],['#/story','الحكاية',ICO.chart,'story']];
  var h='<nav class="nav">';
  for(var i=0;i<items.length;i++){
    var it=items[i];
    h+='<a href="'+it[0]+'" class="'+(active===it[3]?'on':'')+'"><span class="ico">'+it[2]+'</span>'+it[1]+'</a>';
  }
  return h+'</nav>';
}
function statCard(ico, cls, num, unit, label){
  return '<div class="stat"><div class="ico '+cls+'">'+ico+'</div><div class="n">'+num+
    (unit?' <span style="font-size:12px;font-weight:700;color:#85938B">'+unit+'</span>':'')+
    '</div><div class="u">'+label+'</div></div>';
}
function demoBanner(){
  if(!S.demo) return '';
  return '<div class="banner"><div class="t">دي بيانات تجريبية للعرض بس — مش محفوظة عندك</div>'+
         '<button data-act="demo-off">امسحها</button></div>';
}
function condSeg(level){
  var h='<div class="seg">';
  for(var i=1;i<=5;i++){ h+='<div class="'+(i<=level?'on':'')+'"></div>'; }
  return h+'</div><div class="seglbl"><span>تعبان</span><span>أحسن كتير</span></div>';
}
function foodChips(list){
  if(!list || !list.length) return '<span class="mut">مفيش</span>';
  var h='';
  for(var i=0;i<list.length;i++){ var f=foodById(list[i]); h+='<span class="chip on"><span class="dot" style="background:'+f.c+'"></span>'+esc(f.t)+'</span>'; }
  return h;
}

/* ---------- views ---------- */
function viewHome(){
  var t=totals(), v=sorted(), last=v.length?v[v.length-1]:null;
  var h=demoBanner();
  h+='<div class="hero"><div class="hero-ico">'+ICO.camel+'</div><div><div class="hero-t">صديقي جميل</div>'+
     '<div class="hero-s">توثيق زيارات أحمد الدمياطي — محمية وادي دجلة</div></div></div>';

  if(!t.trips){
    h+='<div class="empty"><div class="t">لسه مفيش زيارات متسجلة</div><div class="s">أول ما تسجل أول زيارة، هتلاقي هنا كل حاجة:<br>عدد الرحلات، المياه، الكيلومترات، وحالة جميل يوم بيوم.</div></div>'+
       '<button class="cta" data-act="go-new"><span class="ico">'+ICO.plus+'</span> سجّل أول زيارة</button>';
  }else{
    h+='<div class="stats">'+
       statCard(ICO.camel,'s',fmtNum(t.trips),'','رحلة لجميل')+
       statCard(ICO.drop,'b',fmtNum(t.litres),'لتر','مياه (السجل القديم)')+
       statCard(ICO.road,'g',fmtNum(t.km),'كم','مشي في البحث عنه')+
       statCard(ICO.cal,'p',fmtNum(t.missed),'','مرات رحت وما لقيتهوش')+
       '</div>';
    if(last && last.found && last.condition>0){
      h+='<div class="card"><div class="row"><span class="lbl">حالة جميل النهاردة</span>'+
         '<span class="pill g">'+CONDS[(last.condition||1)-1]+'</span></div>'+
         condSeg(last.condition||1)+
         '<div class="mut" style="margin-top:6px">آخر زيارة: رقم '+last.n+' — '+esc(vDateShort(last))+'</div></div>';
    }else if(last){
      h+='<div class="card"><div class="row"><span class="lbl">حالة جميل</span><span class="pill s">مش مسجلة</span></div>'+
         '<div class="mut" style="margin-top:6px">الزيارات القديمة جاية من الداشبورد اللي فات، والحالة مش متسجلة فيها. أول زيارة جديدة تسجلها هتظهر هنا.</div></div>';
    }
    h+='<div class="card"><div class="row"><span class="lbl">آخر زيارة — رقم '+last.n+'</span>'+
       '<span class="mut">'+esc(vDateShort(last))+'</span></div><div class="chips" style="margin-top:9px">'+
       (last.found?
         ('<span class="chip"><span class="dot" style="background:#8FB3D9"></span>'+waterLabel(last)+'</span>'+
          '<span class="chip"><span class="dot" style="background:#7FB89A"></span>'+fmtNum(last.km)+' كم مشي</span>'+ foodChips(last.foods))
         : ('<span class="chip" style="background:#FBE9E7;border-color:#F3D6D3;color:#C9635D">مالقيتوش</span>'+
            '<span class="chip"><span class="dot" style="background:#7FB89A"></span>'+fmtNum(last.km)+' كم مشي</span>'))+
       '</div><div class="mut" style="margin-top:8px">'+
       (last.companions&&last.companions.length? 'معاه: '+esc(last.companions.join(' و ')) : 'لوحده')+
       (last.video? ' • فيديو ✓':'')+'</div>'+
       '<button class="btn2 ghost" style="margin-top:10px" data-act="open" data-id="'+last.id+'">شوف تفاصيل الزيارة</button></div>'+
       '<button class="cta" data-act="go-new"><span class="ico">'+ICO.plus+'</span> سجّل زيارة جديدة</button>';
  }

  h+='<div class="card"><div class="row"><span class="lbl">نسخة احتياطية</span><span class="pill b">مهمة</span></div>'+
     '<div class="mut" style="margin:6px 0 10px">بياناتك محفوظة على التليفون ده لوحده. صدّر نسخة قبل ما تغيّر التليفون، واستوردها على الجديد.</div>'+
     '<div style="display:flex;gap:8px"><button class="btn2" data-act="export"><span class="ico">'+ICO.up+'</span> صدّر نسخة</button>'+
     '<button class="btn2" data-act="import"><span class="ico">'+ICO.down+'</span> استورد نسخة</button></div>'+
     '<div style="display:flex;gap:8px;margin-top:8px"><button class="btn2 ghost" data-act="demo-on" style="font-size:12px">شوف بيانات تجريبية</button>'+
     '<button class="btn2 ghost" data-act="go-backup" style="font-size:12px">إعدادات البيانات</button></div></div>';

  return h+navBar('home');
}

/* ---------- new / edit visit ---------- */
function newDraft(){
  return { id:null, n:nextN(), date:todayISO(), found:true, foods:[], water:0, km:0,
           companions:[], video:false, videoLinks:[], condition:3, notes:'' };
}
function draftFrom(v){
  return { id:v.id, n:v.n, date:v.date, found:!!v.found, foods:(v.foods||[]).slice(), water:+v.water||0,
           km:+v.km||0, companions:(v.companions||[]).slice(), video:!!v.video,
           videoLinks:(v.videoLinks||[]).slice(), condition:+v.condition||3, notes:v.notes||'' };
}
function stepper(act, val, unit, label, ico){
  return '<div class="field"><div class="fl"><span class="ico">'+ico+'</span>'+label+'</div>'+
    '<div class="step"><div class="nums">'+fmtNum(val)+'<span>'+unit+'</span></div>'+
    '<div style="display:flex;align-items:center;gap:8px">'+
    '<button class="ctl" data-act="'+act+'" data-d="-1" aria-label="أقل">−</button>'+
    '<button class="ctl" data-act="'+act+'" data-d="1" aria-label="أكتر">+</button>'+
    '</div></div></div>';
}
function viewForm(){
  var D=S.draft, editing=!!D.id;
  var h=demoBanner();
  h+='<div class="topbar"><div class="t">'+(editing?'تعديل زيارة':'زيارة جديدة')+'</div>'+
     '<span class="pill s">'+(editing?'رقم الرحلة '+D.n:'رقم الرحلة '+D.n+' — تلقائي')+'</span></div>';

  h+='<div class="field"><div class="fl"><span class="ico">'+ICO.person+'</span>لقيت جميل النهاردة؟</div>'+
     '<div class="toggle"><button data-act="found" data-v="1" class="'+(D.found?'on':'')+'">أيوه</button>'+
     '<button data-act="found" data-v="0" class="'+(D.found?'':'on red')+'">لأ</button></div></div>';

  h+='<div class="field"><div class="fl"><span class="ico">'+ICO.cal+'</span>تاريخ الزيارة</div>'+
     '<div class="step"><div class="val" style="font-size:14.5px">'+esc(fmtLong(D.date))+'</div>'+
     '<div style="display:flex;align-items:center;gap:8px">'+
     '<button class="ctl" data-act="day" data-d="-1" aria-label="اليوم اللي فات">‹</button>'+
     '<button class="ctl" data-act="day" data-d="1" aria-label="اليوم اللي بعده" '+(D.date>=todayISO()?'disabled style="opacity:.45"':'')+'>›</button>'+
     '</div></div>'+
     (D.date!==todayISO()?'<button class="btn2" style="margin-top:9px;padding:9px;font-size:12px" data-act="today">رجّع للنهاردة</button>':'')+
     '</div>';

  if(D.found){
    var fc='<div class="chips">';
    for(var i=0;i<FOODS.length;i++){
      var f=FOODS[i], on=D.foods.indexOf(f.id)>=0;
      fc+='<span class="chip'+(on?' on':'')+'" data-act="food" data-id="'+f.id+'"><span class="dot" style="background:'+f.c+'"></span>'+f.t+'</span>';
    }
    h+='<div class="field"><div class="fl"><span class="ico">'+ICO.basket+'</span>الأكل اللي ودّيته <span class="hint">(دوس على اللي ودّيته)</span></div>'+fc+'</div>';
    h+=stepper('water', D.water, 'لتر', 'كمية المياه', ICO.drop);
  }

  h+=stepper('km', D.km, 'كم', D.found?'المسافة اللي مشيتها':'مشيت كام كم في البحث عنه؟', ICO.road);

  if(D.found){
    var names=knownCompanions(), cc='<div class="chips">';
    cc+='<span class="chip'+(D.companions.indexOf('لوحدي')>=0?' on':'')+'" data-act="comp" data-name="لوحدي">لوحدي</span>';
    for(var j=0;j<names.length;j++){
      cc+='<span class="chip'+(D.companions.indexOf(names[j])>=0?' on':'')+'" data-act="comp" data-name="'+esc(names[j])+'">'+esc(names[j])+'</span>';
    }
    cc+='</div><div style="display:flex;gap:7px;margin-top:8px">'+
        '<input class="txt" type="text" data-act="compname" placeholder="اسم حد كان معاك" value="">'+
        '<button class="btn2" style="width:auto;padding:9px 14px" data-act="addcomp">ضيف</button></div>';
    h+='<div class="field"><div class="fl"><span class="ico">'+ICO.person+'</span>مين كان معاك</div>'+cc+'</div>';

    h+='<div class="field"><div class="fl"><span class="ico">'+ICO.video+'</span>صوّرت فيديو؟</div>'+
       '<div class="toggle"><button data-act="video" data-v="1" class="'+(D.video?'on':'')+'">أيوه</button>'+
       '<button data-act="video" data-v="0" class="'+(D.video?'':'on')+'">لأ</button></div>';
    if(D.video){
      h+='<div class="fl" style="margin:10px 0 6px">لينكات الفيديوهات (اختياري — لينك في كل سطر)</div>'+
         '<textarea class="note" data-act="links" placeholder="https://...">'+esc((D.videoLinks||[]).join('\n'))+'</textarea>';
    }
    h+='</div>';

    var seg='<div class="seg" style="gap:6px">';
    for(var k=1;k<=5;k++){
      seg+='<button class="ctl" data-act="cond" data-v="'+k+'" style="flex:1;height:34px;border-radius:11px;'+
        (k<=D.condition?'background:#2E7D5B;color:#fff;':'background:#F4F1EA;color:#9AA7A0;')+
        'font-size:13px">'+k+'</button>';
    }
    seg+='</div><div class="seglbl"><span>تعبان</span><span>أحسن كتير</span></div>'+
         '<div class="mut" style="margin-top:6px">حالته النهاردة: '+CONDS[D.condition-1]+'</div>';
    h+='<div class="field"><div class="fl"><span class="ico">'+ICO.star+'</span>حالة جميل النهاردة</div>'+seg+'</div>';
  }

  h+='<div class="field"><div class="fl"><span class="ico">'+ICO.note+'</span>ملاحظات (اختياري)</div>'+
     '<textarea class="note" data-act="notes" placeholder="مثلًا: بقى بياخد الأكل من إيدي، وظهره بقى أحسن">'+esc(D.notes)+'</textarea></div>';

  h+='<button class="cta" data-act="save"><span class="ico">'+ICO.check+'</span> '+(editing?'احفظ التعديل':'احفظ الزيارة')+'</button>';
  h+='<button class="btn2 ghost" data-act="back">رجوع</button>';
  return h+navBar('');
}

/* ---------- history ---------- */
function monthGrid(ym){
  var p=ym.split('-'), y=+p[0], m=+p[1];
  var first=new Date(y,m-1,1), days=new Date(y,m,0).getDate();
  var lead=(first.getDay()+1)%7; /* Saturday-first */
  var map={};
  var arr=sorted();
  for(var i=0;i<arr.length;i++){ if(arr[i].date && arr[i].date.slice(0,7)===ym) map[arr[i].date]=arr[i]; }
  var names=['س','ح','ن','ث','ر','خ','ج'];
  var h='<div class="gridcal">';
  for(var w=0;w<7;w++) h+='<div class="d hd">'+names[w]+'</div>';
  for(var b=0;b<lead;b++) h+='<div class="d" style="background:transparent"></div>';
  var tISO=todayISO();
  for(var d=1;d<=days;d++){
    var iso=y+'-'+pad(m)+'-'+pad(d), v=map[iso];
    var cls='d';
    if(v) cls+= v.found?' ok':' no';
    if(iso===tISO) cls+=' today';
    h+='<button class="'+cls+'"'+(v?' data-act="open" data-id="'+v.id+'"':'')+'>'+d+'</button>';
  }
  return h+'</div>';
}
function monthOnlyNote(ym){
  var arr=sorted(), n=0;
  for(var i=0;i<arr.length;i++){ if(!arr[i].date && (arr[i].month||'')===ym) n++; }
  if(!n) return '';
  return '<div class="mut" style="margin-top:8px;line-height:1.7">+ '+fmtNum(n)+' زيارة من السجل القديم مسجلة بالشهر بس (من غير يوم)، فهي في القايمة تحت مش في الكالندر.</div>';
}
function viewHistory(){
  var arr=sorted().slice().reverse();
  var months=[];
  for(var i=0;i<arr.length;i++){ var ym=(arr[i].date||arr[i].month||'').slice(0,7); if(ym && months.indexOf(ym)<0) months.push(ym); }
  if(!S.month) S.month = months[0] || todayISO().slice(0,7);
  var h=demoBanner();
  h+='<div class="topbar"><div class="t">سجل الزيارات</div><span class="pill s">'+fmtNum(arr.length)+' زيارة</span></div>';

  if(!arr.length){
    h+='<div class="empty"><div class="t">مفيش زيارات لسه</div><div class="s">أول زيارة تسجلها هتظهر هنا في الكالندر وفي القايمة.</div></div>'+
       '<button class="cta" data-act="go-new"><span class="ico">'+ICO.plus+'</span> سجّل زيارة</button>';
    return h+navBar('history');
  }

  var mp=S.month.split('-'), y=+mp[0], m=+mp[1];
  var label;
  try{ label=new Intl.DateTimeFormat('ar-EG-u-nu-latn',{month:'long',year:'numeric'}).format(new Date(y,m-1,1)); }catch(e){ label=S.month; }
  h+='<div class="card"><div class="row"><span class="lbl">'+esc(label)+'</span>'+
     '<span style="display:flex;gap:6px"><button class="ctl" style="width:28px;height:28px;font-size:14px" data-act="month" data-d="1">‹</button>'+
     '<button class="ctl" style="width:28px;height:28px;font-size:14px" data-act="month" data-d="-1">›</button></span></div>'+
     monthGrid(S.month)+
     '<div class="chips" style="margin-top:10px"><span class="chip on"><span class="dot" style="background:#2E7D5B"></span>شفت جميل</span>'+
     '<span class="chip" style="background:#FBE9E7;border-color:#F3D6D3;color:#C9635D"><span class="dot" style="background:#C9635D"></span>مالقيتوش</span></div>'+
     monthOnlyNote(S.month)+'</div>';

  h+='<div class="sec">الزيارات</div>';
  for(var j=0;j<arr.length;j++){
    var v=arr[j];
    var detail = v.found
      ? ((v.foods||[]).map(function(id){return foodById(id).t;}).join(' و ')||'من غير أكل')+' • '+((v.water===null||v.water===undefined)?'مياه مش مسجلة':fmtNum(v.water)+' لتر')+' • '+fmtNum(v.km)+' كم'
      : 'مالقيتوش • '+fmtNum(v.km)+' كم مشي';
    var extra = (v.companions&&v.companions.length? 'معاه: '+v.companions.join('، ') : 'لوحده') + (v.video?' • فيديو ✓':'');
    h+='<button class="rowitem" data-act="open" data-id="'+v.id+'">'+
       '<div class="num '+(v.found?'ok':'no')+'">'+v.n+'</div>'+
       '<div style="flex:1"><div style="font-size:12.5px;font-weight:800">'+esc(detail)+'</div>'+
       '<div class="mut">'+esc(vDate(v))+(v.date?'':' • اليوم مش مسجل')+' • '+esc(extra)+'</div></div>'+
       '<span class="pill '+(v.found?'g':'p')+'">'+(v.found?'شفت جميل':'مالقيتوش')+'</span></button>';
  }
  return h+navBar('history');
}

/* ---------- visit detail ---------- */
function viewVisit(id){
  var v=byId(id);
  if(!v) return '<div class="empty"><div class="t">الزيارة مش موجودة</div></div><button class="btn2" data-act="go-home">الرئيسية</button>';
  var h=demoBanner();
  h+='<div class="topbar"><div class="t">زيارة رقم '+v.n+'</div><button class="back" data-act="back"><span class="ico">'+ICO.back+'</span></button></div>';
  if(v.found){
    h+='<div class="hero green"><div class="hero-ico">'+ICO.camel+'</div><div style="z-index:1">'+
       '<div class="hero-t" style="font-size:17px">'+esc(vDate(v))+'</div>'+
       '<div class="hero-s">الحالة: '+condLabel(v)+' • الرحلة رقم '+v.n+'</div></div></div>';
    h+='<div class="stats">'+
       statCard(ICO.drop,'b',(v.water===null?'—':fmtNum(v.water)),'لتر','مياه')+
       statCard(ICO.road,'g',fmtNum(v.km),'كم','مسافة')+'</div>';
  }else{
    h+='<div class="hero" style="background:linear-gradient(140deg,#FBEAE8,#F6DEDA)"><div class="hero-ico" style="color:#C9635D">'+ICO.camel+'</div>'+
       '<div style="z-index:1"><div class="hero-t" style="font-size:17px">'+esc(vDate(v))+'</div>'+
       '<div class="hero-s" style="color:#A9605B">مالقيتوش النهاردة • الرحلة رقم '+v.n+'</div></div></div>';
    h+='<div class="stats single">'+statCard(ICO.road,'g',fmtNum(v.km),'كم','مشي في البحث')+'</div>';
  }

  var kv='';
  if(v.found){
    kv+='<div class="kv"><span class="k">الأكل</span><span class="v">'+
       ((v.foods||[]).map(function(id){return foodById(id).t;}).join('، ')||'—')+'</span></div>';
    kv+='<div class="kv"><span class="k">معاه</span><span class="v">'+((v.companions&&v.companions.length)?esc(v.companions.join('، ')):'لوحده')+'</span></div>';
    kv+='<div class="kv"><span class="k">فيديو</span><span class="v">'+(v.video?'أيوه':'لأ')+'</span></div>';
  }
  if(v.water===null||v.water===undefined) kv+='<div class="kv"><span class="k">المياه</span><span class="v">مش مسجلة في الزيارة دي (الإجمالي 540 لتر من السجل القديم)</span></div>';
  if(v.notes) kv+='<div class="kv"><span class="k">الملاحظات</span><span class="v">'+esc(v.notes)+'</span></div>';
  if(kv) h+='<div class="card">'+kv+'</div>';

  if(v.found && v.video && v.videoLinks && v.videoLinks.length){
    h+='<div class="sec">لينكات الفيديوهات</div><div class="card">';
    for(var i=0;i<v.videoLinks.length;i++){
      var u=v.videoLinks[i];
      h+='<div class="kv"><span class="k">فيديو '+(i+1)+'</span><span class="v"><a href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(u)+'</a></span></div>';
    }
    h+='</div>';
  }

  h+='<button class="btn2" data-act="edit" data-id="'+v.id+'"><span class="ico">'+ICO.pencil+'</span> عدّل الزيارة</button>';
  h+='<button class="btn2 danger" data-act="del" data-id="'+v.id+'">امسح الزيارة</button>';
  return h+navBar('');
}

/* ---------- story ---------- */
function chartSVG(){
  var arr=sorted().filter(function(v){ return v.found && v.condition>0; });
  if(arr.length<2){
    return '<div class="empty" style="border-style:solid;border-color:var(--line)"><div class="t">لسه مفيش خط</div>'+
           '<div class="s">سجّل زيارتين على الأقل وحالتهم، وهنا هيظهرلك الخط بيوضح إذا كان بيتحسن ولا لأ.</div></div>';
  }
  var W=300,H=110, n=arr.length;
  var xs=[], ys=[], i;
  for(i=0;i<n;i++){
    xs.push(12 + i*(W-24)/(n-1));
    ys.push(100 - ((arr[i].condition-1)/4)*80);
  }
  var path='';
  for(i=0;i<n;i++) path += (i?'L':'M') + xs[i].toFixed(1)+','+ys[i].toFixed(1);
  var area = path + ' L'+xs[n-1].toFixed(1)+','+H+' L'+xs[0].toFixed(1)+','+H+' Z';
  return '<div class="chart"><div class="row" style="padding:0 6px 6px"><span class="lbl">حالته مع كل زيارة</span>'+
    '<span class="pill g">'+condLabel(arr[n-1])+'</span></div>'+
    '<svg viewBox="0 0 '+W+' '+H+'" width="100%" height="110">'+
    '<defs><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2E7D5B" stop-opacity=".22"/>'+
    '<stop offset="100%" stop-color="#2E7D5B" stop-opacity="0"/></linearGradient></defs>'+
    '<path d="'+area+'" fill="url(#gg)"/>'+
    '<path d="'+path+'" fill="none" stroke="#2E7D5B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<circle cx="'+xs[n-1].toFixed(1)+'" cy="'+ys[n-1].toFixed(1)+'" r="4.2" fill="#2E7D5B"/>'+
    '<circle cx="'+xs[0].toFixed(1)+'" cy="'+ys[0].toFixed(1)+'" r="3.6" fill="#fff" stroke="#C9635D" stroke-width="2.4"/>'+
    '</svg><div class="legend"><span>'+esc(vDateShort(arr[0]))+' — أول زيارة</span><span style="margin-inline-start:auto">النهاردة</span></div></div>';
}
function viewStory(){
  var t=totals(), arr=sorted();
  var h=demoBanner();
  h+='<div class="topbar"><div class="t">حكاية جميل</div><span class="pill g">'+fmtNum(t.trips)+' زيارة</span></div>';
  h+=chartSVG();
  if(t.trips){
    h+='<div class="stats">'+
       statCard(ICO.camel,'s',fmtNum(t.trips),'','رحلة')+
       statCard(ICO.road,'g',fmtNum(t.km),'كم','مشي')+
       statCard(ICO.drop,'b',fmtNum(t.litres),'لتر','مياه')+
       statCard(ICO.cal,'p',fmtNum(t.seen),'','يوم شفته فيهم')+'</div>';

    var first=arr[0], last=arr[arr.length-1];
    var bestKm=arr[0], bestCond=null;
    for(var i=0;i<arr.length;i++){
      if((+arr[i].km||0) > (+bestKm.km||0)) bestKm=arr[i];
      if(arr[i].found && arr[i].condition && (!bestCond || arr[i].condition>=bestCond.condition)) bestCond=arr[i];
    }
    var mc={}, mk=null;
    for(var j=0;j<arr.length;j++){ var k=arr[j].date.slice(0,7); mc[k]=(mc[k]||0)+1; if(!mk||mc[k]>mc[mk]) mk=k; }
    var mkLabel=mk;
    try{ var p=mk.split('-'); mkLabel=new Intl.DateTimeFormat('ar-EG-u-nu-latn',{month:'long',year:'numeric'}).format(new Date(+p[0],(+p[1])-1,1)); }catch(e){}

    h+='<div class="card"><div class="lbl" style="margin-bottom:4px">أهم المواقف</div>';
    h+='<div class="tl"><span class="dot a"></span><div><div style="font-size:12.5px;font-weight:800">أول زيارة — '+esc(vDateShort(first))+'</div>'+
       '<div class="mut">من هنا بدأت الحكاية</div></div></div>';
    if(bestCond) h+='<div class="tl"><span class="dot a"></span><div><div style="font-size:12.5px;font-weight:800">أعلى حالة — '+esc(vDateShort(bestCond))+'</div>'+
       '<div class="mut">'+CONDS[(bestCond.condition||1)-1]+'</div></div></div>';
    h+='<div class="tl"><span class="dot a"></span><div><div style="font-size:12.5px;font-weight:800">أطول يوم مشي — '+esc(vDateShort(bestKm))+'</div>'+
       '<div class="mut">'+fmtNum(bestKm.km)+' كم في يوم واحد</div></div></div>';
    if(mk) h+='<div class="tl"><span class="dot a"></span><div><div style="font-size:12.5px;font-weight:800">أكتر شهر — '+esc(mkLabel)+'</div>'+
       '<div class="mut">'+fmtNum(mc[mk])+' زيارة في شهر واحد</div></div></div>';
    h+='<div class="tl"><span class="dot a"></span><div><div style="font-size:12.5px;font-weight:800">آخر زيارة — '+esc(vDateShort(last))+'</div>'+
       '<div class="mut">'+(last.found?('الحالة: '+condLabel(last)):'رحت وما لقيتهوش')+'</div></div></div>';
    h+='</div>';
  }else{
    h+='<div class="empty"><div class="t">الحكاية لسه مبدئتش</div><div class="s">أول زيارة تسجلها، من هنا هتشوف حكاية جميل كلها في صفحة واحدة.</div></div>';
  }
  return h+navBar('story');
}

/* ---------- backup / settings ---------- */
function viewBackup(){
  var t=totals();
  var h=demoBanner();
  h+='<div class="topbar"><div class="t">إعدادات البيانات</div><button class="back" data-act="go-home"><span class="ico">'+ICO.back+'</span></button></div>';
  h+='<div class="card"><div class="lbl">بياناتك على الجهاز ده</div>'+
     '<div class="mut" style="margin-top:6px;line-height:1.8">كل الزيارات محفوظة جوه المتصفح على التليفون ده بس — مفيش سيرفر ولا حساب. '+
     'لو مسحت بيانات المتصفح أو غيّرت التليفون، البيانات تروح. عشان كده صدّر نسخة احتياطية من وقت للتاني، واستوردها على أي تليفون تاني.</div>'+
     '<div class="chips" style="margin-top:10px"><span class="chip">'+fmtNum(t.trips)+' زيارة محفوظة</span>'+
     '<span class="chip">آخر زيارة: '+(sorted().length?esc(vDateShort(sorted()[sorted().length-1])):'—')+'</span></div></div>';
  h+='<button class="cta" data-act="export"><span class="ico">'+ICO.up+'</span> صدّر نسخة احتياطية (ملف JSON)</button>';
  h+='<button class="btn2" data-act="import"><span class="ico">'+ICO.down+'</span> استورد نسخة من ملف</button>';
  h+='<div class="card"><div class="lbl">بيانات تجريبية</div><div class="mut" style="margin:6px 0 10px">عرض الصفحة بأرقام وزيارات وهمية عشان تشوف شكلها. مش بتتحفظ ومش بتلمس بياناتك.</div>'+
     (S.demo? '<button class="btn2" data-act="demo-off">امسح البيانات التجريبية</button>'
            : '<button class="btn2 ghost" data-act="demo-on">شوف بيانات تجريبية</button>')+'</div>';
  h+='<button class="btn2 danger" data-act="clear">امسح كل الزيارات من الجهاز</button>';
  return h+navBar('');
}

/* ---------- router ---------- */
function go(hash){ if(location.hash===hash) render(); else location.hash=hash; }
function route(){
  var h=location.hash||'#/home';
  if(h.indexOf('#/visit/')===0) return {view:'visit', id:h.slice(8)};
  if(h==='#/new') return {view:'new'};
  if(h.indexOf('#/edit/')===0) return {view:'edit', id:h.slice(7)};
  if(h==='#/history') return {view:'history'};
  if(h==='#/story') return {view:'story'};
  if(h==='#/backup') return {view:'backup'};
  return {view:'home'};
}
function render(){
  var r=route(), html='';
  if(r.view==='visit') html=viewVisit(r.id);
  else if(r.view==='new'){ if(!S.draft) S.draft=newDraft(); html=viewForm(); }
  else if(r.view==='edit'){ var v=byId(r.id); if(v){ S.draft=draftFrom(v); html=viewForm(); } else { html=viewHome(); } }
  else if(r.view==='history') html=viewHistory();
  else if(r.view==='story') html=viewStory();
  else if(r.view==='backup') html=viewBackup();
  else html=viewHome();
  $app.innerHTML=html;
  window.scrollTo(0,0);
}

/* ---------- actions ---------- */
function normVisit(v){
  return { id:v.id||('v'+Math.random().toString(36).slice(2,10)), n:+v.n||0, date:v.date||todayISO(),
    found:!!v.found, foods:Array.isArray(v.foods)?v.foods:[], water:+v.water||0, km:+v.km||0,
    companions:Array.isArray(v.companions)?v.companions:[], video:!!v.video,
    videoLinks:Array.isArray(v.videoLinks)?v.videoLinks:[], condition:+v.condition||0, notes:v.notes||'' };
}
function saveDraft(){
  var D=S.draft; if(!D) return;
  if(S.demo){ toast('دي بيانات تجريبية للعرض — امسحها الأول عشان تسجل زياراتك'); return; }
  if(!D.date){ toast('اختار تاريخ الزيارة'); return; }
  var v=normVisit({ id:D.id, n:D.n, date:D.date, found:D.found, foods:D.foods, water:D.water, km:D.km,
    companions:D.companions, video:D.video, videoLinks:D.videoLinks, condition:D.condition, notes:D.notes });
  if(!v.found){ v.water=0; v.foods=[]; v.companions=[]; v.video=false; v.videoLinks=[]; v.condition=0; }
  if(!v.n) v.n=nextN();
  var idx=-1, i;
  for(i=0;i<S.visits.length;i++) if(S.visits[i].n===v.n) idx=i;
  if(idx>=0) S.visits[idx]=v; else S.visits.push(v);
  persist();
  pushRow(visitToRow(v)).then(function(ok){
    if(ok){ pull(); } else { toast('اتسجلت على الجهاز — هتترفع لما النت يرجع'); }
  });
  S.draft=null;
  go('#/home'); toast('اتسجلت الزيارة رقم '+v.n);
}
function doExport(){
  if(!S.visits.length){ toast('مفيش زيارات تتصدّر'); return; }
  var payload={app:'jamil-visits', version:1, exportedAt:new Date().toISOString(), visits:S.visits};
  var blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  var url=URL.createObjectURL(blob);
  var a=document.createElement('a'); a.href=url; a.download='jamil-visits-'+todayISO()+'.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){ URL.revokeObjectURL(url); },5000);
  toast('نزّلت النسخة الاحتياطية');
}
function doImport(){
  var inp=document.createElement('input'); inp.type='file'; inp.accept='application/json,.json';
  inp.style.display='none'; document.body.appendChild(inp);
  inp.onchange=function(){
    var f=inp.files&&inp.files[0]; if(!f){ inp.remove(); return; }
    var r=new FileReader();
    r.onload=function(){
      try{
        var d=JSON.parse(String(r.result));
        var vs=(d&&Array.isArray(d.visits))?d.visits:(Array.isArray(d)?d:null);
        if(!vs) throw new Error('bad');
        if(!confirm('هيتم استبدال الزيارات الموجودة ('+S.visits.length+') بالنسخة دي ('+vs.length+'). تكمل؟')){ inp.remove(); return; }
        S.visits=vs.map(normVisit); persist(); toast('تم استيراد '+vs.length+' زيارة'); go('#/home'); render();
      }catch(e){ toast('الملف مش نسخة احتياطية صحيحة'); }
      inp.remove();
    };
    r.readAsText(f);
  };
  inp.click();
}

document.addEventListener('click', function(ev){
  var el=ev.target.closest('[data-act]');
  if(!el) return;
  var act=el.getAttribute('data-act'), D=S.draft;
  switch(act){
    case 'go-new': S.draft=newDraft(); go('#/new'); break;
    case 'go-home': go('#/home'); break;
    case 'go-backup': go('#/backup'); break;
    case 'open': go('#/visit/'+el.getAttribute('data-id')); break;
    case 'edit': var v=byId(el.getAttribute('data-id')); if(v){ S.draft=draftFrom(v); go('#/edit'); } break;
    case 'back': if(history.length>1) history.back(); else go('#/home'); break;
    case 'day':
      if(D){ var dd=parseISO(D.date); dd.setDate(dd.getDate()+(+el.getAttribute('data-d'))); var iso=isoOf(dd); if(iso>todayISO()) break; D.date=iso; render(); }
      break;
    case 'today': if(D){ D.date=todayISO(); render(); } break;
    case 'found': if(D){ D.found=el.getAttribute('data-v')==='1'; render(); } break;
    case 'food': if(D){ var id=el.getAttribute('data-id'), p=D.foods.indexOf(id); if(p>=0) D.foods.splice(p,1); else D.foods.push(id); render(); } break;
    case 'water': if(D){ D.water=Math.max(0, (+D.water||0)+(+el.getAttribute('data-d'))); render(); } break;
    case 'km': if(D){ D.km=Math.max(0, (+D.km||0)+(+el.getAttribute('data-d'))); render(); } break;
    case 'comp': if(D){ var nm=el.getAttribute('data-name'), q=D.companions.indexOf(nm); if(q>=0) D.companions.splice(q,1); else D.companions.push(nm); render(); } break;
    case 'addcomp':
      if(D){ var box=document.querySelector('[data-act="compname"]'); var val=(box&&box.value||'').trim();
        if(val && D.companions.indexOf(val)<0){ D.companions.push(val); } render(); } break;
    case 'video': if(D){ D.video=el.getAttribute('data-v')==='1'; render(); } break;
    case 'cond': if(D){ D.condition=+el.getAttribute('data-v'); render(); } break;
    case 'save': saveDraft(); break;
    case 'del':
      var vv=byId(el.getAttribute('data-id'));
      if(vv && confirm('تمسح الزيارة رقم '+vv.n+' من السجل؟')){
        if(S.demo){ toast('دي بيانات تجريبية'); break; }
        var tomb = { id:'del-'+vv.n+'-'+Date.now().toString(36), n:vv.n, month:vv.month||null, date:vv.date||null,
          found:vv.found, foods:[], water:null, km:vv.km||0, companions:[], video:false, videoLinks:[],
          condition:0, notes:'', deleted:true };
        S.visits=S.visits.filter(function(x){ return x.n!==vv.n; }); persist();
        pushRow(visitToRow(tomb)).then(function(ok){ if(ok) pull(); });
        go('#/history'); toast('اتمسحت');
      } break;
    case 'month':
      if(S.month){ var p=S.month.split('-'), d0=new Date(+p[0], (+p[1])-1 + (+el.getAttribute('data-d')), 1); S.month=isoOf(d0).slice(0,7); render(); }
      break;
    case 'export': doExport(); break;
    case 'import': doImport(); break;
    case 'demo-on': S.demo=true; S.draft=null; go('#/home'); render(); break;
    case 'demo-off': S.demo=false; S.draft=null; go('#/home'); render(); break;
    case 'clear':
      if(confirm('هتمسح كل الزيارات المحفوظة على الجهاز. متأكد؟')){
        S.visits=[]; persist(); go('#/home'); render(); toast('اتمسحت كل الزيارات');
      } break;
  }
});

document.addEventListener('change', function(ev){
  var el=ev.target.closest('[data-act]');
  if(!el || !S.draft) return;
  var act=el.getAttribute('data-act');
  if(act==='date'){ S.draft.date=el.value||todayISO(); render(); }
});

document.addEventListener('input', function(ev){
  var el=ev.target.closest('[data-act]');
  if(!el || !S.draft) return;
  var act=el.getAttribute('data-act');
  if(act==='notes'){ S.draft.notes=el.value; }
  else if(act==='links'){ S.draft.videoLinks=el.value.split('\n').map(function(s){return s.trim();}).filter(Boolean); }
});

window.addEventListener('hashchange', render);
load();
render();
pull();
setInterval(function(){ if(!document.hidden) pull(); }, 60000);
