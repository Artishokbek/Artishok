
/* KUBRA ? Site 3 JS
   3D "room turn" scene transitions (different: horizontal rotateY + Z push like turning a cube room),
   draggable hero cube, starfield, magnetic, tilt, counters, WebAudio click sounds, form.
*/
(() => {
  'use strict';
  const scenes = Array.from(document.querySelectorAll('.scene'));
  const idxs = Array.from(document.querySelectorAll('.idx[data-go]'));
  const mnav = Array.from(document.querySelectorAll('.mnav-b[data-go]'));
  const triggers = Array.from(document.querySelectorAll('[data-go]'));
  const total = scenes.length;
  let current = 0, lock=false, acc=0, touchY=0;
  const DUR = 1000;

  /* audio */
  let ctxA=null, soundOn=true;
  const soundBtn=document.getElementById('soundBtn');
  function ensureAudio(){ if(!ctxA){ const AC=window.AudioContext||window.webkitAudioContext; if(AC) ctxA=new AC(); } if(ctxA && ctxA.state==='suspended') ctxA.resume().catch(()=>{}); }
  function noise(out,t,dur,vol,lp,hp){ const n=Math.floor(ctxA.sampleRate*dur); const b=ctxA.createBuffer(1,n,ctxA.sampleRate); const d=b.getChannelData(0); for(let i=0;i<n;i++) d[i]=Math.random()*2-1; const s=ctxA.createBufferSource(); s.buffer=b; const f=ctxA.createBiquadFilter(); f.type='lowpass'; f.frequency.setValueAtTime(lp,t); f.frequency.exponentialRampToValueAtTime(hp,t+dur); const g=ctxA.createGain(); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur); s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t+dur); }
  function sfx(kind='soft'){
    if(!soundOn) return; ensureAudio(); if(!ctxA) return;
    const t=ctxA.currentTime; const out=ctxA.createGain(); out.connect(ctxA.destination);
    if(kind==='nav'){
      // metallic/copper clack + low thud
      const o=ctxA.createOscillator(), g=ctxA.createGain();
      o.type='square'; o.frequency.setValueAtTime(180,t); o.frequency.exponentialRampToValueAtTime(60,t+0.08);
      g.gain.setValueAtTime(0.06,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.1);
      o.connect(g); g.connect(out); o.start(t); o.stop(t+0.12);
      const o2=ctxA.createOscillator(), g2=ctxA.createGain();
      o2.type='sine'; o2.frequency.setValueAtTime(90,t); o2.frequency.exponentialRampToValueAtTime(35,t+0.2);
      g2.gain.setValueAtTime(0.22,t); g2.gain.exponentialRampToValueAtTime(0.001,t+0.25);
      o2.connect(g2); g2.connect(out); o2.start(t); o2.stop(t+0.26);
      noise(out,t,0.05,0.08,2600,700);
    } else if(kind==='heavy'){
      const o=ctxA.createOscillator(), g=ctxA.createGain();
      o.type='sine'; o.frequency.setValueAtTime(120,t); o.frequency.exponentialRampToValueAtTime(42,t+0.16);
      g.gain.setValueAtTime(0.24,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.22);
      o.connect(g); g.connect(out); o.start(t); o.stop(t+0.24);
      const o2=ctxA.createOscillator(), g2=ctxA.createGain();
      o2.type='triangle'; o2.frequency.setValueAtTime(1400,t); o2.frequency.exponentialRampToValueAtTime(300,t+0.04);
      g2.gain.setValueAtTime(0.05,t); g2.gain.exponentialRampToValueAtTime(0.001,t+0.06);
      o2.connect(g2); g2.connect(out); o2.start(t); o2.stop(t+0.07);
    } else {
      const o=ctxA.createOscillator(), g=ctxA.createGain();
      o.type='sine'; o.frequency.setValueAtTime(760,t); o.frequency.exponentialRampToValueAtTime(280,t+0.04);
      g.gain.setValueAtTime(0.07,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.06);
      o.connect(g); g.connect(out); o.start(t); o.stop(t+0.07);
    }
  }
  if(soundBtn){
    soundBtn.addEventListener('click',()=>{ ensureAudio(); soundOn=!soundOn; soundBtn.setAttribute('aria-pressed',String(soundOn)); soundBtn.style.opacity=soundOn?'1':'.5'; if(soundOn) sfx('soft'); });
  }
  ['pointerdown','keydown','touchstart'].forEach(ev=>window.addEventListener(ev,ensureAudio,{once:true,passive:true}));

  /* scene layout: horizontal room-turn (rotateY) - distinct from site 1 and 2 */
  function layout(dir){
    scenes.forEach((s,i)=>{
      s.classList.toggle('is-active', i===current);
      const d = i-current;
      let tx=0,ty=0,tz=0,rx=0,ry=0,sc=1,op=0,blur=2;
      if(d===0){ tx=0;ty=0;tz=0;rx=0;ry=0;sc=1;op=1;blur=0; }
      else if(d<0){
        const p=Math.min(Math.abs(d),3);
        ry = -55*p; tx = -8*p; tz = -420*p; rx = 4*p; sc = 1-p*0.05; op=0; blur=3;
        s.style.transformOrigin='0% 50%';
      } else {
        const n=Math.min(d,4);
        ry = 55*n; tx = 8*n; tz = -420*n; rx = -3*n; sc = 1-n*0.05;
        op = n===1 ? 0.16 : (n===2?0.06:0); blur=n===1?1.5:3;
        s.style.transformOrigin='100% 50%';
      }
      s.style.transform = `translate3d(${tx}%, ${ty}px, ${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${sc})`;
      s.style.opacity = String(op);
      s.style.filter = blur?`blur(${blur}px)`:'none';
      s.style.zIndex = String(i===current?20:10-Math.abs(d));
    });
    idxs.forEach((b,i)=>b.classList.toggle('active',i===current));
    mnav.forEach((b,i)=>b.classList.toggle('active',i===current));
    if(current===2) runCounters();
  }

  function goTo(index){
    const next=Math.max(0,Math.min(total-1,index));
    if(next===current||lock) return;
    const dir = next>current?1:-1;
    lock=true; acc=0;
    const out=scenes[current];
    out.style.transition='transform .85s cubic-bezier(.22,1,.36,1), opacity .65s ease, filter .65s ease';
    if(dir>0){
      out.style.transformOrigin='0% 50%';
      out.style.transform='translate3d(-10%,0,-520px) rotateX(4deg) rotateY(-70deg) scale(.9)';
    } else {
      out.style.transformOrigin='100% 50%';
      out.style.transform='translate3d(10%,0,-520px) rotateX(-3deg) rotateY(70deg) scale(.9)';
    }
    out.style.opacity='0'; out.style.filter='blur(3px)';
    sfx('nav');
    current=next;
    requestAnimationFrame(()=>layout(dir));
    const id=scenes[current].id; if(id) history.replaceState(null,'','#'+id);
    setTimeout(()=>{lock=false;},DUR);
  }
  function next(){goTo(current+1);} function prev(){goTo(current-1);}

  window.addEventListener('wheel',(e)=>{ const tag=(e.target.tagName||'').toLowerCase(); if(tag==='textarea'||tag==='select'||tag==='input') return; e.preventDefault(); if(lock) return; acc+=e.deltaY; if(Math.abs(acc)>=55){ if(acc>0) next(); else prev(); acc=0; } },{passive:false});
  window.addEventListener('touchstart',(e)=>{ if(e.touches.length===1) touchY=e.touches[0].clientY; },{passive:true});
  window.addEventListener('touchend',(e)=>{ if(lock) return; const endY=(e.changedTouches&&e.changedTouches[0])?e.changedTouches[0].clientY:touchY; const dy=touchY-endY; if(Math.abs(dy)>45){ if(dy>0) next(); else prev(); } },{passive:true});
  window.addEventListener('keydown',(e)=>{ if(['ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault(); next();} else if(['ArrowUp','PageUp'].includes(e.key)){e.preventDefault(); prev();} else if(e.key==='Home'){e.preventDefault(); goTo(0);} else if(e.key==='End'){e.preventDefault(); goTo(total-1);} });

  triggers.forEach(el=>{ el.addEventListener('click',(e)=>{ const idx=Number(el.getAttribute('data-go')); if(Number.isNaN(idx)) return; e.preventDefault(); sfx(el.classList.contains('btn-solid')?'heavy':'soft'); goTo(idx); }); });
  document.querySelectorAll('button,.btn,.tg').forEach(b=>{ b.addEventListener('pointerdown',()=>{ if(!b.hasAttribute('data-go')) sfx('soft'); },{passive:true}); });

  /* magnetic */
  document.querySelectorAll('.btn,.idx,.mnav-b,.svc,.price-card,.showcase').forEach(btn=>{
    btn.addEventListener('pointermove',(e)=>{ const r=btn.getBoundingClientRect(); const x=e.clientX-(r.left+r.width/2); const y=e.clientY-(r.top+r.height/2); const s=btn.classList.contains('btn')?0.28:0.15; btn.style.transform=`translate(${x*s}px, ${y*s}px)`; });
    btn.addEventListener('pointerleave',()=>{ btn.style.transform=''; });
  });

  /* tilt */
  document.querySelectorAll('.tilt').forEach(card=>{
    card.addEventListener('pointermove',(e)=>{ const r=card.getBoundingClientRect(); const px=(e.clientX-r.left)/r.width; const py=(e.clientY-r.top)/r.height; const rx=(0.5-py)*10; const ry=(px-0.5)*10; card.style.transform=`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`; const glow=card.querySelector('.pc-glow'); if(glow){glow.style.left=(px*100-30)+'%'; glow.style.top=(py*100-30)+'%'; glow.style.right='auto';} });
    card.addEventListener('pointerleave',()=>{ card.style.transform=''; });
  });

  /* counters */
  let counted=false;
  function runCounters(){
    if(counted) return; counted=true;
    document.querySelectorAll('.count[data-target]').forEach(el=>{
      const target=parseFloat(el.getAttribute('data-target')); const suf=el.getAttribute('data-suf')||''; const dec=parseInt(el.getAttribute('data-dec')||'0',10);
      const dur=1500; const start=performance.now();
      function tick(now){ const p=Math.min(1,(now-start)/dur); const e=1-Math.pow(1-p,3); const v=target*e; el.textContent=(dec?v.toFixed(dec):Math.round(v).toString())+suf; if(p<1) requestAnimationFrame(tick); else el.textContent=(dec?target.toFixed(dec):String(target))+suf; }
      requestAnimationFrame(tick);
    });
  }

  /* hero cube drag */
  const cube = document.getElementById('heroCube');
  const cubeScene = document.getElementById('cubeScene');
  let rotX=-18, rotY=28, dragging=false, lastX=0, lastY=0, autoSpin=true;
  function applyCube(){ if(cube) cube.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`; }
  if(cubeScene){
    cubeScene.addEventListener('pointerdown',(e)=>{ dragging=true; autoSpin=false; lastX=e.clientX; lastY=e.clientY; cubeScene.setPointerCapture(e.pointerId); });
    cubeScene.addEventListener('pointermove',(e)=>{ if(!dragging) return; const dx=e.clientX-lastX, dy=e.clientY-lastY; rotY+=dx*0.6; rotX-=dy*0.6; rotX=Math.max(-60,Math.min(60,rotX)); lastX=e.clientX; lastY=e.clientY; applyCube(); });
    cubeScene.addEventListener('pointerup',()=>{ dragging=false; });
    cubeScene.addEventListener('pointerleave',()=>{ dragging=false; });
  }
  function spinLoop(){ if(autoSpin && !dragging){ rotY += 0.25; applyCube(); } requestAnimationFrame(spinLoop); }
  requestAnimationFrame(spinLoop);

  /* starfield */
  const c=document.getElementById('starfield');
  if(c){
    const ctx=c.getContext('2d'); let W=0,H=0,DPR=1,pts=[],mouse={x:-999,y:-999};
    function resize(){ DPR=Math.min(window.devicePixelRatio||1,2); W=window.innerWidth; H=window.innerHeight; c.width=Math.floor(W*DPR); c.height=Math.floor(H*DPR); ctx.setTransform(DPR,0,0,DPR,0,0); }
    window.addEventListener('resize',resize); resize();
    for(let i=0;i<75;i++) pts.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+0.3,vx:(Math.random()-0.5)*0.22,vy:(Math.random()-0.5)*0.22,a:Math.random()*0.45+0.1,c:Math.random()>0.5});
    window.addEventListener('pointermove',(e)=>{mouse.x=e.clientX;mouse.y=e.clientY;},{passive:true});
    function frame(){ ctx.clearRect(0,0,W,H); const g1=ctx.createRadialGradient(W*0.8,H*0.2,0,W*0.8,H*0.2,Math.max(W,H)*0.35); g1.addColorStop(0,'rgba(224,138,90,0.10)'); g1.addColorStop(1,'rgba(224,138,90,0)'); ctx.fillStyle=g1; ctx.fillRect(0,0,W,H); for(const p of pts){ p.x+=p.vx; p.y+=p.vy; if(p.x<-10)p.x=W+10; if(p.x>W+10)p.x=-10; if(p.y<-10)p.y=H+10; if(p.y>H+10)p.y=-10; const dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.hypot(dx,dy); if(d<130){p.x+=dx/d*0.7; p.y+=dy/d*0.7;} ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle=p.c?`rgba(224,138,90,${p.a})`:`rgba(244,241,236,${p.a*0.5})`; ctx.fill(); } for(let i=0;i<pts.length;i++){ for(let j=i+1;j<pts.length;j++){ const a=pts[i],b=pts[j]; const dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy; if(d2<150*150){ const al=(1-d2/(150*150))*0.08; ctx.strokeStyle=`rgba(224,138,90,${al})`; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); } } } requestAnimationFrame(frame); }
    requestAnimationFrame(frame);
  }

  /* form */
  const form=document.getElementById('orderForm'); const formNote=document.getElementById('formNote');
  if(form){
    form.addEventListener('submit',(e)=>{ e.preventDefault(); sfx('heavy'); const fd=new FormData(form); const name=(fd.get('name')||'').toString().trim(); const business=(fd.get('business')||'').toString().trim(); const goal=(fd.get('goal')||'').toString().trim(); const message=(fd.get('message')||'').toString().trim(); if(!name){ formNote.textContent="Iltimos, ismingizni kiriting."; formNote.className='cform-note'; form.querySelector('[name="name"]').focus(); return; } const text=`Salom, KUBRA!%0A%0AIsm: ${encodeURIComponent(name)}%0ABiznes: ${encodeURIComponent(business||'-')}%0AMaqsad: ${encodeURIComponent(goal)}%0ANarx: $200 (Premium paket)%0A%0AXabar: ${encodeURIComponent(message||'-')}`; window.open(`https://t.me/username?text=${text}`,'_blank'); formNote.textContent="Tayyor! Telegram oynasi ochildi (username ni o'zingiznikiga almashtiring)."; formNote.className='cform-note ok'; });
  }

  /* ripple */
  document.addEventListener('click',(e)=>{ const btn=e.target.closest('.btn,.idx,.mnav-b,.tg'); if(!btn) return; const r=btn.getBoundingClientRect(); const rip=document.createElement('span'); rip.className='rip'; const size=Math.max(r.width,r.height); rip.style.width=rip.style.height=size+'px'; rip.style.left=(e.clientX-r.left-size/2)+'px'; rip.style.top=(e.clientY-r.top-size/2)+'px'; btn.appendChild(rip); rip.addEventListener('animationend',()=>rip.remove()); });

  /* init */
  function initFromHash(){ const h=(location.hash||'').replace('#',''); const i=scenes.findIndex(s=>s.id===h); return i>=0?i:0; }
  scenes.forEach(s=>{ s.style.transition='transform 1s cubic-bezier(.22,1,.36,1), opacity .8s ease, filter .8s ease'; });
  current=initFromHash();
  layout(0);
  window.kubra={goTo,next,prev};
})();
