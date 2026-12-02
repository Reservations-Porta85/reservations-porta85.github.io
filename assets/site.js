(function(){
var S=window.SITE||{};var de=document.documentElement;
function setLang(l){de.setAttribute('data-lang',l);try{localStorage.setItem('lang',l)}catch(e){}document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.l===l)})}
var l='en';try{l=localStorage.getItem('lang')||((navigator.language||'').slice(0,2)==='pt'?'pt':'en')}catch(e){}setLang(l);
document.querySelectorAll('.lang button').forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});
document.querySelectorAll('[data-company]').forEach(function(e){if(S.company)e.textContent=S.company});
if(S.showPrice===false){document.querySelectorAll('.pricebox').forEach(function(e){e.style.display='none'})}
var t=document.title.split(' | ')[0];
var em=document.getElementById('c-mail'),wa=document.getElementById('c-wa');
if(em&&S.email){em.href='mailto:'+S.email+'?subject='+encodeURIComponent('Enquiry: '+t);em.style.display='block'}
if(wa&&S.whatsapp){wa.href='https://wa.me/'+S.whatsapp+'?text='+encodeURIComponent('Hello, I am interested in: '+t);wa.style.display='block'}
var g=document.getElementById('gallery');if(!g)return;var ok=[],done=0,max=20;
for(var i=1;i<=max;i++)(function(i){var im=new Image();im.onload=function(){ok[i]='photos/'+i+'.jpg';fin()};im.onerror=fin;im.src='photos/'+i+'.jpg'})(i);
function fin(){if(++done<max)return;var list=ok.filter(Boolean);if(!list.length){g.classList.add('empty');return}
var m=document.getElementById('main-photo'),th=document.getElementById('thumbs');m.src=list[0];
list.forEach(function(s,k){var im=document.createElement('img');im.src=s;if(!k)im.className='on';im.onclick=function(){m.src=s;th.querySelectorAll('img').forEach(function(x){x.classList.remove('on')});im.className='on'};th.appendChild(im)});if(list.length<2)th.style.display='none'}
})();