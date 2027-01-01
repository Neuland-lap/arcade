
function $(i){return document.getElementById(i)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function load(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function store(k,v){try{merke(k,v);localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
// ein gemeinsamer Verlauf für alle Spiele
function merke(k,v){
 var g={'arcade-p10':'🃏 Phase 10','arcade-kniffel':'🎲 Kniffel','arcade-wizard':'🧙 Wizard','arcade-block':'📝 Punkteblock','arcade-skyjo':'🟦 Skyjo'}[k];
 if(!g||!v)return;
 if(!v.id)v.id=Date.now();
 var done=false,s=[],low=false;
 function add(r,i){return r+i}
 if(k==='arcade-skyjo'){done=!!v.end;low=true;s=v.p.map(function(p){return [p.n,p.s]})}
  else if(k==='arcade-p10'){done=!!v.end;s=v.p.map(function(p){return [p.n,p.s]})}
 else if(k==='arcade-kniffel'){done=v.v.every(function(x){return Object.keys(x).filter(function(i){return x[i]!==''}).length===13});
  s=v.n.map(function(n,p){var u=0,l=0;for(var i=0;i<13;i++){var w=+v.v[p][i]||0;if(i<6)u+=w;else l+=w}return [n,u+l+(u>=63?35:0)]})}
 else{done=k==='arcade-block'?v.r.length>0:v.r.length===60/v.n.length;low=!!v.low;s=v.n.map(function(n,i){return [n,v.r.reduce(function(r,x){return add(r,x[i])},0)]})}
 var l=load('arcade-verlauf')||[],old=l.filter(function(x){return x.id===v.id})[0];
 l=l.filter(function(x){return x.id!==v.id});
 if(done){
  s.sort(function(a,b){return low?a[1]-b[1]:b[1]-a[1]});
  var w=k==='arcade-p10'?v.end:s.filter(function(x){return x[1]===s[0][1]}).map(function(x){return x[0]}).join(' und ');
  l.unshift({id:v.id,g:g,t:old?old.t:Date.now(),w:w,s:s});
  if(!old&&k!=='arcade-block')feiern(w);
 }
 localStorage.setItem('arcade-verlauf',JSON.stringify(l.slice(0,50)));
}
function drawV(){
 var e=$('v');if(!e)return;var l=load('arcade-verlauf')||[];
 e.innerHTML=l.length?l.map(function(x){return '<div class="p"><div class="row"><b>'+x.g+'</b><small>'+new Date(x.t).toLocaleDateString('de-DE')+'</small></div><div>🏆 '+esc(x.w)+'</div><small>'+x.s.map(function(p){return esc(p[0])+' '+p[1]}).join(' · ')+'</small></div>'}).join('')+'<button id="vx" style="margin-top:10px">Verlauf löschen</button>':'<p>Noch keine Spiele. Fertige Runden landen hier.</p>';
 if($('vx'))$('vx').onclick=function(){if(!this.dataset.sure){this.dataset.sure=1;this.textContent='Wirklich löschen?';return}try{localStorage.removeItem('arcade-verlauf')}catch(x){}drawV();drawD()};
}
addEventListener('pageshow',drawV);
function names(t){return t.split('\n').map(function(s){return s.trim()}).filter(Boolean)}
var PH=['2 Drillinge','Drilling + Viererfolge','Vierling + Viererfolge','Siebenerfolge','Achterfolge','Neunerfolge','2 Vierlinge','7 Karten einer Farbe','Fünfling + Zwilling','Fünfling + Drilling'];
var K=[['1–9',5],['10–12',10],['Aus­setzen',15],['Joker',25]];
var A=load('arcade-p10'),draft,msg='';
function fresh(){draft={w:-1,p:A?A.p.map(function(){return {ok:false,c:[0,0,0,0]}}):[]};keep()}
function keep(){store('arcade-p10-runde',draft)}
function sum(c){return c.reduce(function(s,n,i){return s+n*K[i][1]},0)}
function kachel(a,i,an,oben,unten){return '<button type="button" class="k'+(an?' an':'')+'" data-a="'+a+'" data-i="'+i+'" aria-pressed="'+!!an+'"><b>'+oben+'</b>'+(unten?'<small>'+unten+'</small>':'')+'</button>'}
function drawA(){
 var e=$('a'),h='';
 if(!A){e.innerHTML='<p><b>Wer spielt?</b> 2 bis 6 Namen, einer pro Zeile.</p><textarea id="an" placeholder="Anna&#10;Tom"></textarea><button class="main" data-a="start">Spiel starten</button><div class="msg">'+msg+'</div>';return}
 h='<div class="stand">'+A.p.map(function(p){var ph=Math.min(p.ph,10);return '<div><b>'+esc(p.n)+'</b><span>Phase '+ph+'</span><small>'+PH[ph-1]+'</small><small>'+p.s+' Punkte</small></div>'}).join('')+'</div>';
 if(!A.end){
  h+='<h3>Runde '+(A.r+1)+' · Wer ist fertig geworden?</h3><div class="kk">'+A.p.map(function(p,i){return A.tie&&A.tie.indexOf(i)<0?'':kachel('win',i,draft.w===i,(draft.w===i?'🏆 ':'')+esc(p.n))}).join('')+'</div>';
  if(!A.tie){
   h+='<h3>Wer hat die Phase geschafft?</h3><div class="kk">'+A.p.map(function(p,i){var ok=draft.p[i].ok;return i===draft.w?'':kachel('ok',i,ok,(ok?'✅ ':'')+esc(p.n),'Phase '+Math.min(p.ph,10))}).join('')+'</div><h3>Welche Karten sind übrig?</h3>';
   A.p.forEach(function(p,i){if(i===draft.w)return;var d=draft.p[i];
    h+='<div class="p"><div class="row"><b>'+esc(p.n)+'</b><b>+'+sum(d.c)+' Punkte</b></div><div class="z">'+K.map(function(k,j){return '<button data-a="add" data-i="'+i+'" data-j="'+j+'" class="'+(d.c[j]?'has':'')+'">'+k[0]+'<br>× '+d.c[j]+'</button>'}).join('')+'</div>'+(sum(d.c)?'<button data-a="zero" data-i="'+i+'" style="margin-top:6px">Karten löschen</button>':'')+'</div>'});
  }
  h+='<button class="main" data-a="round">Runde werten</button>';
 }
 h+='<div class="msg">'+msg+'</div><div class="row"><button data-a="undo"'+(A.h.length?'':' disabled')+'>Runde zurück</button>'+(A.re&&A.re.length?'<button data-a="redo">↪ Wiederholen</button>':'')+'<button data-a="new">Neues Spiel</button></div>';
 e.innerHTML=h;
}
function stand(){return JSON.stringify({p:A.p,r:A.r,tie:A.tie||null,end:A.end||''})}
function setze(t){var o=JSON.parse(t);A.p=o.p;A.r=o.r;A.tie=o.tie;A.end=o.end;fresh()}
function round(){
 if(draft.w<0){msg='Wähl erst aus, wer fertig geworden ist.';return}
 A.h.push(stand());A.re=[];
 if(A.tie){A.end=A.p[draft.w].n;A.r++}
 else{
  A.p.forEach(function(p,i){if(i===draft.w)p.ph++;else{p.s+=sum(draft.p[i].c);if(draft.p[i].ok)p.ph++}});A.r++;
  var f=A.p.filter(function(p){return p.ph>10});
  if(f.length){var min=Math.min.apply(null,f.map(function(p){return p.s})),best=f.filter(function(p){return p.s===min});
   if(best.length===1)A.end=best[0].n;else{A.tie=best.map(function(p){return A.p.indexOf(p)});best.forEach(function(p){p.ph=10})}}
 }
 msg=A.end?'🏆 '+esc(A.end)+' gewinnt!':A.tie?'Gleichstand! Stechen in Phase 10: Wer zuerst fertig ist, gewinnt.':'Runde gespeichert.';
 fresh();
}
if($('a'))$('a').onclick=function(ev){
 var b=ev.target.closest('button');if(!b)return;var a=b.dataset.a,i=+b.dataset.i;msg='';
 if(a==='start'){var n=names($('an').value);if(n.length<2||n.length>6){msg='Bitte 2 bis 6 Namen eintragen.';var t=$('an').value;drawA();$('an').value=t;return}A={p:n.map(function(x){return {n:x,ph:1,s:0}}),r:0,h:[]};fresh()}
 if(a==='win')draft.w=i;
 if(a==='ok')draft.p[i].ok=!draft.p[i].ok;
 if(a==='add')draft.p[i].c[+b.dataset.j]++;
 if(a==='zero')draft.p[i].c=[0,0,0,0];
 if(a==='round')round();
 if(a==='undo'){(A.re=A.re||[]).push(stand());setze(A.h.pop())}
 if(a==='redo'){A.h.push(stand());setze(A.re.pop())}
 if(a==='new'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Wirklich neu?';return}A=null}
 store('arcade-p10',A);keep();drawA();
};
var B=load('arcade-block');
function drawB(m){
 var e=$('b');
 if(!B){e.innerHTML='<p><b>Für jedes andere Spiel.</b> Namen eintragen, einer pro Zeile.</p><textarea id="bn" placeholder="Anna&#10;Tom"></textarea><button class="main" data-a="start">Block öffnen</button><div class="msg">'+(m||'')+'</div>';return}
 var tot=B.n.map(function(_,i){return B.r.reduce(function(s,r){return s+r[i]},0)});
 var best=(B.low?Math.min:Math.max).apply(null,tot);
 e.innerHTML='<label><input type="checkbox" id="bl"'+(B.low?' checked':'')+'> Wenige Punkte gewinnen</label><table>'+B.n.map(function(n,i){return '<tr><td>'+(B.r.length&&tot[i]===best?'👑 ':'')+esc(n)+'</td><td><b>'+tot[i]+'</b></td><td><input class="pt" type="number" placeholder="0" aria-label="Punkte für '+esc(n)+'" style="width:90px"></td></tr>'}).join('')+'</table><button class="main" data-a="add">Runde '+(B.r.length+1)+' eintragen</button><div class="row" style="margin-top:8px"><button data-a="undo">Runde zurück</button>'+(B.re&&B.re.length?'<button data-a="redo">↪ Wiederholen</button>':'')+'<button data-a="new">Neuer Block</button></div>';
}
if($('b'))$('b').onclick=function(ev){
 var b=ev.target.closest('button');if(!b)return;var a=b.dataset.a;
 if(a==='start'){var n=names($('bn').value);if(!n.length){drawB('Bitte mindestens einen Namen eintragen.');return}B={n:n,r:[],low:false}}
 if(a==='add')B.re=[];
 if(a==='add')B.r.push([].map.call(document.querySelectorAll('.pt'),function(x){return Number(x.value)||0}));
 if(a==='undo'&&B.r.length)(B.re=B.re||[]).push(B.r.pop());
 if(a==='redo')B.r.push(B.re.pop());
 if(a==='new'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Wirklich neu?';return}B=null}
 store('arcade-block',B);drawB();
};
if($('b'))$('b').onchange=function(ev){if(ev.target.id==='bl'){B.low=ev.target.checked;store('arcade-block',B);drawB()}};

document.querySelectorAll('.deko').forEach(function(d){d.dataset.z.split(',').forEach(function(z,i){var c=document.createElement('i');c.textContent=z;c.style.cssText='left:'+(i%2?84-i:2+i)+'%;top:'+(4+i*16)+'%;color:hsl('+i*60+' 80% 45%);rotate:'+(i%2?12:-12)+'deg;animation-delay:-'+i+'s';d.appendChild(c)})});
var els=document.querySelectorAll('.r');
if(window.IntersectionObserver){var io=new IntersectionObserver(function(l){l.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}})},{threshold:0,rootMargin:"0px 0px 30% 0px"});els.forEach(function(x){io.observe(x)})}else els.forEach(function(x){x.classList.add('on')});
var old=load('arcade-p10-runde');
if($('a')){if(A&&old&&old.p&&old.p.length===A.p.length)draft=old;else fresh();
drawA()}
if($('b'))drawB();

// ---- gespeicherte Namen ----
function namen(){
 var l=load('arcade-namen')||[];
 if(!load('arcade-namen'))(load('arcade-verlauf')||[]).forEach(function(x){x.s.forEach(function(p){if(l.indexOf(p[0])<0)l.push(p[0])})});
 // einmal eigenständig speichern, damit die Namen ohne Verlauf bleiben
 if(!load('arcade-namen')&&l.length)store('arcade-namen',l);
 return l;
}
function chip(n,on){return '<button type="button" data-n="'+esc(n)+'" style="margin:0 6px 6px 0;padding:6px 12px;border-radius:99px'+(on?';background:#1d1640;border-color:#1d1640;color:#fff':'')+'">'+esc(n)+'</button>'}
document.addEventListener('submit',function(e){e.preventDefault()});
// beim Start eines Spiels die Namen merken
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('button[data-a="start"]');if(!b)return;
 var t=b.parentNode.querySelector('textarea');if(!t)return;
 var l=namen();names(t.value).forEach(function(n){if(!l.some(function(x){return x.toLowerCase()===n.toLowerCase()}))l.push(n)});
 store('arcade-namen',l);
},true);
function chips(){
 var t=document.querySelector('.card textarea');if(!t||t.dataset.c||!namen().length)return;t.dataset.c=1;
 var d=document.createElement('div');
 function paint(){var v=names(t.value);d.innerHTML='<small>Antippen zum Eintragen, nochmal zum Entfernen:</small><br>'+namen().map(function(n){return chip(n,v.indexOf(n)>=0)}).join('')}
 d.onclick=function(e){e.stopPropagation();var b=e.target.closest('button');if(!b)return;var n=b.dataset.n,v=names(t.value),i=v.indexOf(n);if(i<0)v.push(n);else v.splice(i,1);t.value=v.join('\n');paint()};
 t.addEventListener('input',paint);t.parentNode.insertBefore(d,t);paint();
}
new MutationObserver(chips).observe(document.body,{childList:true,subtree:true});chips();

// ---- Dashboard ----
var wahl=[],genau=true,weg=false;
function drawD(){
 var e=$('d');if(!e)return;
 var alle=namen(),l=load('arcade-verlauf')||[];
 if(!alle.length){e.innerHTML='<p>Sobald ihr gespielt habt, seht ihr hier, wer am meisten gewinnt.</p>';return}
 wahl=wahl.filter(function(n){return alle.indexOf(n)>=0});
 var f=l.filter(function(x){var p=x.s.map(function(s){return s[0]});return wahl.every(function(n){return p.indexOf(n)>=0})&&(!genau||!wahl.length||p.length===wahl.length)});
 var w={},art={};
 f.forEach(function(x){art[x.g]=(art[x.g]||0)+1;x.s.forEach(function(s){w[s[0]]=w[s[0]]||0});x.w.split(' und ').forEach(function(n){w[n]=(w[n]||0)+1})});
 var r=Object.keys(w).sort(function(a,b){return w[b]-w[a]}),max=r.length?w[r[0]]:0;
 e.innerHTML='<p><b>Wer war dabei?</b> Nichts gewählt heißt alle.</p>'+alle.map(function(n){return chip(n,wahl.indexOf(n)>=0)}).join('')+
  '<p><label><input type="checkbox" id="dg"'+(genau?' checked':'')+'> nur Spiele mit genau diesen Leuten</label></p>'+
  (f.length?'<p class="msg">'+f.length+(f.length>1?' Spiele':' Spiel')+' · '+Object.keys(art).map(function(g){return g+' '+art[g]+'×'}).join(' · ')+'</p>'+r.map(function(n,i){return '<div style="margin:8px 0"><div class="row"><b>'+(w[n]&&w[n]===max?'👑 ':'')+esc(n)+'</b><span>'+w[n]+(w[n]===1?' Sieg':' Siege')+'</span></div><div style="height:12px;border-radius:9px;background:linear-gradient(90deg,#ff5d8f,#ff9f1c);width:'+(max?Math.max(3,100*w[n]/max):3)+'%"></div></div>'}).join(''):'<p>Keine Spiele mit dieser Auswahl.</p>')+
  '<button id="dw" style="margin-top:8px">'+(weg?'Fertig':'Namen entfernen')+'</button>'+(weg?'<p><small>Tippe oben auf einen Namen, um ihn zu löschen.</small></p>':'');
}
if($('d')){
 $('d').onclick=function(ev){var b=ev.target.closest('button');if(!b)return;
  if(b.id==='dw')weg=!weg;
  else if(weg)store('arcade-namen',namen().filter(function(n){return n!==b.dataset.n}));
  else{var i=wahl.indexOf(b.dataset.n);if(i<0)wahl.push(b.dataset.n);else wahl.splice(i,1)}
  drawD()};
 $('d').onchange=function(ev){genau=ev.target.checked;drawD()};
 addEventListener('pageshow',drawD);drawD();
}

// ---- Siegeranimation ----
function feiern(name,warte){
 window.ton&&ton('sieg');
 if(!$('siegcss')){var c=document.createElement('style');c.id='siegcss';c.textContent='#sieg{position:fixed;inset:0;z-index:50;background:rgba(20,8,55,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;text-align:center;color:#fff;animation:ein .3s}#sieg .strahl{position:absolute;width:200vmax;height:200vmax;background:repeating-conic-gradient(rgba(255,210,63,.18) 0 10deg,transparent 10deg 20deg);animation:dreh 18s linear infinite}#sieg .pokal{font-size:8rem;animation:huepf 1s cubic-bezier(.2,1.6,.4,1) both}#sieg b{font-size:2.6rem;position:relative;padding:0 16px;animation:huepf 1s .3s cubic-bezier(.2,1.6,.4,1) both}#sieg i{position:absolute;bottom:-60px;font-style:normal;font-size:2rem;animation:hoch 2.6s ease-out infinite}@keyframes ein{from{opacity:0}}@keyframes dreh{to{rotate:360deg}}@keyframes huepf{from{scale:0}}@keyframes hoch{to{translate:0 -105vh;opacity:0}}@media(prefers-reduced-motion:reduce){#sieg,#sieg *{animation:none!important}#sieg i{display:none}}';document.head.appendChild(c)}
 var alt=$('sieg');if(alt)alt.remove();
 var d=document.createElement('div');d.id='sieg';d.setAttribute('role','status');
 var h='<div class="strahl"></div><div class="pokal" style="position:relative">🏆</div><b>'+esc(name)+'</b><p style="position:relative">gewinnt! <span>'+(warte?'Kurz warten …':'Antippen zum Schließen')+'</span></p>';
 for(var i=0;i<14;i++)h+='<i style="left:'+(i*7+2)+'%;animation-delay:'+(i*37%20)/10+'s">'+['⭐','🌟','✨','🎉'][i%4]+'</i>';
 d.innerHTML=h;var frei=!warte;d.onclick=function(){if(frei)d.remove()};document.body.appendChild(d);
 if(warte)setTimeout(function(){frei=true;d.querySelector('span').textContent='Antippen zum Schließen'},warte);
}
// Punkteblock hat kein festes Ende: gefeiert wird beim Abschließen mit „Neuer Block“
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('#b button[data-a="new"]');if(!b||!b.dataset.sure)return;
 var v=load('arcade-block'),x=(load('arcade-verlauf')||[]).filter(function(x){return v&&x.id===v.id})[0];
 if(x)feiern(x.w);
},true);
