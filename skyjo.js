(function(){
var S=load('arcade-skyjo'),wer=-1,werte=[],msg='';
var e=$('sk');
function kachel(i){return '<button type="button" class="k'+(wer===i?' an':'')+'" data-a="wer" data-i="'+i+'" aria-pressed="'+(wer===i)+'">'+esc(S.p[i].n)+'</button>'}
function draw(){
 if(!S){e.innerHTML='<p><b>Wer spielt?</b> 2 bis 8 Namen, einer pro Zeile.</p><textarea placeholder="Anna&#10;Tom"></textarea><button class="main" data-a="start">Spiel starten</button><div class="msg">'+msg+'</div>';return}
 var h='<div class="stand">'+S.p.map(function(p){return '<div><b>'+esc(p.n)+'</b><span>'+p.s+'</span></div>'}).join('')+'</div>';
 if(!S.end){
  h+='<h3>Runde '+(S.h.length+1)+' · Wer hat beendet?</h3><div class="kk">'+S.p.map(function(p,i){return kachel(i)}).join('')+'</div><h3>Punkte dieser Runde</h3>'+
  S.p.map(function(p,i){return '<div class="ein"><b>'+esc(p.n)+'</b><button type="button" data-a="vz" data-i="'+i+'" aria-label="Plus oder Minus">±</button><input inputmode="numeric" data-i="'+i+'" value="'+esc(werte[i]||'')+'" aria-label="Punkte '+esc(p.n)+'"></div>'}).join('')+
  '<button class="main" data-a="round">Runde werten</button>';
 }else h+='<p class="msg">🏆 '+esc(S.end)+' gewinnt!</p>';
 h+='<div class="msg">'+msg+'</div><div class="row"><button data-a="undo"'+(S.h.length?'':' disabled')+'>Runde zurück</button>'+(S.re&&S.re.length?'<button data-a="redo">↪ Wiederholen</button>':'')+'<button data-a="new">Neues Spiel</button></div>';
 e.innerHTML=h;
}
function werten(){
 var v=S.p.map(function(p,i){var t=String(werte[i]||'').trim();return /^-?\d{1,3}$/.test(t)?+t:null});
 if(wer<0){msg='Tipp an, wer die Runde beendet hat.';return}
 if(v.indexOf(null)>=0){msg='Trag bei allen eine Zahl ein.';return}
 var doppelt=v[wer]>0&&v.some(function(x,i){return i!==wer&&x<=v[wer]});
 S.h.push({s:S.p.map(function(p){return p.s})});S.re=[];
 if(doppelt)v[wer]*=2;
 S.p.forEach(function(p,i){p.s+=v[i]});
 msg=doppelt?esc(S.p[wer].n)+' wird verdoppelt: '+v[wer]+' Punkte.':'';
 if(S.p.some(function(p){return p.s>=100})){var min=Math.min.apply(null,S.p.map(function(p){return p.s}));S.end=S.p.filter(function(p){return p.s===min}).map(function(p){return p.n}).join(' und ')}
 wer=-1;werte=[];store('arcade-skyjo',S);
}
e.addEventListener('input',function(ev){var i=ev.target.dataset.i;if(i!==undefined)werte[+i]=ev.target.value});
e.addEventListener('click',function(ev){
 var b=ev.target.closest('button');if(!b)return;var a=b.dataset.a,i=+b.dataset.i;
 if(a==='start'){var n=names(e.querySelector('textarea').value);if(n.length<2||n.length>8)msg='Bitte 2 bis 8 Namen.';else{S={p:n.map(function(x){return {n:x,s:0}}),h:[],end:''};msg='';store('arcade-skyjo',S)}draw()}
 if(a==='wer'){wer=i;draw()}
 if(a==='vz'){var t=String(werte[i]||'');werte[i]=t.charAt(0)==='-'?t.slice(1):'-'+t;draw()}
 if(a==='round'){msg='';werten();draw()}
 if(a==='undo'){(S.re=S.re||[]).push({s:S.p.map(function(p){return p.s}),end:S.end});var alt=S.h.pop();S.p.forEach(function(p,k){p.s=alt.s[k]});
  if(S.end){var l=load('arcade-verlauf')||[];try{localStorage.setItem('arcade-verlauf',JSON.stringify(l.filter(function(x){return x.id!==S.id})))}catch(x){}S.end=''}
  msg='';store('arcade-skyjo',S);draw()}
 if(a==='redo'){var x=S.re.pop();S.h.push({s:S.p.map(function(p){return p.s})});S.p.forEach(function(p,k){p.s=x.s[k]});S.end=x.end;msg='';store('arcade-skyjo',S);draw()}
 if(a==='new'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Wirklich neu?';return}S=null;wer=-1;werte=[];msg='';try{localStorage.removeItem('arcade-skyjo')}catch(x){}draw()}
});
draw();
})();
