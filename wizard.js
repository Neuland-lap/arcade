(function(){
var S=load('arcade-wizard'),e=$('w'),msg='';
function pts(a,s){return a===s?20+10*s:-10*Math.abs(a-s)}
function save(){store('arcade-wizard',S)}
function draw(){
 if(!S){e.innerHTML='<p><b>Wer zaubert?</b> 3 bis 6 Namen, einer pro Zeile.</p><textarea id="wn" placeholder="Anna&#10;Tom&#10;Mia"></textarea><button class="main" data-a="start">Spiel starten</button><div class="msg">'+msg+'</div>';return}
 var max=60/S.n.length,r=S.r.length+1,end=r>max;
 var tot=S.n.map(function(_,i){return S.r.reduce(function(s,x){return s+x[i]},0)}),best=Math.max.apply(null,tot);
 var h='<table><tr><th>Name</th><th>Punkte</th><th>Letzte Runde</th></tr>'+S.n.map(function(n,i){var l=S.r.length?S.r[S.r.length-1][i]:null;return '<tr><td>'+(S.r.length&&tot[i]===best?'👑 ':'')+esc(n)+'</td><td><b>'+tot[i]+'</b></td><td>'+(l===null?'–':(l>0?'+':'')+l)+'</td></tr>'}).join('')+'</table>';
 if(end)h+='<div class="msg">🏆 '+S.n.filter(function(_,i){return tot[i]===best}).map(esc).join(' und ')+' gewinnt!</div>';
 else{
  h+='<p><b>Runde '+r+' von '+max+'</b> (jeder bekommt '+r+(r>1?' Karten':' Karte')+')</p>';
  S.n.forEach(function(n,i){h+='<div class="p"><b>'+esc(n)+'</b><div class="w2">'+[['a','Ansage'],['s','Stiche']].map(function(k){var h='<label>'+k[1]+'<select data-k="'+k[0]+'" data-i="'+i+'"><option value="">–</option>';for(var x=0;x<=r;x++)h+='<option'+(S.d[k[0]][i]===x?' selected':'')+'>'+x+'</option>';return h+'</select></label>'}).join('')+'</div></div>'});
  h+='<button class="main" data-a="round">Runde werten</button>';
 }
 e.innerHTML=h+'<div class="msg">'+msg+'</div><div class="row"><button data-a="undo"'+(S.r.length?'':' disabled')+'>Runde zurück</button>'+(S.re&&S.re.length?'<button data-a="redo">↪ Wiederholen</button>':'')+'<button data-a="new">Neues Spiel</button></div>';
}
e.onclick=function(ev){
 var b=ev.target.closest('button');if(!b)return;var a=b.dataset.a;msg='';
 if(a==='start'){var n=names($('wn').value);if(n.length<3||n.length>6){var t=$('wn').value;msg='Bitte 3 bis 6 Namen eintragen.';draw();$('wn').value=t;return}S={n:n,r:[],d:{a:[],s:[]},h:[]}}
 if(a==='round'){
  var r=S.r.length+1,sum=0,ok=S.n.every(function(_,i){sum+=S.d.s[i];return S.d.a[i]>=0&&S.d.s[i]>=0});
  if(!ok)msg='Bitte bei allen Ansage und Stiche wählen.';
  else if(sum!==r&&!S.warn){S.warn=1;msg='Die Stiche ergeben '+sum+' statt '+r+'. Prüf kurz, oder tipp nochmal zum Werten.'}
  else{S.r.push(S.n.map(function(_,i){return pts(S.d.a[i],S.d.s[i])}));S.h.push(S.d);S.d={a:[],s:[]};S.warn=0;S.re=[]}
 }
 if(a==='undo'){var alt={r:S.r.pop(),d:S.d};S.d=S.h.pop();alt.h=S.d;(S.re=S.re||[]).push(alt)}
  if(a==='redo'){var x=S.re.pop();S.h.push(x.h);S.r.push(x.r);S.d=x.d;['a','s'].forEach(function(k){S.d[k]=S.d[k].map(function(v){return v===null?undefined:v})})}
 if(a==='new'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Wirklich neu?';return}S=null}
 save();draw();
};
e.onchange=function(ev){var d=ev.target.dataset;if(!d.k)return;var v=ev.target.value;S.d[d.k][d.i]=v===''?null:+v;if(v==='')delete S.d[d.k][d.i];S.warn=0;save()};
// nach dem Neuladen sind leere Felder als null gespeichert
if(S)['a','s'].forEach(function(k){S.d[k]=S.d[k].map(function(x){return x===null?undefined:x})});
draw();
})();
