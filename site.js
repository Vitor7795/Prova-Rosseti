(function(){
var d=document,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function $(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))}
/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
$('.reveal').forEach(function(el){io.observe(el)});
/* contadores */
function count(el){var to=parseFloat(el.dataset.to),dec=+(el.dataset.dec||0),suf=el.dataset.suffix||'',t0=null,dur=1600;
 function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/dur,1),v=to*(1-Math.pow(1-p,4));el.textContent=v.toFixed(dec).replace('.',',')+suf;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!rm)count(e.target);co.unobserve(e.target)}})},{threshold:.6});
$('[data-to]').forEach(function(el){co.observe(el)});
/* palavra rotativa */
var rot=d.getElementById('rot');
if(rot&&!rm){var w=['com a sua equipe','no atendimento','nas vendas','nos relatórios'],i=0;
 setInterval(function(){rot.classList.add('out');setTimeout(function(){i=(i+1)%w.length;rot.textContent=w[i];rot.classList.remove('out')},380)},2800)}
if(rm)return;
/* tilt 3D */
$('.tilt').forEach(function(el){var g=el.querySelector('.glare');
 el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  el.style.transform='perspective(1000px) rotateY('+((x-.5)*14)+'deg) rotateX('+((.5-y)*14)+'deg) scale3d(1.02,1.02,1.02)';
  if(g){g.style.setProperty('--gx',x*100+'%');g.style.setProperty('--gy',y*100+'%')}});
 el.addEventListener('mouseleave',function(){el.style.transform=''})});
/* spotlight */
$('.spot').forEach(function(el){el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',e.clientX-r.left+'px');el.style.setProperty('--my',e.clientY-r.top+'px')})});
/* botões magnéticos */
$('[data-magnetic]').forEach(function(el){el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect();el.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.3)+'px)'});el.addEventListener('mouseleave',function(){el.style.transform=''})});
/* scroll: progresso, parallax, nav ativa */
var bar=d.getElementById('progress'),px=$('.parallax'),links=$('nav a[href^="#"]'),secs=links.map(function(a){return d.querySelector(a.getAttribute('href'))}),tick=false;
function on(){tick=false;var h=d.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?scrollY/h:0)+')';
 px.forEach(function(el){var r=el.parentNode.getBoundingClientRect();el.style.transform='translateY('+((r.top+r.height/2-innerHeight/2)*-.08)+'px) scale(1.15)'});
 var cur=-1;secs.forEach(function(s,k){if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=k});links.forEach(function(a,k){a.classList.toggle('active',k===cur)})}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(on)}},{passive:true});on();
})();
