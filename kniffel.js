(function(){
var S=load('arcade-kniffel'),e=$('k');
function range(a,b){var r=[];for(var i=a;i<=b;i++)r.push(i);return r}
var sumv=[0].concat(range(5,30));
var up=['Einser','Zweier','Dreier','Vierer','Fünfer','Sechser'].map(function(n,i){return [n,range(0,5).map(function(x){return x*(i+1)})]});
var low=[['Dreierpasch',sumv],['Viererpasch',sumv],['Full House',[0,25]],['Kleine Straße',[0,30]],['Große Straße',[0,40]],['Kniffel',[0,50]],['Chance',sumv]];
var all=up.concat(low);
function total(p){
 var u=0,l=0;all.forEach(function(c,i){var v=+S.v[p][i]||0;if(i<6)u+=v;else l+=v});
 return {u:u,b:u>=63?35:0,l:l,t:u+l+(u>=63?35:0)};
}
function draw(m){
 if(!S){e.innerHTML='<p><b>Wer würfelt?</b> Ein Name pro Zeile.</p><textarea id="kn" placeholder="Anna&#10;Tom"></textarea><button class="main" data-a="start">Block öffnen</button><div class="msg">'+(m||'')+'</div>';return}
 var tot=S.n.map(function(_,p){return total(p)});
 function line(label,f){return '<tr><th>'+label+'</th>'+tot.map(function(t){return '<td><b>'+f(t)+'</b></td>'}).join('')+'<th>'+label+'</th></tr>'}
 function cells(c,i){return '<tr><td>'+c[0]+'</td>'+S.n.map(function(_,p){return '<td><select data-p="'+p+'" data-i="'+i+'" aria-label="'+c[0]+'"><option value="">–</option>'+c[1].map(function(x){return '<option'+(S.v[p][i]===String(x)?' selected':'')+'>'+x+'</option>'}).join('')+'</select></td>'}).join('')+'<td>'+c[0]+'</td></tr>'}
 var done=S.v.every(function(v){return all.every(function(_,i){return v[i]!==undefined&&v[i]!==''})});
 var max=Math.max.apply(null,tot.map(function(t){return t.t}));
 var h='<div class="scroll"><table><tr><th></th>'+S.n.map(function(n){return '<th>'+esc(n)+'</th>'}).join('')+'<th></th></tr>'+up.map(cells).join('')+line('Oben',function(t){return t.u})+line('Bonus',function(t){return t.b?'35':'noch '+(63-t.u)})+low.map(function(c,i){return cells(c,i+6)}).join('')+line('Unten',function(t){return t.l})+line('Gesamt',function(t){return t.t})+'</table></div>';
 if(done)h+='<div class="msg">🏆 '+S.n.filter(function(_,p){return tot[p].t===max}).map(esc).join(' und ')+' mit '+max+' Punkten!</div>';
 e.innerHTML=h+'<p><small>„–“ heißt noch offen, 0 heißt gestrichen.</small></p><button data-a="new">Neuer Block</button>';
}
e.onclick=function(ev){
 var b=ev.target.closest('button');if(!b)return;
 if(b.dataset.a==='start'){var n=names($('kn').value);if(!n.length||n.length>6){var t=$('kn').value;draw('Bitte 1 bis 6 Namen eintragen.');$('kn').value=t;return}S={n:n,v:n.map(function(){return {}})}}
 else{if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Wirklich neu?';return}S=null}
 store('arcade-kniffel',S);draw();
};
e.onchange=function(ev){var d=ev.target.dataset;if(!d.p)return;S.v[d.p][d.i]=ev.target.value;store('arcade-kniffel',S);var x=e.querySelector('.scroll').scrollLeft,y=scrollY;draw();e.querySelector('.scroll').scrollLeft=x;scrollTo({top:y,behavior:'instant'})};
draw();
})();
