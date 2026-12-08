(function(){
  var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  var vids=[].slice.call(document.querySelectorAll('.rc video'));
  function play(v){var p=v.play();if(p&&p.catch)p.catch(function(){});}
  if('IntersectionObserver' in window&&!RM){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting&&e.intersectionRatio>.55){if(v.preload==='none')v.preload='auto';play(v)}else v.pause()})},{threshold:[0,.55,1]});
    vids.forEach(function(v){io.observe(v)});
  }
  vids.forEach(function(v){var c=v.closest('.rc');v.addEventListener('play',function(){c.classList.add('playing')});v.addEventListener('pause',function(){c.classList.remove('playing')});});
  // lightbox
  var lb=document.createElement('div');lb.className='rlb';lb.setAttribute('role','dialog');lb.setAttribute('aria-label','Media viewer');lb.innerHTML='<button type="button" aria-label="Close">✕</button><div class="m"></div><p></p>';document.body.appendChild(lb);
  var M=lb.querySelector('.m'),P=lb.querySelector('p');
  function close(){lb.classList.remove('open');M.innerHTML='';document.documentElement.style.overflow='';}
  lb.querySelector('button').onclick=close;lb.addEventListener('click',function(e){if(e.target===lb)close()});document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  function open(el,cap){M.innerHTML='';M.appendChild(el);P.textContent=cap||'';lb.classList.add('open');document.documentElement.style.overflow='hidden';}
  document.addEventListener('click',function(e){
    var c=e.target.closest('.rc');if(c){var s=c.querySelector('source').getAttribute('src');var v=document.createElement('video');v.src=s;v.controls=true;v.autoplay=true;v.loop=true;v.muted=true;v.playsInline=true;var cv=c.querySelector('video');if(cv)cv.pause();open(v,c.querySelector('figcaption').textContent);return}
    var f=e.target.closest('.pgrid figure');if(f){var i=new Image();i.src=f.querySelector('img').src;i.alt=f.querySelector('img').alt;open(i,f.querySelector('figcaption')?f.querySelector('figcaption').textContent:'')}
  });
  [].slice.call(document.querySelectorAll('.rsec')).forEach(function(s){var r=s.querySelector('.reel'),b=s.querySelectorAll('.rnav button');if(b.length===2){b[0].onclick=function(){r.scrollBy({left:-r.clientWidth*.8,behavior:'smooth'})};b[1].onclick=function(){r.scrollBy({left:r.clientWidth*.8,behavior:'smooth'})}}});
})();
