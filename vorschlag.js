// Spiel-Vorschläge: gehen über Web3Forms per E-Mail raus
(function(){
var $=function(i){return document.getElementById(i)};
$('send').onclick=function(){
 var b=this,st=$('st'),name=$('sn').value.trim(),txt=$('st2').value.trim(),log=[],now=Date.now();
 if(!name){st.textContent='Wie heißt das Spiel?';return}
 try{log=JSON.parse(localStorage.getItem('arcade-vorschlag')||'[]').filter(function(x){return now-x<86400000})}catch(e){}
 if(log.length>=3){st.textContent='Heute hast du schon dreimal etwas geschickt. Versuch es morgen wieder.';return}
 b.disabled=true;st.textContent='Wird gesendet …';
 fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
  body:JSON.stringify({access_key:'07740f5a-370c-4ecb-8bb3-c4585332b09d',subject:'Spiel-Vorschlag: '+name,from_name:'Neuland Arcade',message:name+'\n\n'+txt,botcheck:$('bot').checked})
 }).then(function(r){return r.json()}).then(function(d){
  if(!d||!d.success)throw 0;
  log.push(now);try{localStorage.setItem('arcade-vorschlag',JSON.stringify(log))}catch(e){}
  $('sn').value=$('st2').value='';st.textContent='Danke! Dein Vorschlag ist angekommen.';
 }).catch(function(){st.textContent='Das hat nicht geklappt. Prüf deine Verbindung und versuch es später nochmal.'}).then(function(){b.disabled=false});
};
})();
