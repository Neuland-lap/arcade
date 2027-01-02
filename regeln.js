// Kurze Erklärung zu jedem Spiel zum Aufklappen
(function(){
var R={
phase10:['2 bis 6 Personen',['Jeder muss 10 Phasen der Reihe nach schaffen, zum Beispiel 2 Drillinge.','Wer alle Karten los ist, beendet die Runde.','Die anderen tippen ihre Restkarten ein. Das sind Minuspunkte.','Wer die 10. Phase schafft, beendet das Spiel. Bei mehreren gewinnen die wenigsten Punkte.']],
kniffel:['1 bis 6 Personen',['Pro Zug darfst du bis zu 3 Mal würfeln und Würfel liegen lassen.','Danach trägst du genau ein Feld ein oder streichst eins mit 0.','Oben ab 63 Punkten gibt es 35 Bonus.','Sind alle 13 Felder voll, gewinnt die höchste Summe.']],
wizard:['3 bis 6 Personen',['In Runde 1 bekommt jeder 1 Karte, in Runde 2 zwei und so weiter.','Vor dem Spielen sagt jeder an, wie viele Stiche er macht.','Richtig: 20 Punkte plus 10 pro Stich. Falsch: minus 10 pro Stich daneben.','Zauberer sind die höchsten Karten, Narren die niedrigsten.']],
skyjo:['2 bis 8 Personen',['Jeder hat 12 verdeckte Karten und deckt 2 auf. Ziel: wenig Punkte.','Nimm die offene Karte oder zieh eine und tausch sie ein. Eine gezogene darfst du auch ablegen und dafür eine Karte aufdecken.','Drei gleiche Zahlen in einer Spalte kommen weg.','Hat jemand alles offen, sind die anderen noch einmal dran.','Wer beendet, muss allein die wenigsten Punkte haben, sonst zählen seine Pluspunkte doppelt.','Ab 100 Punkten ist Schluss. Die wenigsten gewinnen.']],
block:['Für jedes andere Spiel',['Namen eintragen und nach jeder Runde die Punkte eintippen.','Wenn wenige Punkte gewinnen, setz oben den Haken.']],
impostor:['Ab 3 Personen',['Das Handy geht rum. Alle sehen dasselbe Wort, nur der Impostor nicht.','Jeder sagt ein Wort, das dazu passt. Nicht zu deutlich!','Dann stimmt ihr ab, wer der Impostor ist, und löst auf.']],
bombe:['Ab 2 Personen',['Nenn etwas zur Kategorie und gib das Handy weiter.','Die Bombe knallt nach 15 bis 45 Sekunden.','Wer das Handy beim Knall hat, verliert.']],
duell:['2 Personen, ein Handy',['Legt das Handy zwischen euch.','Wird es grün, tippt so schnell wie möglich auf dein Feld.','Wer zu früh tippt, schenkt dem anderen den Punkt.','Wer zuerst 5 Punkte hat, gewinnt.']],
verboten:['Ab 2 Personen',['Eine Person erklärt den großen Begriff, die anderen raten.','Die 4 Wörter darunter sind tabu.','Erraten gibt +1, Tabu gesagt gibt -1. Du hast 60 Sekunden.']],
eher:['Ab 2 Personen',['Lest die Frage vor.','Auf drei zeigen alle auf eine Person.','Tippt den Namen mit den meisten Fingern an. Die Statistik zählt mit.']],
slf:['1 bis 8 Personen',['Wählt Themen, Anzahl der Kategorien und die Zeit.','Ein Buchstabe wird gelost. Zu jeder Kategorie braucht ihr ein Wort damit.','Nur Punkte: Ihr schreibt eure Wörter auf Papier. Das Handy lost den Buchstaben, ihr tippt nur die Punkte ein.','Wörter + Punkte: Ohne Papier. Das Handy geht reihum, jeder tippt seine Wörter verdeckt ein und die Punkte rechnen sich selbst. Ohne Zeitwahl gibt es kein Zeitlimit.','5 Punkte für doppelte Wörter, 10 für einmalige, 20 wenn nur du eins hast.']]
};
var seite=location.pathname.split('/').pop().replace('.html',''),k=seite==='party'?new URLSearchParams(location.search).get('g'):seite,r=R[k];
var h=document.querySelector('.view h2');
if(!r||!h)return;
var d=document.createElement('details');
d.style.cssText='width:100%;max-width:520px;background:#fff;color:#1d1640;border-radius:16px;padding:12px 16px';
d.innerHTML='<summary style="font-weight:700;cursor:pointer">❓ So geht’s · '+r[0]+'</summary><ol style="padding-left:20px;margin:10px 0 0;line-height:1.5">'+r[1].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol>';
h.after(d);
// beim Duell braucht das Spielfeld den ganzen Platz
if(k==='duell')document.getElementById('s').addEventListener('click',function(){d.remove()});
})();
