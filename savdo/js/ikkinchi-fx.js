
/* ikkinchi-fx.js ? ambient glow particles + ripple for NOVA PULSE (Site 2) */
(() => {
  const c = document.getElementById('bgFx');
  if(!c) return;
  const ctx = c.getContext('2d');
  let W=0,H=0,DPR=1,pts=[],mouse={x:-999,y:-999};
  function resize(){
    DPR=Math.min(window.devicePixelRatio||1,2);
    W=window.innerWidth; H=window.innerHeight;
    c.width=Math.floor(W*DPR); c.height=Math.floor(H*DPR);
    ctx.setTransform(DPR,0,0,DPR,0,0);
  }
  window.addEventListener('resize', resize); resize();

  function mk(){
    const violet=Math.random()>0.45;
    return {x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.2+0.4,vx:(Math.random()-0.5)*0.28,vy:(Math.random()-0.5)*0.28,a:Math.random()*0.45+0.12,violet};
  }
  for(let i=0;i<80;i++) pts.push(mk());
  window.addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;},{passive:true});

  function frame(){
    ctx.clearRect(0,0,W,H);
    // soft ambient blobs
    const g1 = ctx.createRadialGradient(W*0.75,H*0.25,0,W*0.75,H*0.25,Math.max(W,H)*0.35);
    g1.addColorStop(0,'rgba(124,92,255,0.10)'); g1.addColorStop(1,'rgba(124,92,255,0)');
    ctx.fillStyle=g1; ctx.fillRect(0,0,W,H);
    const g2 = ctx.createRadialGradient(W*0.2,H*0.75,0,W*0.2,H*0.75,Math.max(W,H)*0.3);
    g2.addColorStop(0,'rgba(53,242,198,0.08)'); g2.addColorStop(1,'rgba(53,242,198,0)');
    ctx.fillStyle=g2; ctx.fillRect(0,0,W,H);

    for(const p of pts){
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<-10)p.x=W+10; if(p.x>W+10)p.x=-10;
      if(p.y<-10)p.y=H+10; if(p.y>H+10)p.y=-10;
      const dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.hypot(dx,dy);
      if(d<130){ p.x+=dx/d*0.7; p.y+=dy/d*0.7; }
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle = p.violet ? `rgba(124,92,255,${p.a})` : `rgba(53,242,198,${p.a})`;
      ctx.fill();
    }
    // connections
    for(let i=0;i<pts.length;i++){
      for(let j=i+1;j<pts.length;j++){
        const a=pts[i], b=pts[j];
        const dx=a.x-b.x, dy=a.y-b.y, d2=dx*dx+dy*dy;
        if(d2 < 150*150){
          const al=(1-d2/(150*150))*0.10;
          ctx.strokeStyle = a.violet ? `rgba(124,92,255,${al})` : `rgba(53,242,198,${al})`;
          ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // ripple on click
  document.addEventListener('click',(e)=>{
    const btn = e.target.closest('.nbtn, .rail-dot, .mm-link, .tg-link, .nav-link');
    if(!btn) return;
    const r=btn.getBoundingClientRect();
    const rip=document.createElement('span');
    rip.className='rip';
    const size=Math.max(r.width,r.height);
    rip.style.width=rip.style.height=size+'px';
    rip.style.left=(e.clientX-r.left-size/2)+'px';
    rip.style.top=(e.clientY-r.top-size/2)+'px';
    btn.appendChild(rip);
    rip.addEventListener('animationend',()=>rip.remove());
  });
})();
