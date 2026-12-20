/* ios1.js v6 : iOS 26 "লিকুইড গ্লাস" ডিজাইন + কমপ্যাক্ট লেআউট + ইউনিক ব্যাকগ্রাউন্ড + এডমিন সেকশন আলাদা পেজ + গ্লাস মেনু (এটা সবার শেষে লোড হবে) */
(function(){
if(window.__ios5){if(window.__ios5!==6){var wn=document.createElement('div');wn.textContent='⚠ পুরনো ios.js এখনো লোড হচ্ছে। index.html থেকে ios.js ও ios_tmp.js-এর লাইন মুছে শুধু ios1.js রাখুন।';wn.style.cssText='position:fixed;left:10px;right:10px;top:90px;z-index:99;padding:12px 14px;border-radius:14px;background:#ff453a;color:#fff;font:600 13px/1.4 sans-serif';document.body.appendChild(wn);setTimeout(function(){wn.remove()},20000)}return}
window.__ios5=6;
/* ---------- এডমিন সেকশন ---------- */
var SEC={tour:{ic:'🏁',t:'টুর্নামেন্ট',c:['#ff9f0a','#ff6a00']},pl:{ic:'👥',t:'প্লেয়ার ও রেজিস্ট্রেশন',c:['#30d158','#12a150']},live:{ic:'🔴',t:'লাইভ',c:['#ff453a','#d70015']},
 nt:{ic:'🔔',t:'নোটিশ ও AI সহকারী',c:['#bf5af2','#8e3fd1']},ads:{ic:'📢',t:'বিজ্ঞাপন',c:['#0a84ff','#0060df']},st:{ic:'📊',t:'পরিসংখ্যান বক্স',c:['#64d2ff','#32ade6']},
 site:{ic:'🖼️',t:'ব্যানার ও সেটিং',c:['#ffd60a','#ff9f0a']},ad:{ic:'🛡️',t:'এডমিন ও পাসওয়ার্ড',c:['#8e8e93','#636366']},gh:{ic:'🔗',t:'GitHub সংযোগ',c:['#5e5ce6','#3634a3']},bg:{ic:'🎨',t:'চেহারা ও ব্যাকগ্রাউন্ড',c:['#ff375f','#bf5af2']}};
var GRP=[['টুর্নামেন্ট',['tour','pl','live']],['প্রচার ও যোগাযোগ',['nt','ads','st']],['সাইট ও সেটিং',['bg','site','ad','gh']]];
var MAP=[['GitHub','gh'],['টুর্নামেন্ট তৈরি','tour'],['টুর্নামেন্ট তালিকা','tour'],['রেজিস্ট্রেশন','pl'],['প্লেয়ার','pl'],['এডমিনের','ad'],['লগইন','ad'],['লাইভ','live'],['বিজ্ঞাপন','ads'],['পরিসংখ্যান','st'],['নোটিশ','nt'],['AI','nt'],['স্লাইড','site'],['সেটিং','site']];
function sub(k){var c=S.cfg;
 if(k==='bg')return (PRE[BX().p]||'')+(BX().anim!==false?' · অ্যানিমেশন চালু':'');
 if(k==='tour')return (c.title||'')+((c.tours||[]).length?' · তালিকায় '+c.tours.length+'টি':'');
 if(k==='pl')return S.members.length+' জন প্লেয়ার · আবেদন '+((S.reqs||[]).length);
 if(k==='live'){var n=(c.lives||[]).filter(function(l){return l.on&&l.url}).length;return n?n+'টি লাইভ চলছে':'এখন কোনো লাইভ নেই'}
 if(k==='nt')return ((c.notices||[]).length)+'টি নোটিশ · AI '+((c.ai&&c.ai.on===false)?'বন্ধ':'চালু');
 if(k==='ads')return (c.ads&&c.ads.on)?'চালু আছে':'বন্ধ আছে';
 if(k==='st')return 'এন্ট্রি ফি, প্লেয়ার, গ্রুপ বক্স';
 if(k==='site')return 'স্লাইড ব্যানার, নোটিশ টিকার, যোগাযোগ';
 if(k==='ad')return ((c.admins||[]).length)+' জন এডমিন';
 if(k==='gh'){var g=null;try{g=localStorage.getItem('gh')}catch(e){}return g?'সংযুক্ত':'টোকেন দিন'}return ''}
var admSec='';
function keyOf(txt){for(var i=0;i<MAP.length;i++)if(txt.indexOf(MAP[i][0])>=0)return MAP[i][1];return 'site'}
function split(h){var parts=String(h).split(/(?=<h2[ >])/),map={};parts.forEach(function(p){if(!p)return;var m=p.match(/^<h2[^>]*>([\s\S]*?)<\/h2>/),k=m?keyOf(m[1].replace(/<[^>]+>/g,'')):'site';(map[k]=map[k]||[]).push(p)});return map}
function hub(map){var h='<h1 class="iot">এডমিন</h1><p class="iosub">টুর্নামেন্ট পরিচালনার সব অপশন, আলাদা আলাদা সেকশনে · ডিজাইন v6</p>';
 GRP.forEach(function(g){var rows=g[1].filter(function(k){return map[k]}).map(function(k){var s=SEC[k];return '<button class="ior" onclick="admGo(\''+k+'\')"><span class="ioi" style="background:linear-gradient(135deg,'+s.c[0]+','+s.c[1]+')">'+s.ic+'</span><span class="iot2"><b>'+s.t+'</b><small>'+esc(sub(k))+'</small></span><span class="ioc">›</span></button>'}).join('');
  if(rows)h+='<div class="iog"><div class="iogt">'+g[0]+'</div><div class="iol">'+rows+'</div></div>'});return h}
function page(k,blocks){var s=SEC[k];return '<button class="ioback" onclick="admGo(\'\')">‹ এডমিন</button><h1 class="iot"><span class="ioi" style="background:linear-gradient(135deg,'+s.c[0]+','+s.c[1]+')">'+s.ic+'</span> '+s.t+'</h1>'+blocks.join('')}
window.admGo=function(k){window.__ia=k?'ia-f':'ia-b';admSec=k;render();scrollTo(0,0)};
var _ad=window.adminPg;
if(_ad)window.adminPg=function(){var map=split(_ad());map.bg=[bgSec()];if(!admSec||!map[admSec])return hub(map);var hid=Object.keys(map).filter(function(k){return k!==admSec}).map(function(k){return map[k].join('')}).join('');return page(admSec,map[admSec])+'<div class="iohid" style="display:none" aria-hidden="true">'+hid+'</div>'};
var _n=window.nav;
if(_n)window.nav=function(p){if(p==='admin'&&typeof pg!=='undefined'&&pg!=='admin'&&!window.__keep)admSec='';window.__ia='ia-u';_n(p)};
window.lvGoAdmin=function(){admSec='live';window.__keep=1;nav('admin');window.__keep=0};
/* ---------- গ্লাস মেনু ---------- */
function cls(oc){if(/logout|login/.test(oc))return 'acc';if(/nav\('(score|draw|cards|admin)'\)|lvGoAdmin/.test(oc))return 'mng';return 'gen'}
function col(oc){return /logout/.test(oc)?['#ff453a','#d70015']:/theme/.test(oc)?['#5e5ce6','#3634a3']:/home/.test(oc)?['#0a84ff','#0060df']:/score/.test(oc)?['#ff9f0a','#ff6a00']:/draw/.test(oc)?['#bf5af2','#8e3fd1']:/cards/.test(oc)?['#ff375f','#d70050']:/lvGoAdmin/.test(oc)?['#ff453a','#d70015']:/admin/.test(oc)?['#8e8e93','#636366']:/login/.test(oc)?['#30d158','#12a150']:['#64d2ff','#32ade6']}
window.iosMc=function(){var m=document.getElementById('mn');if(m)m.classList.remove('o')};
function buildMenu(){var mn=document.getElementById('mn');if(!mn)return;var bs=[].slice.call(mn.querySelectorAll('button'));if(!bs.length||mn.querySelector('.iomr'))return;
 var G={gen:[],mng:[],acc:[]};
 bs.forEach(function(b){var oc=b.getAttribute('onclick')||'',t=(b.textContent||'').trim(),m=t.match(/^(\S+)\s+([\s\S]*)$/)||[0,'•',t];G[cls(oc)].push({oc:oc,ic:m[1],t:m[2]})});
 var T={gen:'সাধারণ',mng:'ম্যানেজমেন্ট',acc:'অ্যাকাউন্ট'},h='',i=0;
 ['gen','mng','acc'].forEach(function(k){if(!G[k].length)return;h+='<div class="iomg"><div class="iomt">'+T[k]+'</div>'+G[k].map(function(o){var c=col(o.oc);return '<button class="iomr" style="animation-delay:'+(i++*35)+'ms" onclick="'+esc(o.oc)+';iosMc()"><span class="ioi" style="background:linear-gradient(135deg,'+c[0]+','+c[1]+')">'+esc(o.ic)+'</span><span>'+esc(o.t)+'</span><span class="ioc">›</span></button>'}).join('')+'</div>'});
 mn.innerHTML=h}
/* ---------- ব্যাকগ্রাউন্ড সিস্টেম ---------- */
var PRE={stadium:'ETZ স্টেডিয়াম',aurora:'অরোরা',liquid:'লিকুইড',midnight:'মিডনাইট',mesh:'মেশ গ্রেডিয়েন্ট',neon:'নিয়ন গ্রিড',sunset:'সানসেট',ocean:'ওশান',carbon:'কার্বন',plain:'সাদামাটা'};
var BG={
 stadium:['#040b07','radial-gradient(60% 42% at 50% -6%,rgba(182,255,46,.34),transparent 72%),conic-gradient(from 138deg at 9% -4%,transparent 0deg,rgba(255,255,255,.13) 13deg,transparent 28deg,transparent 360deg),conic-gradient(from 194deg at 91% -4%,transparent 0deg,rgba(255,255,255,.13) 13deg,transparent 28deg,transparent 360deg),radial-gradient(circle at 50% 112%,transparent 0 17vmax,rgba(255,255,255,.16) calc(17vmax + 1.5px),transparent calc(17vmax + 3.5px)),radial-gradient(42% 32% at 88% 72%,rgba(23,201,168,.24),transparent 70%),radial-gradient(40% 30% at 8% 58%,rgba(139,92,246,.2),transparent 70%),repeating-linear-gradient(90deg,rgba(255,255,255,.028) 0 9vmax,transparent 9vmax 18vmax)'],
 aurora:['#06100a','radial-gradient(40% 40% at 15% 15%,rgba(182,255,46,.5),transparent 70%),radial-gradient(45% 45% at 85% 35%,rgba(23,201,168,.42),transparent 70%),radial-gradient(50% 50% at 30% 90%,rgba(139,92,246,.42),transparent 70%)'],
 liquid:['#070b14','radial-gradient(38% 38% at 18% 20%,rgba(255,95,160,.55),transparent 70%),radial-gradient(40% 40% at 82% 16%,rgba(90,120,255,.55),transparent 70%),radial-gradient(42% 42% at 70% 84%,rgba(40,220,190,.45),transparent 70%),radial-gradient(36% 36% at 14% 80%,rgba(255,190,60,.4),transparent 70%)'],
 midnight:['#050816','radial-gradient(1.5px 1.5px at 12% 18%,#fff,transparent),radial-gradient(1px 1px at 38% 62%,rgba(255,255,255,.7),transparent),radial-gradient(1.5px 1.5px at 72% 28%,#fff,transparent),radial-gradient(1px 1px at 88% 78%,rgba(255,255,255,.7),transparent),radial-gradient(1px 1px at 55% 90%,rgba(255,255,255,.8),transparent),radial-gradient(1px 1px at 24% 84%,rgba(255,255,255,.6),transparent),radial-gradient(50% 40% at 80% 10%,rgba(80,90,255,.35),transparent 70%),radial-gradient(45% 40% at 10% 90%,rgba(150,60,220,.3),transparent 70%)'],
 mesh:['#0b0614','radial-gradient(45% 45% at 12% 10%,rgba(255,110,196,.55),transparent 70%),radial-gradient(45% 45% at 88% 15%,rgba(120,115,245,.55),transparent 70%),radial-gradient(45% 45% at 15% 88%,rgba(79,172,254,.5),transparent 70%),radial-gradient(45% 45% at 88% 90%,rgba(249,212,35,.4),transparent 70%)'],
 neon:['#06040f','radial-gradient(60% 40% at 50% 0%,rgba(182,255,46,.32),transparent 70%),linear-gradient(rgba(182,255,46,.16) 1px,transparent 1px) 0 0/36px 36px,linear-gradient(90deg,rgba(182,255,46,.16) 1px,transparent 1px) 0 0/36px 36px'],
 sunset:['#14081f','radial-gradient(60% 50% at 50% 100%,rgba(255,140,60,.6),transparent 70%),radial-gradient(70% 60% at 50% 40%,rgba(190,60,140,.4),transparent 70%),linear-gradient(180deg,rgba(60,20,110,.55),transparent)'],
 ocean:['#03111c','radial-gradient(60% 40% at 50% 110%,rgba(10,190,220,.55),transparent 70%),radial-gradient(50% 40% at 10% 0%,rgba(20,90,200,.55),transparent 70%),radial-gradient(40% 30% at 90% 40%,rgba(20,200,180,.32),transparent 70%)'],
 carbon:['#0a0a0a','linear-gradient(120deg,transparent 40%,rgba(255,255,255,.06) 50%,transparent 60%),repeating-conic-gradient(#151515 0 25%,#0c0c0c 0 50%) 0 0/16px 16px'],
 plain:['transparent','none']};
function BX(){var c=S.cfg;if(!c.bgx||typeof c.bgx!=='object')c.bgx={p:'stadium',anim:true,dim:0,zm:.9,lite:'auto'};return c.bgx}
[].slice.call(document.querySelectorAll('#iosbg')).forEach(function(e){e.remove()});
var bg=document.createElement('div');bg.id='iosbg';bg.innerHTML='<i class="iov"></i>';document.body.insertBefore(bg,document.body.firstChild);
function isLite(b){if(b.lite==='on')return true;if(b.lite==='off')return false;var m=navigator.deviceMemory;return !!(m&&m<=3)||!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)}
function applyLook(){var b=BX(),h=document.documentElement;if(!PRE[b.p])b.p='stadium';h.style.setProperty('--zm',String(b.zm||.9));h.style.setProperty('--dim',String((b.dim||0)/100));var lt=isLite(b);h.classList.toggle('lite',lt);var c='bgv bgp-'+b.p+((b.anim!==false&&!lt)?' anim':'');if(bg.className!==c)bg.className=c}
window.bgP=function(k){BX().p=k;mk()};window.bgS=function(k,v){BX()[k]=v;mk()};window.bgReset=function(){S.cfg.bgx=null;mk()};
function bgSec(){var b=BX(),z=[['0.82','খুব ছোট'],['0.86','ছোট'],['0.9','মাঝারি (ডিফল্ট)'],['0.95','একটু ছোট'],['1','স্বাভাবিক']],lt=[['auto','অটো (ফোন অনুযায়ী)'],['on','চালু (হালকা, দ্রুত)'],['off','বন্ধ (পুরো গ্লাস ইফেক্ট)']];
 return '<h2>🎨 ব্যাকগ্রাউন্ড</h2><div class="card"><div class="bgg">'+Object.keys(PRE).map(function(k){return '<button class="bgb'+(b.p===k?' on':'')+'" onclick="bgP(\''+k+'\')" aria-pressed="'+(b.p===k)+'"><i class="bgth bgv bgp-'+k+'"></i><span>'+PRE[k]+'</span></button>'}).join('')+'</div>'
 +'<label><input type="checkbox" '+(b.anim!==false?'checked':'')+' onchange="bgS(\'anim\',this.checked)"> ব্যাকগ্রাউন্ড অ্যানিমেশন</label>'
 +'<label>আবছা করুন (লেখা পরিষ্কার পড়ার জন্য): <b>'+(b.dim||0)+'%</b></label><input type="range" min="0" max="70" step="5" value="'+(b.dim||0)+'" oninput="this.previousElementSibling.firstElementChild.textContent=this.value+\'%\'" onchange="bgS(\'dim\',+this.value)">'
 +'<label>ইন্টারফেসের মাপ (ছোট করলে সব কিছু কমপ্যাক্ট দেখায়)</label><select onchange="bgS(\'zm\',+this.value)">'+z.map(function(o){return '<option value="'+o[0]+'"'+(Math.abs((+b.zm||.9)-(+o[0]))<.001?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select>'
 +'<label>লাইট মোড (ধীর ফোনে গ্লাস ব্লার বন্ধ করে)</label><select onchange="bgS(\'lite\',this.value)">'+lt.map(function(o){return '<option value="'+o[0]+'"'+((b.lite||'auto')===o[0]?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select>'
 +'<div class="row"><button class="btn g" onclick="bgReset()">ডিফল্টে ফিরুন</button></div><p class="hint">বদলে নিচের প্রকাশ করুন চাপলে সবার সাইটে নতুন ব্যাকগ্রাউন্ড আসবে।</p></div>'}
/* ---------- স্টাইল ---------- */
var bgcss=Object.keys(BG).map(function(k){return '.bgp-'+k+'{background-color:'+BG[k][0]+'}.bgp-'+k+'::before{background:'+BG[k][1]+'}'}).join('');
var GL='background:linear-gradient(135deg,rgba(255,255,255,.1),rgba(255,255,255,0) 45%),var(--gl)!important;-webkit-backdrop-filter:blur(14px) saturate(1.6);backdrop-filter:blur(14px) saturate(1.6);border:1px solid var(--gb)!important;box-shadow:inset 0 1px 0 var(--hi),inset 0 -1px 0 rgba(0,0,0,.1),var(--sh)!important';
var st=document.createElement('style');st.textContent=bgcss
+':root{--zm:.9;--gl:color-mix(in srgb,var(--sf) 50%,transparent);--gb:color-mix(in srgb,var(--tx) 15%,transparent);--hi:rgba(255,255,255,.22);--sh:0 10px 28px rgba(0,0,0,.28)}'
+':root[data-theme="light"]{--hi:rgba(255,255,255,.85);--sh:0 8px 22px rgba(30,50,30,.14)}'
+'@media(prefers-color-scheme:light){:root:not([data-theme="dark"]){--hi:rgba(255,255,255,.85);--sh:0 8px 22px rgba(30,50,30,.14)}}'
+'#iosbg{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}.bgv{position:relative;overflow:hidden}.bgv::before{content:"";position:absolute;inset:-18%}'
+'#iosbg::after{content:"";position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 35%,transparent 55%,rgba(0,0,0,.5))}#iosbg .iov{position:absolute;inset:0;z-index:1;background:var(--bg);opacity:var(--dim,0)}'
+'.bgv.anim::before{animation:iofl 30s ease-in-out infinite;will-change:transform}@keyframes iofl{50%{transform:translate(4%,3%) scale(1.1) rotate(2deg)}}'
+'@media(prefers-color-scheme:light){:root:not([data-theme="dark"]) #iosbg{background-color:transparent!important;opacity:.5}}:root[data-theme="light"] #iosbg{background-color:transparent!important;opacity:.5}'
+'html{background:var(--bg)}body{background:transparent!important;background-image:none!important}.wrap{zoom:var(--zm,.9)}'
/* হেডার + মেনু বাটন */
+'header{background:linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,0)),color-mix(in srgb,var(--bg) 55%,transparent)!important;-webkit-backdrop-filter:blur(22px) saturate(1.8);backdrop-filter:blur(22px) saturate(1.8);border-bottom:1px solid var(--gb)!important;border-radius:0 0 24px 24px;padding:7px 12px!important;box-shadow:0 1px 0 rgba(182,255,46,.35),0 10px 30px rgba(0,0,0,.3)}'
+'.logo{font-size:19px!important}.logo b{font-size:24px!important}.logo small{font-size:10px!important;letter-spacing:2px!important}'
+'.ham{width:38px!important;height:38px!important;font-size:19px!important;border-radius:13px!important;background:var(--gl);border:1px solid var(--gb)!important;box-shadow:inset 0 1px 0 var(--hi)}'
+'h2{font-size:16px!important;margin:18px 4px 8px!important}h2::before{width:4px!important;height:16px!important;border-radius:3px}'
/* গ্লাস কার্ড */
+'.card,.pill,.mcd,.adm>div,.mi,.lvp2{'+GL+'}.card{border-radius:22px!important}.pill,.mcd,.mi,.lvp2,.adm>div{border-radius:18px!important}'
+'.nbc,.nbh,.nbhm,.tpg div{background:linear-gradient(135deg,rgba(255,255,255,.09),rgba(255,255,255,0) 45%),var(--gl);-webkit-backdrop-filter:blur(12px) saturate(1.5);backdrop-filter:blur(12px) saturate(1.5);box-shadow:inset 0 1px 0 var(--hi),var(--sh)}'
+'.io-cp{clip-path:none!important;border-radius:22px!important;'+GL+'}.io-ic{clip-path:none!important;border-radius:30%!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.4)!important}'
+'.pill,.pill>div{font-size:14px!important}.circ{width:150px!important;height:150px!important}.sxv{font-size:22px!important}'
+'table{font-size:14px}td{padding:6px 2px!important}.tabs button{flex:0 0 40px!important;height:40px!important;font-size:17px!important;border-radius:14px!important}'
/* ব্যানার ও টিকার */
+'.hero2{border-radius:26px!important;border:1px solid var(--gb)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 16px 40px rgba(0,0,0,.38)}.hero2 .s{min-height:150px!important}.s h1{font-size:25px!important}'
+'.tick{font-size:14px;margin:10px 0!important;border-radius:999px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 8px 22px color-mix(in srgb,var(--ac) 30%,transparent)}.tick span{padding-top:6px!important}'
/* বাটন */
+'.btn{border-radius:999px!important;padding:9px 15px!important;font-size:14px;background:linear-gradient(180deg,color-mix(in srgb,var(--ac) 92%,#fff),color-mix(in srgb,var(--ac) 86%,#000));box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 4px 12px color-mix(in srgb,var(--ac) 20%,transparent);transition:transform .25s cubic-bezier(.2,.9,.3,1.4)}.btn:active,.tbi:active,.ior:active{transform:scale(.95)}'
+'.btn.io-big{border-radius:24px!important;color:var(--on,#0b1a05);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 6px 18px color-mix(in srgb,var(--ac) 16%,transparent)!important}.btn.g{background:var(--gl);color:var(--tx);border:1px solid var(--gb);box-shadow:inset 0 1px 0 var(--hi);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}'
/* ফুটার */
+'.ft{background:var(--gl)!important;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border-top:1px solid var(--gb)!important;border-radius:26px 26px 0 0}.ft a{width:46px!important;height:46px!important}'
/* ড্রয়ার, AI চ্যাট */
+'.drs,.dgc{background:color-mix(in srgb,var(--sf) 72%,transparent)!important;-webkit-backdrop-filter:blur(28px) saturate(1.8);backdrop-filter:blur(28px) saturate(1.8);border:1px solid var(--gb)!important;border-radius:28px!important;box-shadow:inset 0 1px 0 var(--hi),0 30px 70px rgba(0,0,0,.5)!important}'
+'.aic{background:radial-gradient(ellipse at 50% -10%,rgba(182,255,46,.22),transparent 55%),rgba(5,13,8,.8)!important;-webkit-backdrop-filter:blur(26px) saturate(1.6);backdrop-filter:blur(26px) saturate(1.6)}.aih,.aif{background:rgba(255,255,255,.06)!important;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}'
/* নিচের বার: ভাসমান গ্লাস ক্যাপসুল */
+'.tbn{left:10px!important;right:10px!important;bottom:calc(8px + env(safe-area-inset-bottom,0px))!important;height:62px!important;padding:0 6px!important;border-radius:32px;background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,0)),color-mix(in srgb,var(--sf) 58%,transparent)!important;-webkit-backdrop-filter:blur(26px) saturate(1.8);backdrop-filter:blur(26px) saturate(1.8);border:1px solid var(--gb)!important;box-shadow:inset 0 1px 0 var(--hi),0 14px 34px rgba(0,0,0,.42)!important}'
+'.tbn .tbi.on::before{top:5px!important;bottom:5px;left:2px!important;right:2px!important;height:auto!important;border-radius:20px!important;z-index:-1;background:color-mix(in srgb,var(--ac) 16%,transparent)!important;box-shadow:inset 0 1px 0 var(--hi)!important}.tbn .tbi{isolation:isolate}'
+'.tbn .tbw{box-shadow:0 0 0 5px color-mix(in srgb,var(--bg) 55%,transparent),0 0 0 6px var(--gb),0 10px 24px rgba(0,0,0,.5)!important}'
/* হ্যামবার্গার মেনু */
+'.menu{padding:10px!important;min-width:270px!important;border-radius:28px!important;background:color-mix(in srgb,var(--sf) 62%,transparent)!important;-webkit-backdrop-filter:blur(30px) saturate(1.8);backdrop-filter:blur(30px) saturate(1.8);border:1px solid var(--gb)!important;box-shadow:inset 0 1px 0 var(--hi),0 24px 60px rgba(0,0,0,.5)!important}'
+'.iomg{margin:2px 0 8px;background:color-mix(in srgb,var(--tx) 7%,transparent);border-radius:22px;padding:4px}.iomt{font-size:11px;letter-spacing:.8px;color:var(--mu);padding:8px 12px 2px;text-transform:uppercase}'
+'.menu .iomr{display:flex;align-items:center;gap:12px;width:100%;padding:9px 10px;border-radius:16px;text-align:left;background:none;color:var(--tx);font-size:16px;opacity:0;animation:iori .4s cubic-bezier(.2,.9,.3,1.1) forwards}.menu .iomr:active{background:color-mix(in srgb,var(--tx) 14%,transparent)}@keyframes iori{from{opacity:0;transform:translateX(-12px)}to{opacity:1;transform:none}}'
+'.ioi{width:34px;height:34px;border-radius:11px;display:inline-grid;place-items:center;font-size:18px;flex:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.45)}.ioc{margin-left:auto;color:var(--mu);font-size:22px}'
/* সেকশন বদলের অ্যানিমেশন */
+'#root.ia-f{animation:iaf .5s cubic-bezier(.2,.9,.3,1.05)}#root.ia-b{animation:iab .5s cubic-bezier(.2,.9,.3,1.05)}#root.ia-u{animation:iau .45s cubic-bezier(.2,.9,.3,1.05)}'
+'@keyframes iaf{from{opacity:0;transform:translateX(44px) scale(.98)}to{opacity:1;transform:none}}@keyframes iab{from{opacity:0;transform:translateX(-44px) scale(.98)}to{opacity:1;transform:none}}@keyframes iau{from{opacity:0;transform:translateY(22px) scale(.97)}to{opacity:1;transform:none}}'
/* এডমিন হাব */
+'.iot{display:flex;align-items:center;gap:12px;font:800 30px/1.1 "Hind Siliguri",sans-serif;margin:14px 4px 4px}.iot .ioi{width:42px;height:42px;font-size:22px;border-radius:14px}.iosub{margin:0 4px 12px;color:var(--mu)}'
+'.iog{margin:14px 0}.iogt{font-size:12px;letter-spacing:.8px;color:var(--mu);margin:0 16px 6px;text-transform:uppercase}'
+'.iol{border-radius:26px;overflow:hidden;background:var(--gl);-webkit-backdrop-filter:blur(18px) saturate(1.6);backdrop-filter:blur(18px) saturate(1.6);border:1px solid var(--gb);box-shadow:inset 0 1px 0 var(--hi),var(--sh)}'
+'.ior{position:relative;display:flex;align-items:center;gap:13px;width:100%;padding:12px 16px;background:none;border:0;text-align:left;color:var(--tx);transition:background .2s,transform .2s}.ior+.ior::before{content:"";position:absolute;left:64px;right:0;top:0;height:1px;background:color-mix(in srgb,var(--tx) 12%,transparent)}.ior:active{background:color-mix(in srgb,var(--tx) 10%,transparent)}'
+'.iot2{display:flex;flex-direction:column;gap:2px;min-width:0}.iot2 b{font-size:16px}.iot2 small{color:var(--mu);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
+'.ioback{display:inline-flex;align-items:center;margin-top:10px;padding:8px 16px 8px 12px;border-radius:999px;font-weight:700;color:var(--ac);background:var(--gl);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid var(--gb);box-shadow:inset 0 1px 0 var(--hi)}'
+'#root.ios h2{display:block;font-size:12px!important;letter-spacing:.8px;text-transform:uppercase;color:var(--mu);margin:22px 16px 8px!important}#root.ios h2::before{display:none}'
+'#root.ios input:not([type=checkbox]):not([type=file]):not([type=range]),#root.ios select,#root.ios textarea{background:color-mix(in srgb,var(--tx) 8%,transparent);border:1px solid color-mix(in srgb,var(--tx) 12%,transparent);border-radius:14px;padding:10px 13px}'
+'#root.ios label:has(>input[type=checkbox]){display:flex;align-items:center;gap:12px;color:var(--tx);font-size:15px}'
+'#root.ios input[type=checkbox]{-webkit-appearance:none;appearance:none;width:51px!important;height:31px;border-radius:16px;background:rgba(120,120,128,.36);position:relative;flex:none;margin:0;padding:0;border:0;cursor:pointer;transition:background .3s}'
+'#root.ios input[type=checkbox]::after{content:"";position:absolute;left:2px;top:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 3px 8px rgba(0,0,0,.35);transition:transform .35s cubic-bezier(.2,.9,.3,1.3)}#root.ios input[type=checkbox]:checked{background:#34c759}#root.ios input[type=checkbox]:checked::after{transform:translateX(20px)}'
/* ব্যাকগ্রাউন্ড বাছাইয়ের গ্রিড */
+'.bgg{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:12px}.bgb{display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px;border-radius:18px;background:color-mix(in srgb,var(--tx) 6%,transparent);border:2px solid transparent;font-size:12px;color:var(--tx)}.bgb.on{border-color:var(--ac)}.bgth{display:block;width:100%;aspect-ratio:1.5;border-radius:13px}'
/* লাইট মোড: ধীর ফোনে ব্লার বন্ধ */
+'html.lite *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html.lite .card,html.lite .pill,html.lite .mcd,html.lite .mi,html.lite .lvp2,html.lite .iol,html.lite .io-cp{background:color-mix(in srgb,var(--sf) 88%,transparent)!important}html.lite .tbn,html.lite .menu,html.lite header{background:color-mix(in srgb,var(--sf) 94%,transparent)!important}'
+'@media(prefers-reduced-motion:reduce){#root.ia-f,#root.ia-b,#root.ia-u,.menu .iomr,.bgv.anim::before{animation:none!important}.menu .iomr{opacity:1}}';
document.head.appendChild(st);
/* ---------- ক্লিপ-পাথ বক্স গুলো গ্লাস স্কুইরকল বানানো (ক্লাসের নাম না জেনেই) ---------- */
function shape(){var r=document.getElementById('root');if(!r)return;[].forEach.call(r.querySelectorAll('.btn'),function(b){if(b.offsetHeight>70&&!b.classList.contains('g'))b.classList.add('io-big')});var els=r.querySelectorAll('*'),n=0;
 for(var i=0;i<els.length&&n<500;i++){var e=els[i];if(e.classList.contains('io-cp')||e.classList.contains('io-ic'))continue;var w=e.offsetWidth,h=e.offsetHeight;if(w<30||h<30||w>420)continue;n++;
  var cs=getComputedStyle(e);if(!cs.clipPath||cs.clipPath==='none'||cs.position==='absolute'||cs.position==='fixed')continue;
  if(w<80&&h<80){e.classList.add('io-ic')}else if(h>=90&&!e.querySelector('img,canvas,video,iframe')){e.classList.add('io-cp')}}}
/* ---------- এডমিন পেজে কোনো এরর হলে ছোট লাল বার্তা (স্ক্রিনশট দিলে ঠিক করা সহজ) ---------- */
var eb=document.createElement('div');eb.id='ioerr';document.body.appendChild(eb);var et=0;
function showErr(m){try{if(typeof pg==='undefined'||pg!=='admin')return;eb.textContent='⚠ '+m;eb.classList.add('o');clearTimeout(et);et=setTimeout(function(){eb.classList.remove('o')},12000)}catch(x){}}
window.addEventListener('error',function(e){showErr((e.message||'error')+(e.filename?' — '+String(e.filename).split('/').pop()+':'+e.lineno:''))});
window.addEventListener('unhandledrejection',function(e){showErr(String(e.reason&&e.reason.message||e.reason||'error'))});
var st2=document.createElement('style');st2.textContent='#ioerr{position:fixed;left:12px;right:12px;top:calc(76px + env(safe-area-inset-top,0px));z-index:70;display:none;padding:10px 14px;border-radius:16px;background:rgba(255,69,58,.94);color:#fff;font-size:12px;line-height:1.4;word-break:break-word;box-shadow:0 10px 30px rgba(0,0,0,.4)}#ioerr.o{display:block}';document.head.appendChild(st2);
/* ---------- রেন্ডার হুক ---------- */
var _r=window.render;
window.render=function(){_r();var r=document.getElementById('root'),on=typeof pg!=='undefined'&&pg!=='home';
 if(r){r.classList.toggle('ios',on);var a=window.__ia;if(a){window.__ia=0;['ia-f','ia-b','ia-u'].forEach(function(c){r.classList.remove(c)});void r.offsetWidth;r.classList.add(a)}}
 try{applyLook()}catch(e){}buildMenu();try{shape();setTimeout(shape,350)}catch(e){}};
if(typeof render==='function')render();
})();
