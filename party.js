(function(){
var e=$('p'),g=new URLSearchParams(location.search).get('g'),t;
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,x=a[i];a[i]=a[j];a[j]=x}return a}
function any(a){return a[Math.random()*a.length|0]}
function show(h){e.innerHTML=h}
function btn(id,text,cls){return '<button id="'+id+'" class="'+(cls||'main')+'">'+text+'</button>'}
function on(id,f){$(id).onclick=function(ev){ev.stopPropagation();f()}}
var T={impostor:'🕵️ Impostor',bombe:'💣 Wortbombe',duell:'⚡ Reaktionsduell',verboten:'🙊 Verbotene Wörter',eher:'🤔 Wer würde eher?'};
if(!T[g]){$('titel').textContent='🎉 Party';show(Object.keys(T).map(function(k){return '<a class="go tile" href="party.html?g='+k+'">'+T[k]+'</a>'}).join('')+'<a class="go tile" href="slf.html">🌍 Stadt Land Fluss</a>');return}
$('titel').textContent=T[g];$('zurueck').href='party.html';$('zurueck').textContent='‹ Party';

var W={Schule:'Tafel,Hausaufgabe,Pausenhof,Zeugnis,Turnhalle,Klassenfahrt,Lineal,Vertretung',Tiere:'Pinguin,Giraffe,Hai,Igel,Elefant,Eule,Känguru,Delfin',Essen:'Pizza,Döner,Pfannkuchen,Sushi,Popcorn,Spaghetti,Eis,Brezel',Orte:'Freibad,Kino,Flughafen,Zoo,Bäckerei,Bahnhof,Zeltplatz,Bibliothek'};
function impostor(){
 show('<p><b>Wer spielt mit?</b> Mindestens 3, ein Name pro Zeile.</p><textarea></textarea><button id="s" class="main" data-a="start">Los</button><p id="m" class="msg"></p>');
 $('s').onclick=function(){
  var n=names(e.querySelector('textarea').value);if(n.length<3){$('m').textContent='Bitte mindestens 3 Namen.';return}
  var k=any(Object.keys(W)),wort=any(W[k].split(',')),boese=any(n),i=0;
  function geben(){
   if(i===n.length){show('<p class="big">Redet!</p><p>'+esc(any(n))+' fängt an. Jeder sagt ein Wort, das passt. Dann stimmt ihr ab.</p>'+btn('a','Auflösen'));on('a',function(){show('<p>Impostor war</p><p class="big">'+esc(boese)+'</p><p>Das Wort: <b>'+wort+'</b></p>'+btn('n','Nochmal'));on('n',impostor)});return}
   show('<p>Gib das Handy an</p><p class="big">'+esc(n[i])+'</p>'+btn('z','Nur ich schaue: Zeigen'));
   on('z',function(){show('<p>Thema: '+k+'</p><p class="big">'+(n[i]===boese?'Du bist der Impostor 🤫':wort)+'</p>'+btn('v','Verstecken und weiter'));on('v',function(){i++;geben()})});
  }
  geben();
 };
}
var KAT=['Tiere mit 4 Beinen','Obstsorten','Länder in Europa','Automarken','Dinge im Klassenzimmer','Vornamen mit M','Sportarten','Dinge, die rund sind','Pizzabeläge','Berufe','Dinge am Strand','Farben','Städte in Deutschland','Sachen im Kühlschrank','Instrumente'];
function bombe(){
 show('<p>Nenn etwas zur Kategorie und gib das Handy weiter. Wer es beim Knall hat, verliert.</p>'+btn('s','Bombe zünden'));
 on('s',function(){
  show('<p class="big">'+any(KAT)+'</p><div class="bombe">💣</div>');
  var tk=setInterval(function(){window.ton&&ton('tick')},1000);
   t=setTimeout(function(){clearInterval(tk);window.ton&&ton('bumm');show('<div class="boom">💥</div><p class="big">BUMM!</p>'+btn('n','Neue Runde'));on('n',bombe)},15000+Math.random()*30000);
 });
}
function duell(){
 var p=[0,0],gruen=false,offen=false;
 show('<button class="feld" id="f1"></button><button id="s" class="main">Start</button><button class="feld" id="f0"></button>');
 function text(a,b){$('f0').textContent=a+' · '+p[0];$('f1').textContent=b+' · '+p[1]}
 text('Spieler 1','Spieler 2');
 function runde(){offen=true;gruen=false;$('s').hidden=true;e.classList.remove('gruen');text('Warten …','Warten …');t=setTimeout(function(){gruen=true;window.ton&&ton('gruen');e.classList.add('gruen');text('JETZT!','JETZT!')},2000+Math.random()*3000)}
 [0,1].forEach(function(i){$('f'+i).onpointerdown=function(){
  if(!offen)return;offen=false;clearTimeout(t);var w=gruen?i:1-i;p[w]++;if(window.ton)ton(gruen?'gut':'falsch');
  text(w===0?'Punkt! ✅':(gruen?'Zu langsam':'Zu früh ❌'),w===1?'Punkt! ✅':(gruen?'Zu langsam':'Zu früh ❌'));
  $('s').hidden=false;$('s').textContent=p[w]===5?'Spieler '+(w+1)+' gewinnt! Neu':'Weiter';
  if(p[w]===5){$('s').onclick=duell;feiern('Spieler '+(w+1),2000)}
 }});
 $('s').onclick=runde;
}
var V='Schule:Lehrer,lernen,Klasse,Unterricht;Pizza:Italien,Käse,Ofen,Teig;Handy:telefonieren,App,Bildschirm,Smartphone;Sommer:warm,Sonne,Ferien,Jahreszeit;Hund:bellen,Tier,Gassi,Knochen;Fußball:Tor,Ball,Mannschaft,Stadion;Geburtstag:Kuchen,Geschenk,Feier,Alter;Zahnarzt:Zahn,bohren,Praxis,Mund;Schnee:weiß,Winter,kalt,Flocke;Buch:lesen,Seiten,Autor,Geschichte;Fahrrad:Räder,treten,Lenker,fahren;Minecraft:Blöcke,Creeper,bauen,Spiel;Banane:gelb,Frucht,Affe,krumm;Flugzeug:fliegen,Pilot,Flügel,Urlaub;Wecker:aufstehen,klingeln,Morgen,Uhr;Feuerwehr:Brand,löschen,rot,Wasser';
function verboten(){
 var K=mix(V.split(';')),i=0,n=0;
 show('<p>Erklär den großen Begriff. Die vier Wörter darunter sind tabu. 60 Sekunden.</p>'+btn('s','Start'));
 on('s',function(){
  var ende=Date.now()+60000;
  show('<p id="z" class="msg"></p><div id="k"></div>'+btn('r','✅ Erraten')+btn('x','❌ Tabu gesagt','main rot')+btn('w','Überspringen','main grau'));
  function karte(){var c=K[i%K.length].split(':');$('k').innerHTML='<p class="big">'+c[0]+'</p><p class="tabu">'+c[1].split(',').join('<br>')+'</p>'}
  var alt=0;function tick(){var r=Math.ceil((ende-Date.now())/1000);if(r>0){if(r<=10&&r!==alt){alt=r;window.ton&&ton('tick')}$('z').textContent='⏱ '+r+' s · '+n+' Punkte';return}clearInterval(t);window.ton&&ton('ende');show('<p class="big">Zeit um!</p><p class="msg">'+n+' Punkte</p>'+btn('n','Nächste Person'));on('n',verboten)}
  function weiter(d){n+=d;i++;karte();tick()}
  on('r',function(){weiter(1)});on('x',function(){weiter(-1)});on('w',function(){weiter(0)});
  karte();t=setInterval(tick,250);tick();
 });
}
var Q=mix('im Lotto gewinnen und es vergessen;den Bus verpassen;berühmt werden;bei einem Horrorfilm schreien;eine Woche ohne Handy schaffen;im Unterricht einschlafen;ein Haustier heimlich mitbringen;Bürgermeister werden;sich im Supermarkt verlaufen;eine eigene Firma gründen;nachts den Kühlschrank plündern;auf den Mond fliegen;beim Lachen nicht mehr aufhören;den Geburtstag eines Freundes vergessen;eine Zombie-Apokalypse überleben;ein Video drehen, das alle sehen;den Haustürschlüssel verlieren;als Erstes zu spät kommen;mit einem Fremden ein langes Gespräch anfangen;beim Kochen die Küche verwüsten'.split(';')),qi=0;
function eher(){
 var S=load('arcade-eher');
 if(!S){
  show('<p><b>Wer ist dabei?</b> Mindestens 2, ein Name pro Zeile.</p><textarea></textarea><button id="s" class="main" data-a="start">Los</button><p id="m" class="msg"></p>');
  $('s').onclick=function(){var n=names(e.querySelector('textarea').value).filter(function(x,i,a){return a.indexOf(x)===i});if(n.length<2){$('m').textContent='Bitte mindestens 2 Namen.';return}store('arcade-eher',{n:n,h:[]});eher()};
  return;
 }
 var frage=Q[qi%Q.length],z=S.n.map(function(n){return S.h.filter(function(x){return x===n}).length}),max=Math.max.apply(null,z);
 var reihe=S.n.map(function(n,i){return [n,z[i]]}).sort(function(a,b){return b[1]-a[1]});
 show('<p>Auf drei zeigen alle auf eine Person. Dann den Namen antippen.</p><p class="big">Wer würde eher '+frage+'?</p>'+
  S.n.map(function(n,i){return '<button class="wahl" data-i="'+i+'" style="margin:4px;padding:12px 18px">'+esc(n)+'</button>'}).join('')+
  btn('n','Überspringen','main grau')+'<h3>📊 Statistik · '+S.h.length+(S.h.length===1?' Frage':' Fragen')+'</h3>'+
  reihe.map(function(r){return '<div style="text-align:left;margin:8px 0">'+(r[1]&&r[1]===max?'👑 ':'')+esc(r[0])+' <b style="float:right">'+r[1]+'×</b><div style="height:10px;border-radius:9px;background:#ff4fd8;width:'+(max?Math.max(3,100*r[1]/max):3)+'%"></div></div>'}).join('')+
  btn('u','Letzte Stimme zurück','main grau')+btn('neu','Neue Runde','main rot'));
 [].forEach.call(e.querySelectorAll('.wahl'),function(b){b.onclick=function(ev){ev.stopPropagation();S.h.push(S.n[+b.dataset.i]);store('arcade-eher',S);qi++;eher()}});
 on('n',function(){qi++;eher()});
 on('u',function(){S.h.pop();store('arcade-eher',S);eher()});
 $('neu').onclick=function(ev){ev.stopPropagation();if(!this.dataset.sure){this.dataset.sure=1;this.textContent='Statistik wirklich löschen?';return}store('arcade-eher',null);eher()};
}
({impostor:impostor,bombe:bombe,duell:duell,verboten:verboten,eher:eher})[g]();
})();
