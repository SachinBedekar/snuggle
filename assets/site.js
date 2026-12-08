(function(){
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!calm){var px0=0,py0=0,side=1;addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var dx=e.clientX-px0,dy=e.clientY-py0,d=Math.sqrt(dx*dx+dy*dy);if(d<70)return;
    var el=document.createElement('div');el.className='pawp';el.style.left=(e.clientX-dy/d*9*side)+'px';el.style.top=(e.clientY+dx/d*9*side+16)+'px';el.style.transform='rotate('+(Math.atan2(dy,dx)*57.3+90)+'deg)';
    document.body.appendChild(el);setTimeout(function(){el.remove()},1150);side=-side;px0=e.clientX;py0=e.clientY})}
  var dog=document.getElementById('runDog'),fill=document.getElementById('runFill'),lastY=0,t=0,tick=false;
  function onScroll(){tick=false;var y=window.scrollY||0,max=document.documentElement.scrollHeight-innerHeight,p=max>0?Math.max(0,Math.min(1,y/max)):0;
    dog.style.left='calc('+(p*100)+'% - '+(p*46)+'px)';fill.style.width='calc('+(p*100)+'% - '+(p*30)+'px)';
    if(y!==lastY){dog.classList.toggle('back',y<lastY);dog.classList.add('run');clearTimeout(t);t=setTimeout(function(){dog.classList.remove('run')},160);lastY=y}}
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
  var dd=document.querySelector('.nav details');if(dd)document.addEventListener('click',function(e){if(!dd.contains(e.target))dd.removeAttribute('open')});
  if(!calm&&window.IntersectionObserver){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});
    Array.prototype.forEach.call(document.querySelectorAll('.head,.why4>div,.flow li,.rel a,.faq details,.inc .items li,.band .wrap'),function(el){if(el.getBoundingClientRect().top>innerHeight){el.classList.add('rv');io.observe(el)}})}
})();
