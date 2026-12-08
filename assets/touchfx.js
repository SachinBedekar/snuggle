(function(){
  var mq=function(q){return window.matchMedia&&matchMedia(q).matches};
  var calm=mq('(prefers-reduced-motion:reduce)'),coarse=mq('(hover:none)')||mq('(pointer:coarse)');
  if(calm)return;
  // 3D tilt on more elements: hover on desktop, scroll-driven on touch screens
  var extra=document.querySelectorAll('.next3 a,.sig a,.wimg,.pp,.arch,.blob,.rel a,.tub,.col3 article,.duo article,.stage,.cat figure,.tour a');
  Array.prototype.forEach.call(extra,function(el){
    if(el.hasAttribute('data-tilt'))return;el.setAttribute('data-tilt','2');if(coarse)return;
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      el.style.setProperty('--ty',((x-.5)*12)+'deg');el.style.setProperty('--tx',((.5-y)*10)+'deg');el.style.setProperty('--gx',x*100+'%');el.style.setProperty('--gy',y*100+'%');el.style.setProperty('--go','1')});
    el.addEventListener('pointerleave',function(){['--tx','--ty','--go'].forEach(function(k){el.style.removeProperty(k)})})});
  if(coarse){
    var T=document.querySelectorAll('[data-tilt]'),tk=false;
    var st=document.getElementById('stack');var upd=function(){tk=false;var vh=window.innerHeight;if(st){var sr=st.getBoundingClientRect(),sp=Math.max(-1,Math.min(1,((sr.top+sr.height/2)/vh-.5)*2));st.style.setProperty('--ry',(-9+sp*12)+'deg');st.style.setProperty('--rx',(2-sp*7)+'deg')}for(var i=0;i<T.length;i++){var el=T[i],r=el.getBoundingClientRect();if(r.bottom<-40||r.top>vh+40)continue;
      var p=Math.max(-1,Math.min(1,((r.top+r.height/2)/vh-.5)*2));
      el.style.setProperty('--tx',(p*10)+'deg');el.style.setProperty('--ty',(Math.sin(p*3.1416)*-8)+'deg');
      el.style.setProperty('--gx',(50+p*35)+'%');el.style.setProperty('--gy',(50-p*45)+'%');el.style.setProperty('--go',String(Math.max(0,.75-Math.abs(p)*.9)))}};
    window.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});upd();
    // paw prints follow the finger
    var lx=0,ly=0,sd=1;
    var paw=function(x,y,a){var el=document.createElement('div');el.className='pawp';el.style.left=x+'px';el.style.top=y+'px';el.style.width=el.style.height='22px';el.style.transform='rotate('+a+'deg)';document.body.appendChild(el);setTimeout(function(){el.remove()},1150)};
    window.addEventListener('touchstart',function(e){var t=e.touches[0];if(!t)return;lx=t.clientX;ly=t.clientY;paw(lx,ly-26,0)},{passive:true});
    window.addEventListener('touchmove',function(e){var t=e.touches[0];if(!t)return;var dx=t.clientX-lx,dy=t.clientY-ly,d=Math.sqrt(dx*dx+dy*dy);if(d<55)return;
      paw(t.clientX-dy/d*11*sd,t.clientY+dx/d*11*sd-26,Math.atan2(dy,dx)*57.3+90);sd=-sd;lx=t.clientX;ly=t.clientY},{passive:true});
  }
})();
