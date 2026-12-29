// „Neu in der Arcade“: zeigt alles, was man noch nicht gesehen hat
(function(){
var NEU=[
 [1,'Spiele',['⚡ Reaktionsduell: Siegeranimation bleibt 2 Sekunden stehen','❓ „So geht’s“ bei jedem Spiel','🃏 Phase 10 mit Kacheln']],
 [2,'Mehr Komfort',['🟦 Skyjo-Punkteblock','🔊 Töne, abschaltbar','📴 Offline spielen','💡 Bildschirm bleibt an','↪ Runde wiederholen','🙋 Wer fängt an?','ℹ️ Anleitung für den Home-Bildschirm']],
 [3,'Sichern und neues Symbol',['💾 Sicherung für Spielstände und Bestenliste','🎮 Neues App-Symbol','🆕 Diese Übersicht']]
];
var KEY='arcade-gesehen',letzte=NEU[NEU.length-1][0],gesehen=0,hatDaten=false;
try{gesehen=+localStorage.getItem(KEY)||0;
 for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k.indexOf('arcade-')===0&&k!==KEY)hatDaten=true}}catch(e){return}
function merken(){try{localStorage.setItem(KEY,letzte)}catch(e){}}
var app=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
if(gesehen>=letzte)return;
if(!gesehen&&!hatDaten&&!app){merken();return}
var h=NEU.filter(function(n){return n[0]>gesehen}).reverse().map(function(n){return '<h3>'+n[1]+'</h3><ul>'+n[2].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'}).join('');
var d=document.createElement('div');d.id='neu';d.setAttribute('role','dialog');d.setAttribute('aria-label','Neu in der Arcade');
d.style.cssText='position:fixed;inset:0;z-index:70;background:rgba(20,8,55,.92);overflow:auto;padding:calc(env(safe-area-inset-top,0px) + 24px) 16px 24px';
d.innerHTML='<div class="card" style="margin:0 auto"><h2>🆕 Neu in der Arcade</h2>'+h+
'<h3>📲 Du willst das neue Symbol?</h3><p><b>Erst sichern!</b> Beim Löschen der Web-App können Spielstände verloren gehen.</p><ol><li>Sicherung speichern und in „Dateien“ nachsehen.</li><li>Altes Symbol löschen.</li><li>Arcade in Safari öffnen, <b>Teilen</b> → <b>Zum Home-Bildschirm</b>.</li><li>Neues Symbol öffnen und unten <b>Sicherung laden</b>.</li></ol>'+
'<button type="button" class="main" id="neusich">💾 Zur Sicherung</button><button type="button" id="neuzu" style="margin-top:8px;width:100%">Alles gesehen</button></div>';
document.body.appendChild(d);
function zu(){merken();d.remove()}
d.querySelector('#neuzu').onclick=zu;
d.querySelector('#neusich').onclick=function(){zu();document.getElementById('sich').scrollIntoView({behavior:'smooth',block:'center'})};
})();
