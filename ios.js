/* ios.js : iOS 26 "লিকুইড গ্লাস" ডিজাইন + এডমিন সেকশন আলাদা পেজ + সেকশন বদলের অ্যানিমেশন + গ্লাস মেনু (এটা সবার শেষে লোড হবে) */
(function(){
var SEC={tour:{ic:'🏁',t:'টুর্নামেন্ট',c:['#ff9f0a','#ff6a00']},pl:{ic:'👥',t:'প্লেয়ার ও রেজিস্ট্রেশন',c:['#30d158','#12a150']},live:{ic:'🔴',t:'লাইভ',c:['#ff453a','#d70015']},
 nt:{ic:'🔔',t:'নোটিশ ও AI সহকারী',c:['#bf5af2','#8e3fd1']},ads:{ic:'📢',t:'বিজ্ঞাপন',c:['#0a84ff','#0060df']},st:{ic:'📊',t:'পরিসংখ্যান বক্স',c:['#64d2ff','#32ade6']},
 site:{ic:'🖼️',t:'ব্যানার ও সেটিং',c:['#ffd60a','#ff9f0a']},ad:{ic:'🛡️',t:'এডমিন ও পাসওয়ার্ড',c:['#8e8e93','#636366']},gh:{ic:'🔗',t:'GitHub সংযোগ',c:['#5e5ce6','#3634a3']}};
var GRP=[['টুর্নামেন্ট',['tour','pl','live']],['প্রচার ও যোগাযোগ',['nt','ads','st']],['সাইট ও সেটিং',['site','ad','gh']]];
var MAP=[['GitHub','gh'],['টুর্নামেন্ট তৈরি','tour'],['রেজিস্ট্রেশন','pl'],['প্লেয়ার','pl'],['এডমিনের','ad'],['লগইন','ad'],['লাইভ','live'],['বিজ্ঞাপন','ads'],['পরিসংখ্যান','st'],['নোটিশ','nt'],['AI','nt'],['স্লাইড','site'],['সেটিং','site']];
function sub(k){var c=S.cfg;
 if(k==='tour')return c.title||'';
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
function split(h){var parts=h.split(/(?=<h2[ >])/),map={};parts.forEach(function(p){if(!p)return;var m=p.match(/^<h2[^>]*>([\s\S]*?)<\/h2>/),k=m?keyOf(m[1].replace(/<[^>]+>/g,'')):'site';(map[k]=map[k]||[]).push(p)});return map}
function hub(map){var h='<h1 class="iot">এডমিন</h1><p class="iosub">টুর্নামেন্ট পরিচালনার সব অপশন, আলাদা আলাদা সেকশনে</p>';
 GRP.forEach(function(g){var rows=g[1].filter(function(k){return map[k]}).map(function(k){var s=SEC[k];return '<button class="ior" onclick="admGo(\''+k+'\')"><span class="ioi" style="background:linear-gradient(135deg,'+s.c[0]+','+s.c[1]+')">'+s.ic+'</span><span><b>'+s.t+'</b><small>'+esc(sub(k))+'</small></span><span class="ioc">›</span></button>'}).join('');
  if(rows)h+='<div class="iog"><div class="iogt">'+g[0]+'</div><div class="iol">'+rows+'</div></div>'});return h}
function page(k,blocks){var s=SEC[k];return '<button class="ioback" onclick="admGo(\'\')">‹ এডমিন</button><h1 class="iot"><span class="ioi" style="background:linear-gradient(135deg,'+s.c[0]+','+s.c[1]+')">'+s.ic+'</span> '+s.t+'</h1>'+blocks.join('')}
window.admGo=function(k){window.__ia=k?'ia-f':'ia-b';admSec=k;render();scrollTo(0,0)};
var _ad=window.adminPg;
window.adminPg=function(){var map=split(_ad());return (!admSec||!map[admSec])?hub(map):page(admSec,map[admSec])};
var _n=window.nav;
window.nav=function(p){if(p==='admin'&&pg!=='admin'&&!window.__keep)admSec='';window.__ia='ia-u';_n(p)};
window.lvGoAdmin=function(){admSec='live';window.__keep=1;nav('admin');window.__keep=0};
/* গ্লাস মেনু */
function cls(oc){if(/logout|login/.test(oc))return['acc'];if(/nav\('(score|draw|cards|admin)'\)|lvGoAdmin/.test(oc))return['mng'];return['gen']}
function col(oc){return /logout/.test(oc)?['#ff453a','#d70015']:/theme/.test(oc)?['#5e5ce6','#3634a3']:/home/.test(oc)?['#0a84ff','#0060df']:/score/.test(oc)?['#ff9f0a','#ff6a00']:/draw/.test(oc)?['#bf5af2','#8e3fd1']:/cards/.test(oc)?['#ff375f','#d70050']:/lvGoAdmin/.test(oc)?['#ff453a','#d70015']:/admin/.test(oc)?['#8e8e93','#636366']:/login/.test(oc)?['#30d158','#12a150']:['#64d2ff','#32ade6']}
window.iosMc=function(){var m=document.getElementById('mn');if(m)m.classList.remove('o')};
function buildMenu(){var mn=document.getElementById('mn');if(!mn)return;var bs=[].slice.call(mn.querySelectorAll('button'));if(!bs.length||mn.querySelector('.iomr'))return;
 var G={gen:[],mng:[],acc:[]};
 bs.forEach(function(b){var oc=b.getAttribute('onclick')||'',t=(b.textContent||'').trim(),m=t.match(/^(\S+)\s+([\s\S]*)$/)||[0,'•',t];G[cls(oc)[0]].push({oc:oc,ic:m[1],t:m[2]})});
 var T={gen:'সাধারণ',mng:'ম্যানেজমেন্ট',acc:'অ্যাকাউন্ট'},h='',i=0;
 ['gen','mng','acc'].forEach(function(k){if(!G[k].length)return;h+='<div class="iomg"><div class="iomt">'+T[k]+'</div>'+G[k].map(function(o){var c=col(o.oc);return '<button class="iomr" style="animation-delay:'+(i++*35)+'ms" onclick="'+esc(o.oc)+';iosMc()"><span class="ioi" style="background:linear-gradient(135deg,'+c[0]+','+c[1]+')">'+esc(o.ic)+'</span><span>'+esc(o.t)+'</span><span class="ioc">›</span></button>'}).join('')+'</div>'});
 mn.innerHTML=h}
/* ব্যাকগ্রাউন্ড ও স্টাইল */
var bg=document.createElement('div');bg.id='iosbg';bg.innerHTML='<i style="left:-15vmax;top:-10vmax;background:#b6ff2e"></i><i style="right:-20vmax;top:25vh;background:#17c9a8;animation-delay:-7s"></i><i style="left:10vw;bottom:-25vmax;background:#8b5cf6;animation-delay:-14s"></i>';document.body.appendChild(bg);
var st=document.createElement('style');st.textContent='#iosbg{position:fixed;inset:0;z-index:-1;opacity:0;transition:opacity .7s;pointer-events:none;overflow:hidden}body.iosb #iosbg{opacity:1}#iosbg i{position:absolute;width:62vmax;height:62vmax;border-radius:50%;filter:blur(70px);opacity:.28;animation:iofl 24s ease-in-out infinite}@keyframes iofl{50%{transform:translate(8vmax,6vmax) scale(1.15)}}'
+'.menu{padding:10px!important;min-width:270px!important;border-radius:30px!important;background:color-mix(in srgb,var(--sf) 62%,transparent)!important;-webkit-backdrop-filter:blur(30px) saturate(1.8);backdrop-filter:blur(30px) saturate(1.8);border:1px solid color-mix(in srgb,var(--tx) 16%,transparent)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 26px 60px rgba(0,0,0,.5)!important;transform-origin:top left;max-height:80vh;overflow:auto}.menu.o{animation:iomenu .4s cubic-bezier(.2,.9,.3,1.15)}@keyframes iomenu{from{opacity:0;transform:scale(.78) translateY(-12px)}to{opacity:1;transform:none}}'
+'.iomg{margin:2px 0 8px;background:color-mix(in srgb,var(--tx) 7%,transparent);border-radius:22px;padding:4px}.iomt{font-size:11px;letter-spacing:.8px;color:var(--mu);padding:8px 12px 2px;text-transform:uppercase}'
+'.menu .iomr{display:flex;align-items:center;gap:12px;width:100%;padding:9px 10px;border-radius:16px;text-align:left;background:none;color:var(--tx);font-size:16px;opacity:0;animation:iori .4s cubic-bezier(.2,.9,.3,1.1) forwards}.menu .iomr:active{background:color-mix(in srgb,var(--tx) 14%,transparent)}@keyframes iori{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}'
+'.ioi{width:34px;height:34px;border-radius:11px;display:inline-grid;place-items:center;font-size:18px;flex:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.45)}.ioc{margin-left:auto;color:var(--mu);font-size:22px}'
+'#root.ia-f{animation:iaf .52s cubic-bezier(.2,.9,.3,1.05)}#root.ia-b{animation:iab .52s cubic-bezier(.2,.9,.3,1.05)}#root.ia-u{animation:iau .5s cubic-bezier(.2,.9,.3,1.05)}'
+'@keyframes iaf{from{opacity:0;transform:translateX(48px) scale(.98);filter:blur(10px)}to{opacity:1;transform:none;filter:none}}@keyframes iab{from{opacity:0;transform:translateX(-48px) scale(.98);filter:blur(10px)}to{opacity:1;transform:none;filter:none}}@keyframes iau{from{opacity:0;transform:translateY(26px) scale(.97);filter:blur(8px)}to{opacity:1;transform:none;filter:none}}'
+'.iot{display:flex;align-items:center;gap:12px;font:800 34px/1.1 "Hind Siliguri",sans-serif;margin:16px 4px 4px}.iot .ioi{width:44px;height:44px;font-size:24px;border-radius:14px}.iosub{margin:0 4px 14px;color:var(--mu)}'
+'.iog{margin:16px 0}.iogt{font-size:12px;letter-spacing:.8px;color:var(--mu);margin:0 16px 6px;text-transform:uppercase}'
+'.iol{border-radius:28px;overflow:hidden;background:color-mix(in srgb,var(--sf) 58%,transparent);-webkit-backdrop-filter:blur(22px) saturate(1.7);backdrop-filter:blur(22px) saturate(1.7);border:1px solid color-mix(in srgb,var(--tx) 14%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 14px 34px rgba(0,0,0,.3)}'
+'.ior{position:relative;display:flex;align-items:center;gap:13px;width:100%;padding:13px 16px;background:none;border:0;text-align:left;color:var(--tx);transition:background .2s}.ior+.ior::before{content:"";position:absolute;left:64px;right:0;top:0;height:1px;background:color-mix(in srgb,var(--tx) 12%,transparent)}.ior:active{background:color-mix(in srgb,var(--tx) 12%,transparent)}.ior b{display:block;font-size:16px}.ior small{color:var(--mu);font-size:13px}'
+'.ioback{display:inline-flex;align-items:center;margin-top:12px;padding:9px 18px 9px 14px;border-radius:999px;font-weight:700;color:var(--ac);background:color-mix(in srgb,var(--sf) 55%,transparent);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border:1px solid color-mix(in srgb,var(--tx) 14%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,.22);font-size:16px}'
+'#root.ios h2{display:block;font-size:12px;letter-spacing:.8px;text-transform:uppercase;color:var(--mu);margin:24px 16px 8px}#root.ios h2::before{display:none}'
+'#root.ios .card{background:color-mix(in srgb,var(--sf) 58%,transparent);-webkit-backdrop-filter:blur(22px) saturate(1.7);backdrop-filter:blur(22px) saturate(1.7);border:1px solid color-mix(in srgb,var(--tx) 14%,transparent);border-radius:26px;box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 -1px 0 rgba(0,0,0,.1),0 12px 30px rgba(0,0,0,.26);padding:16px}'
+'#root.ios .mi,#root.ios .lvp2{background:color-mix(in srgb,var(--sf) 55%,transparent);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid color-mix(in srgb,var(--tx) 12%,transparent);border-radius:20px}'
+'#root.ios input:not([type=checkbox]):not([type=file]):not([type=range]),#root.ios select,#root.ios textarea{background:color-mix(in srgb,var(--tx) 8%,transparent);border:1px solid color-mix(in srgb,var(--tx) 12%,transparent);border-radius:14px;padding:11px 14px}'
+'#root.ios .btn{border-radius:999px;background:linear-gradient(180deg,color-mix(in srgb,var(--ac) 78%,#fff),var(--ac));box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 6px 16px color-mix(in srgb,var(--ac) 32%,transparent);transition:transform .25s cubic-bezier(.2,.9,.3,1.4)}#root.ios .btn:active{transform:scale(.94)}'
+'#root.ios .btn.g{background:color-mix(in srgb,var(--tx) 12%,transparent);color:var(--tx);box-shadow:inset 0 1px 0 rgba(255,255,255,.22);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}'
+'#root.ios label:has(>input[type=checkbox]){display:flex;align-items:center;gap:12px;color:var(--tx);font-size:15px}'
+'#root.ios input[type=checkbox]{-webkit-appearance:none;appearance:none;width:51px!important;height:31px;border-radius:16px;background:rgba(120,120,128,.36);position:relative;flex:none;margin:0;padding:0;border:0;cursor:pointer;transition:background .3s}'
+'#root.ios input[type=checkbox]::after{content:"";position:absolute;left:2px;top:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 3px 8px rgba(0,0,0,.35);transition:transform .35s cubic-bezier(.2,.9,.3,1.3)}#root.ios input[type=checkbox]:checked{background:#34c759}#root.ios input[type=checkbox]:checked::after{transform:translateX(20px)}'
+'html.lite #iosbg,html.lite #root.ios .card,html.lite .iol,html.lite .menu,html.lite .ioback{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html.lite #iosbg i{filter:blur(40px)}'
+'@media(prefers-reduced-motion:reduce){#root.ia-f,#root.ia-b,#root.ia-u,.menu.o,.menu .iomr,#iosbg i{animation:none!important}.menu .iomr{opacity:1}}';
document.head.appendChild(st);
var _r=window.render;
window.render=function(){_r();var r=document.getElementById('root'),on=pg!=='home';r.classList.toggle('ios',on);document.body.classList.toggle('iosb',on);
 var a=window.__ia;if(a){window.__ia=0;['ia-f','ia-b','ia-u'].forEach(function(c){r.classList.remove(c)});void r.offsetWidth;r.classList.add(a)}buildMenu()};
if(typeof render==='function')render();
})();
