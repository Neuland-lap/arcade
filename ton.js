// Töne ohne Sounddateien, mit Aus-Schalter
(function(){
var C=window.AudioContext||window.webkitAudioContext,c=null,aus=false;
try{aus=localStorage.getItem('arcade-ton')==='aus'}catch(e){}
if(!C)return;
function art(){try{if(navigator.audioSession)navigator.audioSession.type=aus?'auto':'playback'}catch(e){}}
function start(){if(aus)return;art();if(!c)c=new C();if(c.state!=='running'){c.resume();var s=c.createBufferSource();s.buffer=c.createBuffer(1,1,22050);s.connect(c.destination);s.start(0)}}
['touchend','click','keydown'].forEach(function(n){document.addEventListener(n,start,true)});
function p(freq,ab,dauer,art,laut){var t=c.currentTime+ab,o=c.createOscillator(),g=c.createGain();o.type=art||'sine';o.frequency.value=freq;g.gain.setValueAtTime(laut||.2,t);g.gain.exponentialRampToValueAtTime(.001,t+dauer);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dauer)}
var T={
 klick:function(){p(620,0,.05,'triangle',.15)},
 gut:function(){p(660,0,.1,'triangle',.3);p(990,.09,.2,'triangle',.3)},
 werten:function(){p(523,0,.1,'triangle',.3);p(659,.08,.1,'triangle',.3);p(784,.16,.25,'triangle',.3)},
 zurueck:function(){p(520,0,.1);p(350,.09,.16)},
 vor:function(){p(350,0,.1);p(520,.09,.16)},
 spannung:function(){for(var i=0;i<8;i++)p(140+i*12,i*.09,.08,'square',.2);p(700,.75,.4,'triangle',.3)},
 tick:function(){p(900,0,.06,'square',.1)},
 bumm:function(){p(90,0,.9,'sawtooth',.5);p(55,0,1.1,'square',.4)},
 gruen:function(){p(880,0,.18,'square')},
 falsch:function(){p(180,0,.35,'sawtooth')},
 ende:function(){p(440,0,.25);p(330,.25,.5)},
 sieg:function(){[523,659,784].forEach(function(f,i){p(f,i*.14,.2,'triangle',.3)});p(1047,.42,.6,'triangle',.3)}
};
window.ton=function(n){if(aus||!c)return;T[n]()};
var b=document.createElement('button');b.type='button';
// Ton beim Antippen, je nach Knopf
document.addEventListener('click',function(e){
 var k=e.target.closest&&e.target.closest('button');if(!k||k===b||k.disabled||k.classList.contains('feld'))return;
 var a=k.dataset.a,n='klick';
 if(a==='round'||(a==='add'&&k.dataset.j===undefined))n='werten';
 else if(a==='undo'||k.id==='u')n='zurueck';
 else if(a==='redo')n='vor';
 else if(k.id==='r'||k.classList.contains('wahl'))n='gut';
 else if(k.id==='x')n='falsch';
 else if(k.id==='a')n='spannung';
 window.ton(n);
},true);
document.addEventListener('change',function(){window.ton('klick')},true);
b.style.cssText='position:fixed;top:calc(env(safe-area-inset-top,0px) + 14px);right:14px;z-index:40;width:44px;height:44px;padding:0;border-radius:50%';
function mal(){b.textContent=aus?'🔇':'🔊';b.setAttribute('aria-label',aus?'Ton einschalten':'Ton ausschalten')}
b.onclick=function(e){e.stopPropagation();aus=!aus;try{localStorage.setItem('arcade-ton',aus?'aus':'an')}catch(x){}mal();art();start();if(!aus)window.ton('gruen')};
mal();document.body.appendChild(b);
})();
