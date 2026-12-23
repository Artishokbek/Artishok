
/* birinchi-fx.js ? particles + ripple FX for VEKTOR (Site 1) */
(() => {
  const c = document.getElementById('fxCanvas');
  if(!c) return;
  const ctx = c.getContext('2d');
  let W=0,H=0,DPR=1,particles=[],mouse={x:-999,y:-999};
  function resize(){
    DPR = Math.min(window.devicePixelRatio||1, 2);
    W = window.innerWidth; H = window.innerHeight;
    c.width = Math.floor(W*DPR); c.height = Math.floor(H*DPR);
    ctx.setTransform(DPR,0,0,DPR,0,0);
  }
  window.addEventListener('resize', resize);
  resize();

  function mkParticle(){
    return {
      x: Math.random()*W,
      y: Math.random()*H,
      r: Math.random()*1.8 + 0.3,
      vx: (Math.random()-0.5)*0.25,
      vy: (Math.random()-0.5)*0.25,
      a: Math.random()*0.5 + 0.15,
      lime: Math.random() > 0.5
    };
  }
  for(let i=0;i<70;i++) particles.push(mkParticle());
  window.addEventListener('pointermove', e=>{ mouse.x=e.clientX; mouse.y=e.clientY; }, {passive:true});

  function frame(){
    ctx.clearRect(0,0,W,H);
    for(const p of particles){
      p.x += p.vx; p.y += p.vy;
      if(p.x < -10) p.x = W+10; if(p.x > W+10) p.x = -10;
      if(p.y < -10) p.y = H+10; if(p.y > H+10) p.y = -10;
      // soft mouse repel
      const dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.hypot(dx,dy);
      if(d < 120){ p.x += dx/d*0.6; p.y += dy/d*0.6; }
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle = p.lime ? `rgba(201,255,106,${p.a})` : `rgba(245,243,238,${p.a*0.5})`;
      ctx.fill();
    }
    // connection lines
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const a=particles[i], b=particles[j];
        const dx=a.x-b.x, dy=a.y-b.y, d=dx*dx+dy*dy;
        if(d < 140*140){
          const alpha = (1 - d/(140*140))*0.08;
          ctx.strokeStyle = `rgba(201,255,106,${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // button ripple
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.mag-btn, .tpl-chip, .mnav-btn, .pager-dot');
    if(!btn) return;
    const r = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const size = Math.max(r.width, r.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - r.left - size/2) + 'px';
    ripple.style.top = (e.clientY - r.top - size/2) + 'px';
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', ()=>ripple.remove());
  });
})();
