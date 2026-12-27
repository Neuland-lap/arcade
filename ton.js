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
 tick:function(){p(900,0,.06,'square',.1)},
 bumm:function(){p(90,0,.9,'sawtooth',.5);p(55,0,1.1,'square',.4)},
 gruen:function(){p(880,0,.18,'square')},
 falsch:function(){p(180,0,.35,'sawtooth')},
 ende:function(){p(440,0,.25);p(330,.25,.5)},
 sieg:function(){[523,659,784].forEach(function(f,i){p(f,i*.14,.2,'triangle',.3)});p(1047,.42,.6,'triangle',.3)}
};
window.ton=function(n){if(aus||!c)return;T[n]()};
var b=document.createElement('button');b.type='button';
b.style.cssText='position:fixed;top:calc(env(safe-area-inset-top,0px) + 14px);right:14px;z-index:40;width:44px;height:44px;padding:0;border-radius:50%';
function mal(){b.textContent=aus?'🔇':'🔊';b.setAttribute('aria-label',aus?'Ton einschalten':'Ton ausschalten')}
b.onclick=function(e){e.stopPropagation();aus=!aus;try{localStorage.setItem('arcade-ton',aus?'aus':'an')}catch(x){}mal();art();start();if(!aus)window.ton('gruen')};
mal();document.body.appendChild(b);
})();
