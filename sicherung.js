// Spielstände, Namen, Bestenliste und Verlauf sichern und wiederherstellen
(function(){
var box=document.getElementById('sich');if(!box)return;
function $(s){return box.querySelector(s)}
box.innerHTML='<p>Sichert Spielstände, Namen, Bestenliste und Verlauf als Datei.</p><button type="button" class="main" id="sa">💾 Sicherung speichern</button><button type="button" id="sl" style="margin-top:8px;width:100%">📂 Sicherung laden</button><input type="file" id="sf" accept=".json,application/json" hidden><div id="sm" aria-live="polite" style="margin-top:8px;font-weight:700"></div>';
function msg(t){$('#sm').textContent=t}
function gut(k){return /^arcade-[a-z0-9-]+$/.test(k)&&k.indexOf('arcade-offline')!==0&&k!=='arcade-gesehen'}
$('#sa').onclick=function(){
 var d={};try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(gut(k))d[k]=localStorage.getItem(k)}}catch(e){msg('Der Speicher ist hier gesperrt.');return}
 if(!Object.keys(d).length){msg('Es gibt noch nichts zu sichern.');return}
 var name='Arcade-Sicherung-'+new Date().toISOString().slice(0,10)+'.json',text=JSON.stringify({app:'neuland-arcade',daten:d});
 var f=window.File?new File([text],name,{type:'application/json'}):null;
 function laden(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download=name;document.body.appendChild(a);a.click();a.remove();msg('✅ Gespeichert. Prüf, ob die Datei in „Dateien“ liegt.')}
 if(f&&navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).then(function(){msg('✅ Geteilt. Prüf, ob die Datei in „Dateien“ liegt.')}).catch(function(e){if(e.name==='AbortError')msg('Abgebrochen, es wurde nichts gesichert.');else laden()});
 else laden();
};
$('#sl').onclick=function(){$('#sf').value='';$('#sf').click()};
$('#sf').onchange=function(){
 var f=this.files[0];if(!f)return;var r=new FileReader();
 r.onload=function(){
  var d;try{var o=JSON.parse(r.result);if(o.app!=='neuland-arcade')throw 0;d=o.daten}catch(e){msg('❌ Das ist keine Arcade-Sicherung.');return}
  try{Object.keys(d).forEach(function(k){
    if(!gut(k)||typeof d[k]!=='string')return;var neu=d[k];
    if(k==='arcade-verlauf'){var alt=JSON.parse(localStorage.getItem(k)||'[]'),ids={},l=JSON.parse(neu);l.forEach(function(x){ids[x.id]=1});neu=JSON.stringify(l.concat(alt.filter(function(x){return !ids[x.id]})).sort(function(a,b){return b.t-a.t}))}
    localStorage.setItem(k,neu)});
   location.reload()}catch(e){msg('❌ Laden hat nicht geklappt.')}
 };
 r.readAsText(f);
};
})();
