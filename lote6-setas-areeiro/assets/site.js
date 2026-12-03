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
var g=document.getElementById('gallery');if(!g)return;var n=+g.dataset.n||0;var ok=[];for(var i=1;i<=n;i++)ok[i]='photos/'+i+'.jpg';fin();
function fin(){var list=ok.filter(Boolean);if(!list.length){g.classList.add('empty');return}
var m=document.getElementById('main-photo'),th=document.getElementById('thumbs'),cur=0,ims=[];
var w=document.createElement('div');w.className='mainwrap';m.parentNode.insertBefore(w,m);w.appendChild(m);
function show(k){cur=(k+list.length)%list.length;m.src=list[cur];ims.forEach(function(x,i){x.className=i===cur?'on':''});if(cnt)cnt.textContent=(cur+1)+' / '+list.length;if(ims[cur]&&ims[cur].scrollIntoView)th.scrollLeft=ims[cur].offsetLeft-th.clientWidth/2+50}
list.forEach(function(s,k){var im=document.createElement('img');im.src=s;im.loading='lazy';im.onclick=function(){show(k)};th.appendChild(im);ims.push(im)});
var cnt=null;if(list.length>1){var p=document.createElement('button'),n=document.createElement('button');p.className='nav prev';n.className='nav next';p.innerHTML='&#8249;';n.innerHTML='&#8250;';p.setAttribute('aria-label','Previous photo');n.setAttribute('aria-label','Next photo');p.onclick=function(){show(cur-1)};n.onclick=function(){show(cur+1)};w.appendChild(p);w.appendChild(n);cnt=document.createElement('span');cnt.className='count';w.appendChild(cnt);
document.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
var x0=null;m.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});m.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)show(dx<0?cur+1:cur-1);x0=null})}
else th.style.display='none';
show(0)}
})();