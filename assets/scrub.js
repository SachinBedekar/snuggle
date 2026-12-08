(function(){
  // Rinse the foam
  (function(){var sc=document.getElementById('scrubCv'),x=sc.getContext('2d'),pctEl=document.getElementById('scrubPct'),bar=document.getElementById('scrubBar'),hint=document.getElementById('scrubHint'),won=document.getElementById('scrubWon');
    var down=false,lx=0,ly=0,done=false,touched=false,lastM=0,W=0,H=0;
    function setP(v){pctEl.textContent=Math.round(v*100);bar.style.width=(v*100)+'%'}
    function foam(){var r=sc.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);W=r.width;H=r.height;sc.width=W*d;sc.height=H*d;x.setTransform(d,0,0,d,0,0);
      x.globalCompositeOperation='source-over';x.fillStyle='#E6F1EE';x.fillRect(0,0,W,H);
      for(var i=0;i<260;i++){var bx=Math.random()*W,by=Math.random()*H,rd=10+Math.random()*40,g=x.createRadialGradient(bx-rd*.3,by-rd*.35,rd*.08,bx,by,rd);
        g.addColorStop(0,'#fff');g.addColorStop(.72,'rgba(246,251,249,.96)');g.addColorStop(1,'rgba(176,212,205,.9)');x.fillStyle=g;x.beginPath();x.arc(bx,by,rd,0,6.3);x.fill()}
      sc.style.opacity=1;sc.style.pointerEvents='';done=false;touched=false;won.hidden=true;hint.style.opacity=1;setP(0)}
    function rub(px,py){var g=x.createRadialGradient(px,py,6,px,py,50);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');x.globalCompositeOperation='destination-out';x.fillStyle=g;x.beginPath();x.arc(px,py,50,0,6.3);x.fill()}
    function measure(){var w=sc.width,h=sc.height,dt=x.getImageData(0,0,w,h).data,st=22,c=0,t=0;for(var yy=0;yy<h;yy+=st)for(var xx=0;xx<w;xx+=st){t++;if(dt[(yy*w+xx)*4+3]<70)c++}
      var v=c/t;if(v>.62){done=true;setP(1);sc.style.opacity=0;sc.style.pointerEvents='none';won.hidden=false}else setP(v)}
    function pos(e){var r=sc.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
    sc.addEventListener('pointerdown',function(e){if(done)return;down=true;touched=true;hint.style.opacity=0;try{sc.setPointerCapture(e.pointerId)}catch(z){}var q=pos(e);lx=q[0];ly=q[1];rub(lx,ly)});
    sc.addEventListener('pointermove',function(e){if(!down||done)return;var q=pos(e),dx=q[0]-lx,dy=q[1]-ly,n=Math.max(1,Math.ceil(Math.sqrt(dx*dx+dy*dy)/12));
      for(var i=1;i<=n;i++)rub(lx+dx*i/n,ly+dy*i/n);lx=q[0];ly=q[1];var now=Date.now();if(now-lastM>250){lastM=now;measure()}});
    function up(){if(down){down=false;if(!done)measure()}}
    sc.addEventListener('pointerup',up);sc.addEventListener('pointercancel',up);
    document.getElementById('scrubReset').addEventListener('click',foam);
    addEventListener('resize',function(){if(!touched)foam()});foam();
  })();


})();
