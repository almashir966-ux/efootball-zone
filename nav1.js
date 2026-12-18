/* nav.js (v3: টুর্নামেন্ট কর্নার + সেন্টার WhatsApp + নেভ ফিক্স + নোটিশ বোর্ড থিম + পুরো-সাইট AI) : নিচের নেভিগেশন বার (হোম, টুর্নামেন্ট, নোটিশ, WhatsApp, সদস্য, AI) + নোটিশ বোর্ড + AI সহকারী "স্ট্রাইকার" (স্টেডিয়াম নাইট থিম) */
(function(){
var SV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">';
var ICO={home:SV+'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',cup:SV+'<path d="M8 4h8v5a4 4 0 0 1-8 0V4z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4"/><path d="M12 13v4M9 20h6M10 17h4"/></svg>',bell:SV+'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4l2-2z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>',users:SV+'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c3 .2 5 2.3 5 5.3"/></svg>',bot:SV+'<rect x="4" y="7" width="16" height="12" rx="4"/><path d="M12 7V4"/><circle cx="12" cy="3.3" r="1"/><circle cx="9" cy="13" r="1.3"/><circle cx="15" cy="13" r="1.3"/><path d="M2 12v3M22 12v3"/></svg>'};
var WA='<svg viewBox="0 0 32 32"><path fill="#25d366" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.5.7 4.8 2 6.8L3 29l6.8-2.2A12.6 12.6 0 0 0 16 28.2c7 0 12.7-5.6 12.7-12.6S23 3 16 3z"/><path fill="#fff" d="M22.3 19.4c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.6 8.6 0 0 1-4.3-3.7c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.300c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.400 1 2.800 1.200 3a11.300 11.300 0 0 0 4.900 4.200c1.800.7 2.500.8 3.400.6.600-.1 1.900-.8 2.200-1.500s.3-1.400.2-1.500-.2-.2-.5-.4z"/></svg>';
function LOGO(id,big){return '<svg viewBox="0 0 48 48"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3ff7a"/><stop offset="1" stop-color="#6fcf1b"/></linearGradient></defs><circle cx="24" cy="24" r="22" fill="#0b1a0f" stroke="url(#'+id+')" stroke-width="3"/><circle cx="24" cy="26" r="13" fill="#fff"/><path d="M24 17.500l6 4.300-2.300 7H20.300l-2.300-7z" fill="#111"/><path d="M24 17.500V13M30 21.800l4-2M27.700 28.800l3 3.400M20.300 28.800l-3 3.400M18 21.800l-4-2" stroke="#111" stroke-width="1.6" stroke-linecap="round"/><path d="M34 4l-5 9h4l-3 8 8-11h-4z" fill="url(#'+id+')"/></svg>'}
function AI(){var c=S.cfg;if(!c.ai)c.ai={on:true,name:'স্ট্রাইকার',greet:'',about:'',purpose:'',prize:'',rules:'',qa:[]};if(!c.ai.qa)c.ai.qa=[];return c.ai}
function NT(){return S.cfg.notices||(S.cfg.notices=[])}
function nmAI(){return AI().name||'স্ট্রাইকার'}
function lsg(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lss(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var st=document.createElement('style');st.textContent='.wrap{padding-bottom:130px!important}.lvfab{bottom:calc(150px + env(safe-area-inset-bottom,0px))!important}'
+'.tbn{position:fixed;left:0;right:0;bottom:0;z-index:24;display:grid;grid-template-columns:1fr 1fr 1fr 92px 1fr 1fr;align-items:end;height:calc(66px + env(safe-area-inset-bottom,0px));padding-bottom:env(safe-area-inset-bottom,0px);background:var(--sf);border-top:1px solid var(--ln);-webkit-mask:radial-gradient(circle 46px at 50% 0,transparent 97%,#000 100%);mask:radial-gradient(circle 46px at 50% 0,transparent 97%,#000 100%)}'
+'.tbn[hidden]{display:none}.tbi{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 0 8px;color:var(--mu);font-size:11px;font-weight:600;background:none;border:0;cursor:pointer;min-width:0}.tbi svg{width:24px;height:24px}.tbi span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
+'.tbi.on{color:var(--ac)}.tbi.on::before{content:"";position:absolute;top:0;left:30%;right:30%;height:3px;border-radius:0 0 3px 3px;background:var(--ac);box-shadow:0 0 10px var(--ac)}'
+'.tbb{position:absolute;top:2px;right:calc(50% - 20px);min-width:16px;height:16px;border-radius:9px;background:#ff3b3b;color:#fff;font-size:10px;display:grid;place-items:center;padding:0 4px}'
+'.tbc{position:relative;display:flex;justify-content:center;align-items:flex-end;padding-bottom:8px;color:var(--mu);font-size:10px;font-weight:600;text-decoration:none}'
+'.tbw{position:absolute;left:50%;top:-34px;transform:translateX(-50%);width:64px;height:64px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 0 0 5px var(--bg),0 8px 18px rgba(0,0,0,.45);animation:fbob 3.4s ease-in-out infinite}.tbw svg{width:38px;height:38px}'
+'@media(prefers-reduced-motion:reduce){.tbw{animation:none}}'
+'.nti{background:var(--sf);border:1px solid var(--ln);border-radius:14px;padding:10px 12px;margin:8px 0}.nti.imp{border-color:#ff5a5a;box-shadow:0 0 14px rgba(255,90,90,.25)}.nti b{display:block}.nti small{color:var(--mu)}.nti .tg{display:inline-block;background:#ff5a5a;color:#fff;border-radius:8px;padding:0 8px;font-size:11px;margin-right:6px}.nti p{margin:6px 0 0;white-space:pre-wrap}'
+'.aic{position:fixed;inset:0;z-index:62;display:flex;flex-direction:column;background:radial-gradient(ellipse at 50% -10%,rgba(182,255,46,.2),transparent 55%),linear-gradient(180deg,#050d08,#0a1a10);color:#e9f5e4;--ac:#b6ff2e}'
+'.aih{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;border-bottom:1px solid rgba(182,255,46,.25);background:rgba(5,13,8,.7);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}'
+'.ail{width:46px;height:46px;flex:none;filter:drop-shadow(0 0 8px rgba(182,255,46,.6))}.ain{flex:1;min-width:0}.ain b{display:block;font:800 18px "Hind Siliguri",sans-serif;letter-spacing:.3px}.ain small{color:#9fc79a;font-size:12px;display:flex;align-items:center;gap:6px}.ain small i{width:8px;height:8px;border-radius:50%;background:#35e06b;box-shadow:0 0 8px #35e06b}'
+'.aix{width:38px;height:38px;border-radius:50%;border:1px solid rgba(182,255,46,.4);color:#e9f5e4;background:none;font-size:18px;cursor:pointer}'
+'.aim{position:relative;flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:10px}'
+'.aim::before{content:"";position:fixed;left:0;right:0;top:50%;height:2px;background:rgba(182,255,46,.06);pointer-events:none}.aim::after{content:"";position:fixed;left:50%;top:50%;width:120px;height:120px;margin:-60px 0 0 -60px;border:2px solid rgba(182,255,46,.06);border-radius:50%;pointer-events:none}'
+'.ab{max-width:86%;padding:9px 13px;font-size:15px;line-height:1.5;position:relative;word-wrap:break-word;animation:abi .25s ease-out}@keyframes abi{from{transform:translateY(8px);opacity:0}to{transform:none;opacity:1}}'
+'.ab.b{align-self:flex-start;background:rgba(255,255,255,.06);border:1px solid rgba(182,255,46,.35);border-radius:4px 18px 18px 18px;box-shadow:0 0 16px rgba(182,255,46,.08)}'
+'.ab.u{align-self:flex-end;background:linear-gradient(135deg,#c9ff4a,#7bd11a);color:#0b1a05;font-weight:600;border-radius:18px 18px 4px 18px}'
+'.aa{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.aa button{background:rgba(182,255,46,.14);color:#d7ff7a;border:1px solid rgba(182,255,46,.5);border-radius:16px;padding:5px 12px;font-size:13px;cursor:pointer}'
+'.ty{align-self:flex-start;display:flex;gap:6px;padding:8px 14px;background:rgba(255,255,255,.06);border:1px solid rgba(182,255,46,.3);border-radius:4px 18px 18px 18px}.ty i{font-style:normal;font-size:14px;animation:tyb .9s ease-in-out infinite}.ty i:nth-child(2){animation-delay:.15s}.ty i:nth-child(3){animation-delay:.3s}@keyframes tyb{50%{transform:translateY(-6px)}}'
+'.aich{display:flex;gap:8px;overflow-x:auto;padding:6px 12px;scrollbar-width:none}.aich::-webkit-scrollbar{display:none}.aich button{flex:0 0 auto;background:rgba(255,255,255,.07);color:#e9f5e4;border:1px solid rgba(182,255,46,.4);border-radius:18px;padding:6px 13px;font-size:13px;cursor:pointer}'
+'.aif{display:flex;gap:8px;padding:8px 12px calc(8px + env(safe-area-inset-bottom,0px));background:rgba(5,13,8,.85)}.aif input{flex:1;background:rgba(255,255,255,.08);border:1px solid rgba(182,255,46,.4);color:#fff;border-radius:24px;padding:11px 16px}'
+'.aif button{width:46px;height:46px;border-radius:50%;border:0;background:linear-gradient(135deg,#c9ff4a,#7bd11a);color:#0b1a05;font-size:20px;cursor:pointer}.aid{text-align:center;color:#6f9a6c;font-size:11px;padding:0 12px 8px}'
+'@media(prefers-reduced-motion:reduce){.ab,.ty i{animation:none}}';
document.head.appendChild(st);
var st2=document.createElement('style');st2.textContent=''
/* ---- নেভ বার ফিক্স: WhatsApp বোতাম এখন বারের মাঝখানে খাঁজে বসে, লেখা ঢাকে না ---- */
+'.tbn{-webkit-mask:none!important;mask:none!important;grid-template-columns:1fr 1fr 1fr 86px 1fr 1fr!important;box-shadow:0 -6px 22px rgba(0,0,0,.3)}'
+'.tbn .tbc{align-self:stretch;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding:0 0 7px;font-size:10px;line-height:1.1;white-space:nowrap}'
+'.tbn .tbw{top:-26px;width:60px;height:60px;animation:tbfl 3.4s ease-in-out infinite;box-shadow:0 0 0 5px var(--bg),0 0 0 6px var(--ln),0 8px 18px rgba(0,0,0,.45)}.tbn .tbw svg{width:36px;height:36px}'
+'@keyframes tbfl{0%,100%{transform:translateX(-50%) translateY(0)}50%{transform:translateX(-50%) translateY(-4px)}}@media(prefers-reduced-motion:reduce){.tbn .tbw{animation:none}}'
/* ---- নোটিশ বোর্ড থিম (স্টেডিয়াম স্কোরবোর্ড স্টাইল) ---- */
+'.nbh{position:relative;display:flex;align-items:center;gap:10px;padding:12px 14px;margin-bottom:10px;border-radius:16px;border:1px solid var(--ln);overflow:hidden;background:linear-gradient(135deg,rgba(182,255,46,.18),rgba(182,255,46,.03)),repeating-linear-gradient(135deg,transparent 0 12px,rgba(182,255,46,.06) 12px 13px)}'
+'.nbh h2{margin:0!important;font-size:19px}.nbh small{display:block;color:var(--mu);font-size:12px;margin-top:2px}'
+'.nbl{flex:none;width:10px;height:10px;border-radius:50%;background:#ff3b3b;animation:nbp 1.6s infinite}@keyframes nbp{0%{box-shadow:0 0 0 0 rgba(255,59,59,.7)}70%,100%{box-shadow:0 0 0 9px rgba(255,59,59,0)}}'
+'.nbtb{display:flex;gap:8px;margin:0 0 6px;overflow-x:auto;scrollbar-width:none}.nbtb::-webkit-scrollbar{display:none}'
+'.nbtb button{flex:0 0 auto;padding:6px 14px;border-radius:16px;border:1px solid var(--ln);background:var(--sf);color:var(--mu);font-size:13px;font-weight:700;cursor:pointer}.nbtb button.on{background:var(--ac);color:#0b1a05;border-color:var(--ac)}'
+'.nbc{position:relative;margin:8px 0;padding:12px 12px 10px 18px;border-radius:14px;background:var(--sf);border:1px solid var(--ln);overflow:hidden;cursor:pointer}'
+'.nbc::before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:var(--nc,#9be22b);box-shadow:0 0 12px var(--nc,#9be22b)}'
+'.nbc.imp{border-color:rgba(255,90,90,.7);box-shadow:0 0 16px rgba(255,90,90,.2)}'
+'.nbm{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--mu);margin-bottom:5px}'
+'.nbg{display:inline-flex;align-items:center;gap:4px;padding:1px 9px;border-radius:10px;font-size:11px;font-weight:800;color:#0b1a05;background:var(--nc,#9be22b)}.nbg.u{background:#ff4d4d;color:#fff}.nbg.n{background:#fff;color:#0b1a05;animation:nbb 1.2s ease-in-out infinite}@keyframes nbb{50%{opacity:.55}}'
+'.nbc b{display:block;font-size:16px;line-height:1.35}'
+'.nbc p{margin:6px 0 0;font-size:14px;line-height:1.55;white-space:pre-wrap;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.nbc.x p{display:block;-webkit-line-clamp:unset}'
+'.nbe{text-align:center;padding:26px 14px;border:1px dashed var(--ln);border-radius:14px;color:var(--mu)}.nbe i{display:block;font-style:normal;font-size:34px;margin-bottom:6px}'
/* ---- হোম পেজের নোটিশ কার্ড (ফাঁকা জায়গা ভরাট) ---- */
+'.nbhm{margin:8px 0 14px;border-radius:18px;border:1px solid var(--ln);overflow:hidden;background:linear-gradient(160deg,rgba(182,255,46,.12),transparent 60%),var(--sf)}'
+'.nbhm .hd{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--ln)}.nbhm .hd b{flex:1;font-size:15px}.nbhm .hd em{font-style:normal;background:#ff3b3b;color:#fff;border-radius:10px;padding:0 8px;font-size:11px;font-weight:700}'
+'.nbhr{display:flex;gap:10px;align-items:center;width:100%;text-align:left;padding:10px 14px;border:0;border-bottom:1px solid var(--ln);background:none;color:inherit;cursor:pointer;font:inherit}'
+'.nbhr .ic{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:rgba(182,255,46,.12);font-size:18px}.nbhr.imp .ic{background:rgba(255,77,77,.2)}'
+'.nbhr .tx{flex:1;min-width:0}.nbhr .tx b{display:block;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nbhr .tx small{color:var(--mu);font-size:11px}'
+'.nbhf{display:block;width:100%;padding:10px;text-align:center;border:0;background:none;color:var(--ac);font:inherit;font-weight:800;cursor:pointer}';
document.head.appendChild(st2);
var st3=document.createElement('style');st3.textContent=''
+'.lvfab{display:none!important}'
+'.tbn{grid-template-columns:1fr 1fr 1fr 86px 1fr 1fr 1fr!important}'
+'.tbd{position:absolute;top:6px;right:calc(50% - 16px);width:9px;height:9px;border-radius:50%;background:#ff3b3b;animation:nbp 1.6s infinite}'
+'.nbc.tpk{cursor:default}.tpg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0 2px}'
+'.tpg div{background:rgba(182,255,46,.06);border:1px solid var(--ln);border-radius:10px;padding:6px 9px;min-width:0}.tpg small{display:block;color:var(--mu);font-size:11px}.tpg span{font-weight:700;font-size:14px;word-break:break-word}'
+'.tpw{margin-top:6px;font-size:14px}.tpsh{margin:14px 2px 2px;font-weight:800;color:var(--mu);font-size:13px}';
document.head.appendChild(st3);


var nav=document.createElement('nav');nav.className='tbn';nav.id='tbn';nav.setAttribute('aria-label','প্রধান মেনু');document.body.appendChild(nav);
var ov=document.createElement('div');ov.className='dgb';ov.id='nvov';ov.onclick=function(e){if(e.target===ov)tbClose()};document.body.appendChild(ov);
var ch=null,openK='',hist=[],busy=false;
function unread(){var s=+lsg('ntSeen')||0;return NT().filter(function(n){return n.d>s}).length}
function waLink(){var c=S.cfg,u=c.wag;if(u&&/^https:\/\//.test(u))return u;var w=(c.wa||'').replace(/\D/g,'');if(w&&w.indexOf('880')!==0)w='88'+w;return w?'https://wa.me/'+w:'#'}
function item(k,l,ic,on,badge){return '<button class="tbi'+(on?' on':'')+'" onclick="tbGo(\''+k+'\')" aria-label="'+esc(l)+'">'+ic+'<span>'+esc(l)+'</span>'+(badge?'<i class="tbb">'+badge+'</i>':'')+'</button>'}
function liveItem(){var n=((S.cfg.lives||[]).filter(function(l){return l.on&&l.url})).length;return '<button class="tbi" onclick="tbGo(\'live\')" aria-label="লাইভ">'+ICO.tv+'<span>লাইভ</span>'+(n?'<i class="tbd"></i>':'')+'</button>'}
function tbUpdate(){var show=(pg==='home'||pg==='login');nav.hidden=!show;if(!show)return;var u=unread();
 nav.innerHTML=item('home','হোম',ICO.home,!openK&&!ch)+item('tour','টুর্নামেন্ট',ICO.cup,openK==='tour')+item('note','নোটিশ',ICO.bell,openK==='note',u>0?(u>9?'9+':u):'')
 +'<a class="tbc" href="'+esc(waLink())+'" target="_blank" rel="noopener" aria-label="WhatsApp গ্রুপ"><span class="tbw">'+WA+'</span>WhatsApp</a>'
 +item('mem','সদস্য',ICO.users,openK==='mem')+(AI().on!==false?item('ai',nmAI(),ICO.bot,!!ch):'<span></span>')+liveItem()}
window.tbClose=function(){openK='';ov.classList.remove('o');ov.innerHTML='';tbUpdate()};
window.tbGo=function(k){
 if(k==='home'){tbClose();aiClose();if(pg!=='home'&&typeof nav_==='function')nav_('home');scrollTo({top:0,behavior:'smooth'});return}
 if(k==='tour'){aiClose();showTour();return}
 if(k==='live'){tbClose();aiClose();var f=document.querySelector('.lvfab');if(f)f.click();else if(typeof lvOpen==='function')lvOpen();return}
 if(k==='note'){aiClose();showNote();return}
 if(k==='mem'){aiClose();showMem();return}
 if(k==='ai'){tbClose();aiOpen()}};
var CAT={gen:['📢','সাধারণ','#9be22b'],match:['⚽','ম্যাচ','#38bdf8'],pay:['💰','পেমেন্ট','#fbbf24'],prize:['🏆','প্রাইজ','#c084fc']};
function ct(c){return CAT[c]||CAT.gen}
function bn(n){return String(n).replace(/\d/g,function(d){return '০১২৩৪৫৬৭৮৯'.charAt(d)})}
function ago(ts){var s=Math.max(0,(Date.now()-ts)/1000);if(s<60)return 'এইমাত্র';if(s<3600)return bn(Math.floor(s/60))+' মিনিট আগে';if(s<86400)return bn(Math.floor(s/3600))+' ঘণ্টা আগে';if(s<604800)return bn(Math.floor(s/86400))+' দিন আগে';return new Date(ts).toLocaleDateString('bn-BD',{day:'numeric',month:'long',year:'numeric'})}
function nsort(){return NT().slice().sort(function(x,y){return (y.imp?1:0)-(x.imp?1:0)||y.d-x.d})}
function catSel(v,attr){return '<select '+attr+'>'+Object.keys(CAT).map(function(k){return '<option value="'+k+'"'+((v||'gen')===k?' selected':'')+'>'+CAT[k][0]+' '+CAT[k][1]+'</option>'}).join('')+'</select>'}
var nbF='all',nbPrev=0;
function showNote(keep){
 if(!keep){nbPrev=+lsg('ntSeen')||0;nbF='all'}
 lss('ntSeen',String(Date.now()));openK='note';
 var all=nsort(),imp=all.filter(function(n){return n.imp}),a=nbF==='imp'?imp:all;
 ov.innerHTML='<div class="drs"><div class="nbh"><span class="nbl"></span><div style="flex:1"><h2>📌 নোটিশ বোর্ড</h2><small>ETZ অফিসিয়াল ঘোষণা · মোট '+bn(all.length)+'টি</small></div><button class="btn g" onclick="tbClose()">✕</button></div>'
 +'<div class="nbtb"><button class="'+(nbF==='all'?'on':'')+'" onclick="nbFilt(\'all\')">সব ('+bn(all.length)+')</button><button class="'+(nbF==='imp'?'on':'')+'" onclick="nbFilt(\'imp\')">🚨 জরুরি ('+bn(imp.length)+')</button></div>'
 +(a.length?a.map(function(n){var c=ct(n.c);return '<div class="nbc'+(n.imp?' imp':'')+'" style="--nc:'+(n.imp?'#ff4d4d':c[2])+'" onclick="this.classList.toggle(\'x\')"><div class="nbm">'+(n.imp?'<span class="nbg u">🚨 জরুরি</span>':'<span class="nbg">'+c[0]+' '+c[1]+'</span>')+(n.d>nbPrev?'<span class="nbg n">নতুন</span>':'')+'<span>'+esc(ago(n.d))+'</span></div><b>'+esc(n.t)+'</b>'+(n.b?'<p>'+esc(n.b)+'</p>':'')+'</div>'}).join(''):'<div class="nbe"><i>📭</i>'+(nbF==='imp'?'কোনো জরুরি নোটিশ নেই।':'এখনো কোনো নোটিশ নেই।')+'<br><small>নতুন ঘোষণা এলে এখানে দেখা যাবে।</small></div>')+'</div>';
 ov.classList.add('o');tbUpdate()}
window.nbFilt=function(k){nbF=k;showNote(true)};
function nbHome(){var o=document.getElementById('nbHome');if(o)o.remove()}
/* ---------- টুর্নামেন্ট কর্নার (চলমান / আসন্ন / আগের ও ইতিহাস) ---------- */
ICO.tv=SV+'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 3l4 3 4-3"/></svg>';
function TR(){return S.cfg.tours||(S.cfg.tours=[])}
var TS={up:['📅','আসন্ন','#38bdf8'],run:['🔴','চলমান','#ff4d4d'],done:['🏆','সমাপ্ত','#fbbf24']};
function stSel(v,attr){return '<select '+attr+'>'+Object.keys(TS).map(function(k){return '<option value="'+k+'"'+(v===k?' selected':'')+'>'+TS[k][0]+' '+TS[k][1]+'</option>'}).join('')+'</select>'}
function fmtDate(d){if(!d)return '';var x=new Date(d+'T00:00:00');return isNaN(x)?d:x.toLocaleDateString('bn-BD',{day:'numeric',month:'long',year:'numeric'})}
function dleft(d){if(!d)return '';var x=new Date(d+'T00:00:00'),n=new Date();n.setHours(0,0,0,0);if(isNaN(x))return '';var k=Math.round((x-n)/864e5);return k>0?'আর '+bn(k)+' দিন বাকি':k===0?'আজই শুরু!':''}
function cell(l,v){return v?'<div><small>'+l+'</small><span>'+esc(v)+'</span></div>':''}
function medals(x){return (x.ch?'<div class="tpw">🥇 <b>'+esc(x.ch)+'</b></div>':'')+(x.ru?'<div class="tpw">🥈 <b>'+esc(x.ru)+'</b></div>':'')+(x.th?'<div class="tpw">🥉 <b>'+esc(x.th)+'</b></div>':'')}
function trCard(x,tag){var s=TS[x.st]||TS.up,dl=x.st==='up'?dleft(x.d):'';
 return '<div class="nbc tpk" style="--nc:'+s[2]+'"><div class="nbm"><span class="nbg">'+s[0]+' '+s[1]+'</span>'+(tag?'<span class="nbg n">'+tag+'</span>':'')+(dl?'<span>'+esc(dl)+'</span>':'')+'</div><b>'+esc(x.t)+'</b><div class="tpg">'+cell('📅 তারিখ',fmtDate(x.d))+cell('💰 এন্ট্রি ফি',x.fee)+cell('👥 প্লেয়ার',x.pl)+cell('🎁 প্রাইজ',x.pz)+'</div>'+medals(x)+(x.n?'<p>'+esc(x.n)+'</p>':'')+'</div>'}
function curCard(){var c=S.cfg,R=rd(),n=drawnN()||+c.cap||S.members.length,gd=S.m.filter(function(x){return x.sa!=null}).length,f=R.length?R[R.length-1].ms[0]:null,fin=!!(f&&f.w!=null),stage='';
 if(fin)stage='🏁 সমাপ্ত';else{R.forEach(function(r){if(r.ms.some(function(m){return m.res&&m.res.sa!=null}))stage=r.name});if(!stage)stage=S.m.length?'গ্রুপ পর্ব ('+bn(gd)+'/'+bn(S.m.length)+' ম্যাচ)':'ড্র বাকি'}
 var open=!!(c.reg&&c.reg.open);
 return '<div class="nbc tpk" style="--nc:#ff4d4d"><div class="nbm"><span class="nbg u">🔴 চলমান</span></div><b>'+esc(c.title||'চলমান টুর্নামেন্ট')+'</b><div class="tpg">'+cell('💰 এন্ট্রি ফি',c.fee)+cell('👥 প্লেয়ার',n?bn(n)+' জন':'')+cell('🧩 গ্রুপ',L.length?bn(L.length)+'টি':'')+cell('📍 এখন',stage)+cell('📝 রেজিস্ট্রেশন',open?'চালু':'বন্ধ')+'</div>'
 +(fin?medals({ch:tnm(f.t[f.w]),ru:tnm(f.t[1-f.w])}):'')
 +'<div class="row" style="margin-top:10px"><button class="btn" onclick="tpScroll()">📊 টেবিল ও ম্যাচ</button>'+(open?'<button class="btn g" onclick="tbClose();if(window.openReg)openReg()">📝 রেজিস্ট্রেশন</button>':'')+'</div></div>'}
var tpT='run';
function showTour(keep){
 if(!keep)tpT='run';openK='tour';
 var T=TR(),run=T.filter(function(x){return x.st==='run'}),up=T.filter(function(x){return x.st==='up'}).sort(function(a,b){return (a.d||'9')<(b.d||'9')?-1:1}),dn=T.filter(function(x){return x.st==='done'}).sort(function(a,b){return (b.d||'')<(a.d||'')?-1:1}),h='';
 if(tpT==='run')h=curCard()+run.map(function(x){return trCard(x)}).join('');
 else if(tpT==='up')h=up.length?up.map(function(x){return trCard(x)}).join(''):'<div class="nbe"><i>📅</i>আসন্ন কোনো টুর্নামেন্ট এখনো ঘোষণা হয়নি।<br><small>নতুন টুর্নামেন্ট ঘোষণা হলে এখানে দেখা যাবে।</small></div>';
 else h=dn.length?'<div class="tpsh">⏮ আগের টুর্নামেন্ট</div>'+trCard(dn[0],'সর্বশেষ')+(dn.length>1?'<div class="tpsh">📜 ইতিহাস ('+bn(dn.length-1)+')</div>'+dn.slice(1).map(function(x){return trCard(x)}).join(''):''):'<div class="nbe"><i>📜</i>এখনো কোনো আগের টুর্নামেন্ট নেই।<br><small>টুর্নামেন্ট শেষ হলে চ্যাম্পিয়নসহ এখানে জমা থাকবে।</small></div>';
 function tb(k,l,n){return '<button class="'+(tpT===k?'on':'')+'" onclick="tpTab(\''+k+'\')">'+l+' ('+bn(n)+')</button>'}
 ov.innerHTML='<div class="drs"><div class="nbh"><span class="nbl"></span><div style="flex:1"><h2>🏆 টুর্নামেন্ট কর্নার</h2><small>চলমান · আসন্ন · আগের ও ইতিহাস</small></div><button class="btn g" onclick="tbClose()">✕</button></div>'
 +'<div class="nbtb">'+tb('run','🔴 চলমান',1+run.length)+tb('up','📅 আসন্ন',up.length)+tb('hist','🏆 আগের ও ইতিহাস',dn.length)+'</div>'+h+'</div>';
 ov.classList.add('o');tbUpdate()}
window.tpTab=function(k){tpT=k;showTour(true)};
window.tpScroll=function(){aiClose();tbClose();var hs=[].slice.call(document.querySelectorAll('#root h2')).filter(function(h){return /পয়েন্ট টেবিল|চলমান/.test(h.textContent)})[0];if(hs)hs.scrollIntoView({behavior:'smooth',block:'start'})};
/* ---- এডমিন: টুর্নামেন্ট তালিকা ---- */
window.trAdd=function(){var t=($('#trt').value||'').trim();if(!t)return say('টুর্নামেন্টের নাম লিখুন');function v(i){return ($(i).value||'').trim()}TR().unshift({id:'t'+Date.now().toString(36),t:t,st:$('#trs').value||'up',d:$('#trd').value||'',fee:v('#trf'),pl:v('#trp'),pz:v('#trz'),ch:v('#trc'),ru:v('#trr'),th:v('#trh'),n:v('#trn')});mk()};
window.trSet=function(i,k,v){TR()[i][k]=v;mk()};
window.trDel=function(i){ask('এই টুর্নামেন্ট মুছবেন?',function(){TR().splice(i,1);mk()})};
function trSec(){var a=TR();
 return '<h2 id="trsec">🏆 টুর্নামেন্ট তালিকা</h2><div class="card"><label>নাম</label><input id="trt"><label>অবস্থা</label>'+stSel('up','id="trs"')+'<label>তারিখ</label><input id="trd" type="date"><label>এন্ট্রি ফি</label><input id="trf"><label>প্লেয়ার সংখ্যা</label><input id="trp"><label>প্রাইজ</label><input id="trz"><label>চ্যাম্পিয়ন</label><input id="trc"><label>রানার-আপ</label><input id="trr"><label>৩য় স্থান</label><input id="trh"><label>নোট</label><textarea id="trn" rows="2"></textarea><div class="row"><button class="btn" onclick="trAdd()">+ টুর্নামেন্ট যোগ করুন</button></div><p class="hint">সাইটের বর্তমান টুর্নামেন্ট নিজে থেকেই "চলমান" ট্যাবে দেখায়। শেষ হলে এখানে "সমাপ্ত" দিয়ে চ্যাম্পিয়নসহ যোগ করলে ইতিহাসে জমা থাকবে। যোগ করে নিচের প্রকাশ করুন চাপুন।</p></div>'
 +a.map(function(x,i){function f(k,l){return '<label>'+l+'</label><input value="'+esc(x[k]||'')+'" onchange="trSet('+i+',\''+k+'\',this.value)">'}
  return '<div class="card"><b>'+esc(x.t)+'</b>'+f('t','নাম')+'<label>অবস্থা</label>'+stSel(x.st,'onchange="trSet('+i+',\'st\',this.value)"')+'<label>তারিখ</label><input type="date" value="'+esc(x.d||'')+'" onchange="trSet('+i+',\'d\',this.value)">'+f('fee','এন্ট্রি ফি')+f('pl','প্লেয়ার সংখ্যা')+f('pz','প্রাইজ')+f('ch','চ্যাম্পিয়ন')+f('ru','রানার-আপ')+f('th','৩য় স্থান')+'<label>নোট</label><textarea rows="2" onchange="trSet('+i+',\'n\',this.value)">'+esc(x.n||'')+'</textarea><div class="row"><button class="btn g" onclick="trDel('+i+')">🗑️ মুছুন</button></div></div>'}).join('')}
/* ---- হোম পেজ: ব্যানার একদম উপরে + ফাঁকা জায়গা কমানো ---- */
var pgBusy=false,hbC=0,pgTm=0;
function hdrBottom(){if(hbC)return hbC;var b=0;try{[].slice.call(document.querySelectorAll('body *')).forEach(function(e){if(nav.contains(e)||ov.contains(e))return;var r=e.getBoundingClientRect();if(r.top>2||r.top<-2||r.height<30||r.height>170||r.width<innerWidth*.8)return;var p=getComputedStyle(e).position;if(p==='fixed'||p==='sticky')b=Math.max(b,r.bottom)})}catch(e){}if(!b){var h=document.querySelector('header');if(h)b=h.getBoundingClientRect().bottom+(window.scrollY||0)}hbC=b;return b}
window.addEventListener('resize',function(){hbC=0;pgSoon()});
function pgFix(){
 if(pgBusy)return;var root=document.getElementById('root');if(!root)return;pgBusy=true;
 try{
  root.style.paddingTop='';root.style.marginTop='';
  [].slice.call(root.children).forEach(function(k){if(k.hasAttribute('data-gap')){k.style.display='';k.removeAttribute('data-gap')}});
  if(typeof pg!=='undefined'&&pg==='home'){
   var im=[].slice.call(root.querySelectorAll('img')).filter(function(i){return i.offsetWidth>=250&&i.offsetHeight>=100})[0],bnr=null;
   if(im){bnr=im;while(bnr.parentElement&&bnr.parentElement!==root)bnr=bnr.parentElement;if(bnr.parentElement!==root)bnr=null}
   if(bnr&&root.firstElementChild!==bnr)root.insertBefore(bnr,root.firstChild)}
  var first=null,kids=[].slice.call(root.children);
  for(var i=0;i<kids.length;i++){var k=kids[i];if(/^(SCRIPT|STYLE)$/.test(k.tagName))continue;var has=(k.textContent||'').trim().length>0||k.querySelector('img,svg,canvas,video,iframe,input,button,select,textarea');if(has){first=k;break}if(k.offsetHeight>0){k.setAttribute('data-gap','1');k.style.display='none'}}
  if(first){var hb=hdrBottom();if(hb){var sy=window.scrollY||0,gap=first.getBoundingClientRect().top+sy-hb;
   if(gap>24){root.style.paddingTop='0px';gap=first.getBoundingClientRect().top+sy-hb;if(gap>24)root.style.marginTop=(-(gap-10))+'px'}}}
 }catch(e){}finally{pgBusy=false}}
function pgSoon(){clearTimeout(pgTm);pgTm=setTimeout(pgFix,200)}
function pgObs(){var r=document.getElementById('root');if(r&&!r._nbo){r._nbo=1;try{new MutationObserver(pgSoon).observe(r,{childList:true,subtree:true})}catch(e){}}}
window.addEventListener('load',function(){pgObs();pgFix();setTimeout(pgFix,400);setTimeout(pgFix,1200)});
pgObs();


function showMem(){var c=S.cfg;openK='mem';
 ov.innerHTML='<div class="drs"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h2 style="margin:0">👥 সদস্য</h2><button class="btn g" onclick="tbClose()">✕</button></div><b>🛡️ এডমিন</b><div class="ml" style="margin:8px 0 14px">'
 +(c.admins||[]).map(function(a){return '<div class="mi">'+av(a.n,a.ph,'lg')+'<div><b>'+esc(a.n)+'</b><br><small>'+esc(a.r||'')+'</small></div></div>'}).join('')+'</div><b>🎮 প্লেয়ার ('+S.members.length+')</b><div class="ml" style="margin-top:8px">'
 +(S.members.map(function(m){return '<div class="mi">'+av(m.n,m.ph,'lg')+'<div><b>'+esc(m.n)+'</b></div></div>'}).join('')||'<p class="q">রেজিস্ট্রেশন শীঘ্রই শুরু।</p>')+'</div></div>';
 ov.classList.add('o');tbUpdate()}
/* ---------- AI সহকারী ---------- */
function norm(s){return String(s||'').toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim()}
function tnm(t){return t.id?nm(t.id):t.l}
function rd(){try{return rounds()}catch(e){return []}}
function drawnN(){var d=0;L.forEach(function(g){d+=(S.groups[g]||[]).length});return d}
function ymd(d){function p(n){return (n<10?'0':'')+n}return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())}
var A_=function(l,k){return [l,k]};
var INT=[
 {id:'hi',w:['হ্যালো','হাই','সালাম','আসসালামু','নমস্কার','hello','hey','হ্যাল'],f:function(){return{t:AI().greet||'আসসালামু আলাইকুম! আমি '+nmAI()+', ETZ-এর AI সহকারী ⚽ টুর্নামেন্ট, গ্রুপ, প্লেয়ার, ম্যাচ, ফলাফল, নকআউট, নোটিশ, ফি, নিয়ম—এই সাইটের সবকিছু নিয়ে জিজ্ঞেস করুন। প্লেয়ারের নাম লিখলে তার গ্রুপ ও ম্যাচও বলে দেব।'}}},
 {id:'who',w:['তুমি কে','আপনি কে','তোমার নাম','আপনার নাম','who are you','তুমি কি ai','তুমি কি এআই','তুমি কী করো','কি করতে পারো'],f:function(){return{t:'আমি '+nmAI()+', ETZ-এর AI সহকারী। আমি এই সাইটের তথ্য (টুর্নামেন্ট, ম্যাচ, টেবিল, ফি, নিয়ম) আর এডমিনদের লিখে দেওয়া উত্তর থেকে জবাব দিই। সাধারণ জ্ঞানের প্রশ্নের উত্তর আমি দিতে পারি না।'}}},
 {id:'about',w:['আমাদের সম্পর্কে','গ্রুপ সম্পর্কে','আমাদের গ্রুপ','কমিউনিটি','কারা তোমরা','কারা আপনারা','etz','e tournament','about','গ্রুপটা কি','গ্রুপ কি'],f:function(){var a=AI().about||S.cfg.about;return{t:a||'আমরা eFootball প্রেমীদের জন্য আয়োজিত একটি অনলাইন টুর্নামেন্ট কমিউনিটি। নিয়মিত টুর্নামেন্ট, লাইভ ম্যাচ ও আপডেট এখানেই পাবেন।',a:[A_('💬 WhatsApp গ্রুপে যোগ দিন','wag')]}}},
 {id:'purpose',w:['উদ্দেশ্য','লক্ষ্য','কেন করো','কেন করেন','ভিশন','মিশন','purpose','mission','কিসের জন্য'],f:function(){return{t:AI().purpose||'আমাদের উদ্দেশ্য: সবার জন্য ন্যায্য, প্রতিযোগিতামূলক ও মজার eFootball টুর্নামেন্ট আয়োজন করা, যেখানে নতুন-পুরোনো সব প্লেয়ার সমান সুযোগে খেলতে পারে।'}}},
 {id:'tour',w:['টুর্নামেন্ট কী','টুর্নামেন্ট কি','চলমান টুর্নামেন্ট','কতজন','কত জন','কয়টা গ্রুপ','কয় গ্রুপ','tournament','টুর্নামেন্টের তথ্য','কী টুর্নামেন্ট','কি টুর্নামেন্ট'],f:function(){var c=S.cfg,R=rd(),n=drawnN()||+c.cap||S.members.length;
  return{t:'🏆 '+c.title+'\n• এন্ট্রি ফি: '+c.fee+'\n• প্লেয়ার: '+n+' জন\n• গ্রুপ: '+L.length+'টি\n• নকআউট শুরু: '+(R[0]?R[0].name:'—')+(c.third?'\n• ৩য় স্থান নির্ধারণী ম্যাচ আছে':'')+'\n• রেজিস্ট্রেশন: '+((c.reg&&c.reg.open)?'চালু':'বন্ধ'),a:[A_('📝 রেজিস্ট্রেশন করুন','reg'),A_('📊 টেবিল দেখুন','tour')]}}},
 {id:'reg',w:['রেজিস্ট্রেশন','রেজিস্টার','কীভাবে খেলব','কিভাবে খেলব','জয়েন','নাম লেখা','নাম দিব','অংশ নিব','অংশগ্রহণ','register','join'],f:function(){var r=S.cfg.reg||{};
  return{t:'📝 রেজিস্ট্রেশনের নিয়ম:\n১) এন্ট্রি ফি '+S.cfg.fee+' পাঠান'+(r.bk?' (bKash: '+r.bk+')':'')+(r.ng?' (Nagad: '+r.ng+')':'')+'।\n২) "রেজিস্ট্রেশন করুন" ফর্মে নাম, গেম আইডি, WhatsApp নম্বর ও TrxID দিন।\n৩) পেমেন্টের স্ক্রিনশট এডমিনকে WhatsApp-এ পাঠান।\n৪) এডমিন যাচাই করে অনুমোদন দিলে আপনার WhatsApp-এ কনফার্মেশন যাবে।',a:[A_('📝 রেজিস্ট্রেশন করুন','reg')]}}},
 {id:'fee',w:['ফি','কত টাকা','টাকা','বিকাশ','নগদ','bkash','nagad','পেমেন্ট','payment','fee','কত লাগবে'],f:function(){var r=S.cfg.reg||{};return{t:'💰 এন্ট্রি ফি: '+S.cfg.fee+(r.bk?'\n• bKash: '+r.bk:'')+(r.ng?'\n• Nagad: '+r.ng:'')+'\nপাঠিয়ে রেজিস্ট্রেশন ফর্মে TrxID ও স্ক্রিনশট দিন।',a:[A_('📝 রেজিস্ট্রেশন করুন','reg')]}}},
 {id:'rules',w:['নিয়ম','রুল','rule','নিয়মাবলি','কীভাবে খেলা হয়','কিভাবে খেলা হয়','কোয়ালিফাই','কারা উঠবে'],f:function(){var R=rd(),f=R[0]?R[0].name:'',q=(f==='রাউন্ড ১৬')?16/L.length:2,ex=AI().rules;
  return{t:'📜 নিয়ম:\n• প্লেয়ারদের গ্রুপে ভাগ করা হয়, গ্রুপে সবাই সবার সাথে খেলে।\n• জয় = ৩ পয়েন্ট, ড্র = ১, হার = ০।\n• পয়েন্ট সমান হলে গোল পার্থক্য, তারপর গোল সংখ্যা দেখা হয়।\n• প্রতি গ্রুপ থেকে সেরা '+q+' জন নকআউটে যায় ('+(f||'নকআউট')+' থেকে)।\n• একই পজিশন বনাম একই পজিশন: বিজয়ী বনাম বিজয়ী, ২য় বনাম ২য়।'+(S.cfg.third?'\n• সেমিফাইনালে হারা দুজন ৩য় স্থানের ম্যাচ খেলে।':'')+(ex?'\n'+ex:'')}}},
 {id:'match',w:['ম্যাচ','আজকের','কবে খেলা','কখন','সময়','সূচি','schedule','today','next match','পরের ম্যাচ'],f:function(){var t=ymd(new Date()),all=S.m.filter(function(x){return x.sa==null}).map(function(x){return{d:x.d||'',t:x.t||'',s:'গ্রুপ '+x.g+': '+nm(x.a)+' vs '+nm(x.b)}});
  rd().forEach(function(r){r.ms.forEach(function(m){if(m.res&&m.res.sa==null&&(m.t[0].id||m.t[1].id))all.push({d:m.res.d||'',t:m.res.t||'',s:r.name+': '+tnm(m.t[0])+' vs '+tnm(m.t[1])})})});
  var td=all.filter(function(x){return x.d===t}),up=all.filter(function(x){return x.d&&x.d>t}).sort(function(a,b){return a.d<b.d?-1:1}).slice(0,5),L1=function(x){return '• '+x.s+(x.d||x.t?' — '+fmtD(x.d,x.t):'')};
  if(td.length)return{t:'📅 আজকের ম্যাচ:\n'+td.map(L1).join('\n')};if(up.length)return{t:'📅 আজ কোনো ম্যাচ নেই। পরের ম্যাচগুলো:\n'+up.map(L1).join('\n')};
  return{t:all.length?'এখনো ম্যাচের সময় ঘোষণা হয়নি ('+all.length+'টি ম্যাচ বাকি)। এডমিন সময় জানালে নোটিশে পাবেন।':'এখন কোনো ম্যাচ নির্ধারিত নেই।',a:[A_('🔔 নোটিশ দেখুন','note')]}}},
 {id:'table',w:['টেবিল','পয়েন্ট','কে এগিয়ে','এগিয়ে','লিডার','leader','standing','র‍্যাঙ্ক','কে শীর্ষে'],f:function(){var ls=L.map(function(g){var s=(S.groups[g]&&S.groups[g].length)?stand(g)[0]:null;return '• গ্রুপ '+g+': '+(s&&s.p>0?nm(s.id)+' ('+s.pts+' পয়েন্ট)':'এখনো শুরু হয়নি')});return{t:'📊 গ্রুপের শীর্ষে:\n'+ls.join('\n'),a:[A_('📊 পুরো টেবিল','tour')]}}},
 {id:'champ',w:['চ্যাম্পিয়ন','কে জিতেছে','কে জিতবে','ফাইনাল কে','বিজয়ী','winner','champion','কে জিতল'],f:function(){var R=rd(),f=R.length?R[R.length-1].ms[0]:null;if(f&&f.w!=null)return{t:'🏆 চ্যাম্পিয়ন: '+tnm(f.t[f.w])+'\n🥈 রানার-আপ: '+tnm(f.t[1-f.w])};
  if(f&&f.t[0].id&&f.t[1].id)return{t:'ফাইনাল: '+tnm(f.t[0])+' vs '+tnm(f.t[1])+'। ফল এখনো আসেনি।'};return{t:'ফাইনাল এখনো নির্ধারিত হয়নি। গ্রুপ ও নকআউট শেষ হলে চ্যাম্পিয়ন জানা যাবে।'}}},
 {id:'prize',w:['প্রাইজ','পুরস্কার','prize','রিওয়ার্ড','কত পাব','কী পাব'],f:function(){var x=((S.cfg.sx||{}).items||[]).filter(function(i){return i.k==='x1'&&i.on&&i.val})[0];return{t:AI().prize||(x?'🏆 '+x.label+': '+x.val:'প্রাইজের বিস্তারিত এডমিন শীঘ্রই নোটিশে জানাবে।'),a:[A_('🔔 নোটিশ দেখুন','note')]}}},
 {id:'contact',w:['যোগাযোগ','এডমিন','নম্বর','ফোন','whatsapp','হোয়াটসঅ্যাপ','contact','admin','মেইল','ইমেইল'],f:function(){var c=S.cfg,l=(c.admins||[]).map(function(a){return '• '+a.n+' ('+(a.r||'')+')'+(a.p?' — '+a.p:'')});return{t:'📞 যোগাযোগ:\n'+l.join('\n')+(c.wa?'\n• WhatsApp: '+c.wa:'')+(c.mail?'\n• ইমেইল: '+c.mail:''),a:[A_('💬 WhatsApp গ্রুপ','wag')]}}},
 {id:'live',w:['লাইভ','live','সরাসরি','স্ট্রিম','দেখব কোথায়'],f:function(){var ons=(S.cfg.lives||[]).filter(function(l){return l.on&&l.url});return ons.length?{t:'🔴 এখন '+ons.length+'টি লাইভ চলছে!',a:[A_('▶ লাইভ দেখুন','live')]}:{t:'এখন কোনো লাইভ নেই।'+(S.cfg.lnext?' পরবর্তী লাইভ: '+S.cfg.lnext:'')}}},
 {id:'notice',w:['নোটিশ','ঘোষণা','notice','আপডেট','নতুন কী'],f:function(){var n=NT().slice().sort(function(a,b){return b.d-a.d})[0];return n?{t:'🔔 সর্বশেষ নোটিশ: '+n.t+'\n'+n.b,a:[A_('সব নোটিশ','note')]}:{t:'এখনো কোনো নোটিশ নেই।'}}},
 {id:'thanks',w:['ধন্যবাদ','থ্যাঙ্কস','thanks','thank','শুক্রিয়া'],f:function(){return{t:'আপনাকেও ধন্যবাদ! 😊 আর কিছু জানার থাকলে জিজ্ঞেস করুন।'}}},
 {id:'bye',w:['বাই','bye','আল্লাহ হাফেজ','খোদা হাফেজ'],f:function(){return{t:'ঠিক আছে, ভালো থাকবেন! শুভকামনা ⚽'}}}];
/* ---------- AI: পুরো সাইটের জ্ঞান ---------- */
function addW(id,ws){INT.forEach(function(i){if(i.id===id)i.w=i.w.concat(ws)})}
addW('fee',['koto taka','fi koto','entry fee','taka koto','fee koto']);
addW('reg',['registration','kivabe khelbo','kibhabe khelbo','name likhbo','kivabe join']);
addW('match',['match kokhon','kokhon khela','ajker match','khela kokhon','match kobe']);
addW('table',['point table','ke egiye','kon group']);
addW('rules',['niyom','rules','kivabe khela hoy']);
addW('prize',['prize koto','puroshkar']);
addW('contact',['jogajog','admin number','number den']);
addW('notice',['ghoshona','notice board']);
function pName(i){try{return nm(i)}catch(e){return String(i)}}
function scr(x){return x.sa+' - '+(x.sb!=null?x.sb:'?')}
INT.push(
 {id:'ko',w:['নকআউট','সেমিফাইনাল','কোয়ার্টার','ব্র্যাকেট','ব্রাকেট','bracket','knockout','রাউন্ড'],f:function(){var R=rd();if(!R.length)return{t:'নকআউট রাউন্ড এখনো শুরু হয়নি। গ্রুপ পর্ব শেষ হলে ব্র্যাকেট তৈরি হবে।'};return{t:'🏟️ নকআউট:\n'+R.map(function(r){return '▶ '+r.name+'\n'+r.ms.map(function(m){var s=m.res;return '  '+tnm(m.t[0])+(s&&s.sa!=null?' '+scr(s)+' ':' vs ')+tnm(m.t[1])}).join('\n')}).join('\n'),a:[A_('📊 সাইটে দেখুন','tour')]}}},
 {id:'res',w:['ফলাফল','রেজাল্ট','result','স্কোর','score','শেষ ম্যাচ','সাম্প্রতিক'],f:function(){var d=S.m.filter(function(x){return x.sa!=null}).slice(-6).reverse().map(function(x){return '• গ্রুপ '+x.g+': '+nm(x.a)+' '+scr(x)+' '+nm(x.b)}),k=[];rd().forEach(function(r){r.ms.forEach(function(m){if(m.res&&m.res.sa!=null)k.push('• '+r.name+': '+tnm(m.t[0])+' '+scr(m.res)+' '+tnm(m.t[1]))})});var all=k.reverse().concat(d);return{t:all.length?'✅ সাম্প্রতিক ফলাফল:\n'+all.slice(0,8).join('\n'):'এখনো কোনো ম্যাচের ফলাফল আসেনি।'}}},
 {id:'pl',w:['প্লেয়ার তালিকা','প্লেয়ার লিস্ট','কারা কারা খেলছে','কে কে খেলছে','সব প্লেয়ার','সদস্য তালিকা','কতজন প্লেয়ার','কতজন সদস্য','players','player list'],f:function(){var n=S.members.length,gs=L.map(function(g){var m=S.groups[g]||[];return m.length?'গ্রুপ '+g+': '+m.map(pName).join(', '):''}).filter(Boolean);return{t:'🎮 মোট প্লেয়ার: '+n+' জন'+(gs.length?'\n\n'+gs.join('\n'):'\n'+S.members.slice(0,30).map(function(m){return '• '+m.n}).join('\n')),a:[A_('👥 সদস্য তালিকা','mem')]}}},
 {id:'help',w:['সাহায্য','help','কী কী জানো','কি কি জানো','কিভাবে ব্যবহার','কীভাবে ব্যবহার','ফিচার','মেনু'],f:function(){return{t:'আমি এই সাইটের সবকিছু বলতে পারি:\n• টুর্নামেন্ট, ফি, রেজিস্ট্রেশন, নিয়ম, প্রাইজ\n• গ্রুপ (যেমন "গ্রুপ A") ও পয়েন্ট টেবিল\n• প্লেয়ারের নাম লিখলে তার গ্রুপ, পয়েন্ট ও ম্যাচ\n• আজকের/পরের ম্যাচ, ফলাফল, নকআউট ব্র্যাকেট, চ্যাম্পিয়ন\n• নোটিশ, লাইভ, এডমিনের যোগাযোগ\nবাংলা বা Banglish—যেভাবে খুশি লিখুন।',a:[A_('🔔 নোটিশ','note'),A_('📝 রেজিস্ট্রেশন','reg')]}}}
);
INT.push({id:'tl',w:['আসন্ন','আগের টুর্নামেন্ট','আগের চ্যাম্পিয়ন','ইতিহাস','হিস্ট্রি','upcoming','history','previous','পরের টুর্নামেন্ট','নতুন টুর্নামেন্ট'],f:function(){var T=TR(),up=T.filter(function(x){return x.st==='up'}),dn=T.filter(function(x){return x.st==='done'}),tx=up.length?'📅 আসন্ন:\n'+up.map(function(x){return '• '+x.t+(x.d?' — '+fmtDate(x.d):'')+(x.fee?' (ফি: '+x.fee+')':'')}).join('\n'):'📅 আসন্ন কোনো টুর্নামেন্ট এখনো ঘোষণা হয়নি।';tx+='\n\n🔴 চলমান: '+(S.cfg.title||'—');if(dn.length)tx+='\n\n🏆 আগের টুর্নামেন্ট:\n'+dn.slice(0,5).map(function(x){return '• '+x.t+(x.ch?' — চ্যাম্পিয়ন: '+x.ch:'')}).join('\n');return{t:tx,a:[A_('🏆 টুর্নামেন্ট কর্নার','tp')]}}});
function aiPlayer(txt){
 try{
  var gm=txt.match(/(?:গ্রুপ|group)\s*([a-z])(?![a-z])/);
  if(gm){var g=gm[1].toUpperCase();if(L.indexOf(g)>=0){var ms=S.groups[g]||[];if(!ms.length)return{t:'গ্রুপ '+g+'-এ এখনো কোনো প্লেয়ার নেই (ড্র হয়নি)।'};return{t:'👥 গ্রুপ '+g+':\n'+stand(g).map(function(s,i){return (i+1)+'. '+pName(s.id)+' — '+s.p+' ম্যাচ, '+s.pts+' পয়েন্ট'}).join('\n'),a:[A_('📊 পুরো টেবিল','tour')]}}}
  var words=txt.split(' '),found=null,best=0;
  L.forEach(function(g){(S.groups[g]||[]).forEach(function(id){var n=norm(pName(id));if(!n)return;var sc=0;if(txt.indexOf(n)>=0)sc=n.length+10;else n.split(' ').forEach(function(w){if(w.length>=3&&words.indexOf(w)>=0)sc=Math.max(sc,w.length)});if(sc>best){best=sc;found={id:id,g:g}}})});
  if(found){var id=found.id,sx=stand(found.g),pos=-1,row=null;sx.forEach(function(s,i){if(s.id==id){pos=i;row=s}});
   var mm=S.m.filter(function(x){return x.a==id||x.b==id}),dn=mm.filter(function(x){return x.sa!=null}),lf=mm.filter(function(x){return x.sa==null});
   return{t:'🎮 '+pName(id)+'\n• গ্রুপ '+found.g+(pos>=0?' (এখন '+(pos+1)+' নম্বরে)':'')+(row?'\n• '+row.p+' ম্যাচ, '+row.pts+' পয়েন্ট':'')+(dn.length?'\n✅ খেলা ম্যাচ:\n'+dn.map(function(x){return '  '+pName(x.a)+' '+scr(x)+' '+pName(x.b)}).join('\n'):'')+(lf.length?'\n⏳ বাকি ম্যাচ:\n'+lf.slice(0,4).map(function(x){return '  '+pName(x.a)+' vs '+pName(x.b)+(x.d||x.t?' — '+fmtD(x.d,x.t):'')}).join('\n'):''),a:[A_('📊 টেবিল দেখুন','tour')]}}
 }catch(e){}
 return null}
var STOP=['কি','কী','কে','কোথায়','কোথা','আছে','কত','এর','এই','আমি','আমার','আমাদের','কিভাবে','কীভাবে','করব','করে','হবে','না','কোন','কোনো','তুমি','আপনি','বলো','বলুন','জানাও','একটু','the','is','what','how','ki','ke','koto'];
function stem(w){return w.length>4?w.slice(0,w.length-1):w}
function kbSecs(){var root=document.getElementById('root');if(!root)return[];var full=root.innerText||'',hs=[].slice.call(root.querySelectorAll('h2')).map(function(h){return h.textContent.trim()}).filter(Boolean),ps=[],from=0,out=[];
 hs.forEach(function(t){var p=full.indexOf(t,from);if(p>=0){ps.push({t:t,p:p});from=p+t.length}});
 if(ps.length&&ps[0].p>40)out.push({t:'হোম',x:full.slice(0,ps[0].p),h:0});
 ps.forEach(function(s,i){out.push({t:s.t,x:full.slice(s.p+s.t.length,i+1<ps.length?ps[i+1].p:full.length),h:1})});return out}
function aiDeep(q){
 try{
  var toks=norm(q).split(' ').filter(function(w){return w.length>1&&STOP.indexOf(w)<0});if(!toks.length)return null;var need=Math.min(2,toks.length);
  var bn_=null,bs_=0;NT().forEach(function(n){var h=norm((n.t||'')+' '+(n.b||'')),s=0;toks.forEach(function(w){if(h.indexOf(stem(w))>=0)s++});if(s>bs_){bs_=s;bn_=n}});
  if(bn_&&bs_>=need)return{t:'🔔 নোটিশ: '+bn_.t+(bn_.b?'\n'+bn_.b:''),a:[A_('সব নোটিশ','note')]};
  var bsec=null,sc=0;kbSecs().forEach(function(s){var h=norm(s.t),x=norm(s.x),v=0;toks.forEach(function(w){var k=stem(w);if(h.indexOf(k)>=0)v+=2;else if(x.indexOf(k)>=0)v+=1});if(v>sc){sc=v;bsec=s}});
  if(bsec&&sc>=need){var sn=bsec.x.replace(/\s*\n\s*/g,' · ').replace(/\s+/g,' ').trim();return{t:'📌 '+bsec.t+'\n'+sn.slice(0,380)+(sn.length>380?'…':''),a:bsec.h?[A_('⬇ ওই অংশে যান','sec:'+bsec.t)]:null}}
 }catch(e){}
 return null}
window.goSec=function(t){var h=[].slice.call(document.querySelectorAll('#root h2')).filter(function(e){return e.textContent.trim()===t})[0];if(h)h.scrollIntoView({behavior:'smooth',block:'start'})};
function score(txt,w){var s=0;w.forEach(function(k){if(txt.indexOf(norm(k))>=0)s+=norm(k).length+1});return s}
function aiAnswer(q){var txt=norm(q),qa=AI().qa||[],best=null,bs=0;
 qa.forEach(function(e){var kw=norm(e.q).split(' ').filter(function(x){return x.length>1});if(!kw.length)return;var hit=kw.filter(function(x){return txt.indexOf(x)>=0}).length,sc=hit/kw.length;if(sc>=.6&&sc>bs){bs=sc;best=e}});
 if(best)return{t:best.a};
 var pr=aiPlayer(txt);if(pr)return pr;var b=null,m=0;INT.forEach(function(i){var sc=score(txt,i.w);if(sc>m){m=sc;b=i}});if(b)return b.f();var dp=aiDeep(q);if(dp)return dp;
 return{t:'দুঃখিত, এই প্রশ্নের উত্তর আমার কাছে নেই। নিচের বিষয়গুলো জিজ্ঞেস করতে পারেন, নইলে সরাসরি এডমিনের সাথে যোগাযোগ করুন।',a:[A_('📞 এডমিনের সাথে যোগাযোগ','contactAdm')]}}
window.aiAnswer=aiAnswer;
var CHIPS=['টুর্নামেন্ট কী?','কীভাবে রেজিস্ট্রেশন করব?','ফি কত?','নিয়ম কী?','আজকের ম্যাচ','ফলাফল','টেবিলে কে এগিয়ে?','নকআউট ব্র্যাকেট','প্লেয়ার তালিকা','আসন্ন টুর্নামেন্ট','আগের চ্যাম্পিয়ন','নোটিশ','প্রাইজ কত?','আমাদের উদ্দেশ্য কী?','যোগাযোগ'];
function nlbr(s){return esc(s).replace(/\n/g,'<br>')}
function aiScroll(){var m=document.getElementById('aim');if(m)m.scrollTop=m.scrollHeight}
function addMsg(who,html,acts){var m=document.getElementById('aim');if(!m)return null;var d=document.createElement('div');d.className='ab '+who;d.innerHTML=(who==='b'?'':'')+html;m.appendChild(d);if(acts&&acts.length){var a=document.createElement('div');a.className='aa';acts.forEach(function(x){var b=document.createElement('button');b.textContent=x[0];b.onclick=function(){aiAct(x[1])};a.appendChild(b)});d.appendChild(a)}aiScroll();return d}
window.aiAct=function(k){if(k==='reg'){aiClose();if(typeof openReg==='function')openReg()}else if(k==='wag'){window.open(waLink(),'_blank','noopener')}else if(k==='live'){aiClose();if(typeof lvOpen==='function')lvOpen()}else if(k==='note'){aiClose();showNote()}else if(k==='tour'){tpScroll()}else if(k==='tp'){aiClose();showTour()}else if(k==='mem'){aiClose();showMem()}else if(k.indexOf('sec:')===0){aiClose();goSec(k.slice(4))}else if(k==='contactAdm'){aiSend('যোগাযোগ',true)}};
function typing(){var m=document.getElementById('aim');var d=document.createElement('div');d.className='ty';d.id='aity';d.innerHTML='<i>⚽</i><i>⚽</i><i>⚽</i>';m.appendChild(d);aiScroll()}
function untype(){var t=document.getElementById('aity');if(t)t.remove()}
function reveal(r){var fast=document.documentElement.classList.contains('lite')||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches),words=r.t.split(/(\s+)/),d=addMsg('b','',null);
 if(fast||!d){if(d){d.innerHTML=nlbr(r.t)}finish(d,r);return}
 var i=0,iv=setInterval(function(){i=Math.min(words.length,i+3);d.innerHTML=nlbr(words.slice(0,i).join(''));aiScroll();if(i>=words.length){clearInterval(iv);finish(d,r)}},35)}
function finish(d,r){busy=false;if(d&&r.a&&r.a.length){var a=document.createElement('div');a.className='aa';r.a.forEach(function(x){var b=document.createElement('button');b.textContent=x[0];b.onclick=function(){aiAct(x[1])};a.appendChild(b)});d.appendChild(a)}hist.push({b:r.t});aiScroll()}
function aiSend(t,silent){t=(t||'').trim();if(!t||busy)return;busy=true;addMsg('u',esc(t));hist.push({u:t});var inp=document.getElementById('aii');if(inp)inp.value='';var r=aiAnswer(t);typing();setTimeout(function(){untype();reveal(r)},450+Math.min(700,r.t.length*4))}
window.aiSend=aiSend;
window.aiSub=function(e){if(e&&e.preventDefault)e.preventDefault();var i=document.getElementById('aii');if(i)aiSend(i.value);return false};
window.aiOpen=function(){if(ch)return;tbClose();ch=document.createElement('div');ch.className='aic';ch.setAttribute('role','dialog');ch.setAttribute('aria-modal','true');
 ch.innerHTML='<div class="aih"><div class="ail">'+LOGO('agl1')+'</div><div class="ain"><b>'+esc(nmAI())+'</b><small><i></i>ETZ AI সহকারী · অনলাইন</small></div><button class="aix" onclick="aiClose()" aria-label="বন্ধ">✕</button></div><div class="aim" id="aim"></div><div class="aich" id="aich">'+CHIPS.map(function(c){return '<button onclick="aiSend(this.textContent)">'+esc(c)+'</button>'}).join('')+'</div><form class="aif" onsubmit="return aiSub(event)"><input id="aii" placeholder="আপনার প্রশ্ন লিখুন…" autocomplete="off" aria-label="প্রশ্ন"><button aria-label="পাঠান">➤</button></form><div class="aid">এই সহকারী সাইটের তথ্য ও এডমিনের দেওয়া উত্তর থেকে জবাব দেয়।</div>';
 document.body.appendChild(ch);document.documentElement.style.overflow='hidden';tbUpdate();
 var g=(hist.length?null:aiAnswer('হ্যালো'));if(hist.length){hist.forEach(function(h){if(h.u)addMsg('u',esc(h.u));else addMsg('b',nlbr(h.b))})}else{setTimeout(function(){busy=true;typing();setTimeout(function(){untype();reveal(g)},500)},150)}};
window.aiClose=function(){if(!ch)return;ch.remove();ch=null;busy=false;document.documentElement.style.overflow='';tbUpdate()};
/* ---------- এডমিন ---------- */
window.ntAdd=function(){var t=($('#ntt').value||'').trim(),b=($('#ntb').value||'').trim();if(!t&&!b)return say('শিরোনাম বা নোটিশ লিখুন');NT().unshift({id:'n'+Date.now().toString(36),t:t||'নোটিশ',b:b,d:Date.now(),imp:!!$('#nti').checked,c:($('#ntc')||{}).value||'gen'});mk()};
window.ntSet=function(i,k,v){NT()[i][k]=v;mk()};
window.ntDel=function(i){ask('এই নোটিশ মুছবেন?',function(){NT().splice(i,1);mk()})};
window.aiS=function(k,v){AI()[k]=v;mk()};
window.aiQAAdd=function(){var q=($('#aqq').value||'').trim(),a=($('#aqa').value||'').trim();if(!q||!a)return say('প্রশ্ন (কীওয়ার্ড) ও উত্তর দুটোই লিখুন');AI().qa.push({q:q,a:a});mk()};
window.aiQASet=function(i,k,v){AI().qa[i][k]=v;mk()};
window.aiQADel=function(i){AI().qa.splice(i,1);mk()};
function adminSec(){var a=AI(),n=NT();
 return trSec()+'<h2 id="ntsec">🔔 নোটিশ বোর্ড</h2><div class="card"><label>শিরোনাম</label><input id="ntt"><label>ধরন</label>'+catSel('gen','id="ntc"')+'<label>নোটিশ</label><textarea id="ntb" rows="3"></textarea><label><input type="checkbox" id="nti" style="width:auto"> জরুরি (লাল দাগ ও সবার উপরে)</label><div class="row"><button class="btn" onclick="ntAdd()">+ নোটিশ যোগ করুন</button></div><p class="hint">যোগ করে নিচের প্রকাশ করুন চাপুন। প্লেয়ারদের নোটিশ আইকনে নতুনের সংখ্যা দেখাবে।</p></div>'
 +n.map(function(x,i){return '<div class="card"'+(x.imp?' style="border-color:#ff5a5a"':'')+'><label>শিরোনাম</label><input value="'+esc(x.t)+'" onchange="ntSet('+i+',\'t\',this.value)"><label>ধরন</label>'+catSel(x.c,'onchange="ntSet('+i+',\'c\',this.value)"')+'<label>নোটিশ</label><textarea rows="3" onchange="ntSet('+i+',\'b\',this.value)">'+esc(x.b)+'</textarea><label><input type="checkbox" style="width:auto" '+(x.imp?'checked':'')+' onchange="ntSet('+i+',\'imp\',this.checked)"> জরুরি</label><div class="row"><button class="btn g" onclick="ntDel('+i+')">🗑️ মুছুন</button></div></div>'}).join('')
 +'<h2 id="aisec">🤖 AI সহকারী</h2><div class="card"><label><input type="checkbox" style="width:auto" '+(a.on!==false?'checked':'')+' onchange="aiS(\'on\',this.checked)"> AI সহকারী চালু</label><label>সহকারীর নাম</label><input value="'+esc(a.name||'')+'" placeholder="স্ট্রাইকার" onchange="aiS(\'name\',this.value)"><label>শুরুর বার্তা (খালি = ডিফল্ট)</label><input value="'+esc(a.greet||'')+'" onchange="aiS(\'greet\',this.value)">'
 +'<label>আমাদের সম্পর্কে (গ্রুপ/কমিউনিটি)</label><textarea rows="3" onchange="aiS(\'about\',this.value)">'+esc(a.about||'')+'</textarea><label>আমাদের উদ্দেশ্য</label><textarea rows="3" onchange="aiS(\'purpose\',this.value)">'+esc(a.purpose||'')+'</textarea><label>প্রাইজের তথ্য</label><textarea rows="2" onchange="aiS(\'prize\',this.value)">'+esc(a.prize||'')+'</textarea><label>অতিরিক্ত নিয়ম (নিয়মের উত্তরের শেষে যোগ হবে)</label><textarea rows="3" onchange="aiS(\'rules\',this.value)">'+esc(a.rules||'')+'</textarea>'
 +'<p class="hint">সহকারী সাইটের ডেটা (ফি, ম্যাচ, টেবিল, নিয়ম) থেকে নিজে উত্তর দেয়। উপরের ঘরগুলো ফাঁকা রাখলে সাধারণ ডিফল্ট লেখা দেখায়, তাই আপনাদের আসল তথ্য লিখে দিন।</p></div>'
 +'<div class="card"><b>➕ নিজের প্রশ্ন-উত্তর</b><label>প্রশ্ন বা কীওয়ার্ড (যেমন: ডিসকর্ড লিংক)</label><input id="aqq"><label>উত্তর</label><textarea id="aqa" rows="3"></textarea><div class="row"><button class="btn" onclick="aiQAAdd()">+ যোগ করুন</button></div></div>'
 +(a.qa||[]).map(function(e,i){return '<div class="card"><label>প্রশ্ন / কীওয়ার্ড</label><input value="'+esc(e.q)+'" onchange="aiQASet('+i+',\'q\',this.value)"><label>উত্তর</label><textarea rows="3" onchange="aiQASet('+i+',\'a\',this.value)">'+esc(e.a)+'</textarea><div class="row"><button class="btn g" onclick="aiQADel('+i+')">🗑️ মুছুন</button></div></div>'}).join('')}
var MK='<h2>🖼️ স্লাইড ব্যানার</h2>',_ad=window.adminPg;
window.adminPg=function(){var h=_ad(),s=adminSec();return h.indexOf(MK)>=0?h.replace(MK,s+MK):s+h};
var _r=window.render;window.render=function(){_r();nbHome();tbUpdate();pgObs();pgFix();setTimeout(pgFix,350)};
if(typeof render==='function')render();
})();
