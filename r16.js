/* r16.js : ১৬ জনের বেশি হলে রাউন্ড ১৬ (১৯+ জনে সবসময়, ১৭-১৮ জনে ঐচ্ছিক), যেকোনো গ্রুপ সংখ্যায় (২/৪/৮) */
(function(){
var F='"Hind Siliguri",sans-serif';
function rrect(x,a,b,w,h,r){x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h)}
function effN(){var d=0;L.forEach(function(g){d+=(S.groups[g]||[]).length});if(d)return d;return +S.cfg.cap||S.members.filter(function(m){return m.sel}).length}
function r16on(n){return n>=19?true:n>=17?(S.cfg.r16!==false):false}
function QN(){var G=L.length;return (G===2||G===4||G===8)&&r16on(effN())?16/G:2}
window.r16Set=function(v){S.cfg.r16=!!v;fxDG(v?8:4)};
/* রাউন্ড তৈরি */
window.rounds=function(){var G=L.length,q=QN(),pairs=[],p,i;
 for(p=1;p<=q;p++)for(i=0;i+1<G;i+=2)pairs.push([[L[i],p],[L[i+1],p]]);
 var ord;if(q>2)ord=[0,7,3,4,1,6,2,5];else if(G===2)ord=[0,1];else if(G===4)ord=[0,3,1,2];else if(G===8)ord=[0,5,2,7,1,4,3,6];else{ord=pairs.map(function(_,k){return k})}
 var o=ord.map(function(k){return pairs[k]}).filter(Boolean);
 var R=[o.map(function(pr){return pr.map(function(z){var g=z[0],pos=z[1],s=done(g)?stand(g)[pos-1]:null;return s?{id:s.id,l:g+pos}:{id:null,l:g+pos}})})];
 var names={16:'রাউন্ড ১৬',8:'কোয়ার্টার',4:'সেমি ফাইনাল',2:'ফাইনাল'},size=o.length*2,r=0,out=[];
 while(true){var ms=R[r].map(function(t,i){var k=r+'-'+i,res=S.ko[k]||{},w=null;
   if(t[0].id&&t[1].id&&res.sa!=null&&res.sb!=null){w=res.sa>res.sb?0:res.sb>res.sa?1:(res.pa>res.pb?0:res.pb>res.pa?1:null)}
   return{k:k,t:t,res:res,w:w}});
  out.push({name:names[size]||('রাউন্ড '+size),ms:ms});
  if(ms.length<2)break;
  var nx=[];for(var z=0;z<ms.length;z+=2)nx.push([0,1].map(function(j){var m=ms[z+j];return m.w!=null?m.t[m.w]:{id:null,l:'বিজয়ী'}}));
  R.push(nx);r++;size/=2}
 if(S.cfg.third&&out.length>=2){var t3=out[out.length-2].ms.map(function(m){return m.w!=null?m.t[1-m.w]:{id:null,l:'পরাজিত'}});
  if(t3.length===2){var res3=S.ko.third||{},w3=null;if(t3[0].id&&t3[1].id&&res3.sa!=null&&res3.sb!=null){w3=res3.sa>res3.sb?0:res3.sb>res3.sa?1:(res3.pa>res3.pb?0:res3.pb>res3.pa?1:null)}out.third={k:'third',t:t3,res:res3,w:w3}}}
 return out};
/* গ্রুপ টেবিলের সবুজ দাগ (সেরা q জন) */
var _g=window.grpTable;
window.grpTable=function(g){var h=_g(g),q=QN();if(q===2)return h;var ok=done(g);
 return h.replace(/<tr class="([^"]*)"><td>(\d+)<\/td>/g,function(m,c,r){c=c.replace(/\bup\b/g,'').trim();if(ok&&+r<=q)c=(c+' up').trim();return '<tr class="'+c+'"><td>'+r+'</td>'})};
/* ড্র পেজ: লেখা ও রাউন্ড ১৬ অপশন */
var _dp=window.drawPg;
window.drawPg=function(){var h=_dp(),n=effN(),on=r16on(n),q={2:8,4:4,8:2};
 if(on){[2,4,8].forEach(function(g){var a={2:'সেমি ফাইনাল',4:'কোয়ার্টার ফাইনাল',8:'রাউন্ড ১৬'}[g];h=h.split(g+' গ্রুপ → '+a+' থেকে').join(g+' গ্রুপ → রাউন্ড ১৬ থেকে (গ্রুপের সেরা '+q[g]+' জন)')})}
 h=h.replace('১৬ জন পর্যন্ত রাউন্ড ১৬ লাগে না (৪ গ্রুপ → কোয়ার্টার থেকে)। ১৬ জনের বেশি হলে ৮ গ্রুপ বাছলে রাউন্ড ১৬ থেকে নকআউট শুরু। প্রতি গ্রুপ থেকে সেরা ২ জন যায়: গ্রুপ বিজয়ী বনাম বিজয়ী, রানার-আপ বনাম রানার-আপ।','১৬ জন পর্যন্ত রাউন্ড ১৬ নেই। ১৭-১৮ জনে ঐচ্ছিক, ১৯ জনের বেশি হলে যেকোনো গ্রুপ সংখ্যায় রাউন্ড ১৬ থাকবে (২ গ্রুপ → সেরা ৮ জন, ৪ গ্রুপ → সেরা ৪ জন, ৮ গ্রুপ → সেরা ২ জন যায়)। একই পজিশন বনাম একই পজিশন: বিজয়ী বনাম বিজয়ী, ২য় বনাম ২য়।');
 var blk='';
 if(n>=19)blk='<p class="hint" style="margin:8px 0">✅ '+n+' জনের টুর্নামেন্টে <b>রাউন্ড ১৬ থাকবে</b> (যেকোনো গ্রুপ সংখ্যায়)।</p>';
 else if(n>=17)blk='<label><input type="checkbox" style="width:auto" '+(S.cfg.r16!==false?'checked':'')+' onchange="r16Set(this.checked)"> রাউন্ড ১৬ খেলাবো ('+n+' জনের টুর্নামেন্টে ঐচ্ছিক)</label><p class="hint" style="margin:4px 0 8px">বন্ধ করলে ৪ গ্রুপ → কোয়ার্টার ফাইনাল থেকে শুরু হবে।</p>';
 var K='<div class="row"><button class="btn g" onclick="selAll(true)">';return blk&&h.indexOf(K)>=0?h.replace(K,blk+K):h};
/* গ্রুপ টেবিল ফটোকার্ডে সেরা q জনের দাগ */
var _dc=window.drawCard;
window.drawCard=async function(){await _dc();var T=($('#ct')||{}).value,q=QN();if(T!=='t'||q<=2)return;var g=$('#cg').value;if(!done(g))return;
 var cv=$('#cv');if(!cv)return;var x=cv.getContext('2d'),C=cardC,n=(S.groups[g]||[]).length||((S.cfg.gs||[])[L.indexOf(g)])||0;if(n<3)return;
 var top=394,rh=Math.min(80,Math.floor((770-top)/n)-8);
 for(var i=2;i<Math.min(q,n);i++){var y=top+i*(rh+8);rrect(x,40,y,640,rh,rh/2);x.fillStyle=C+'26';x.fill();x.strokeStyle=C;x.lineWidth=2;x.stroke()}
 x.fillStyle='#0b110d';x.fillRect(60,776,600,22);x.fillStyle='#fff9';x.font='600 18px '+F;x.textAlign='center';x.fillText('TOP '+q+' QUALIFY FOR THE ROUND OF 16',360,792)};
if(typeof render==='function')render();
})();
