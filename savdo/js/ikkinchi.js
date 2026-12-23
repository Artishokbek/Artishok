
/* ==========================================================
   NOVA PULSE ? JS
   3D rotating panel navigation (wheel/touch/keys),
   magnetic buttons, tilt, counters, WebAudio click sounds.
   Distinct from Site 1 (which uses paper-lift deck).
   ========================================================== */
(() => {
  'use strict';
  const panels = Array.from(document.querySelectorAll('.panel'));
  const dots = Array.from(document.querySelectorAll('.rail-dot[data-go]'));
  const triggers = Array.from(document.querySelectorAll('[data-go]'));
  const railFill = document.getElementById('railFill');
  const total = panels.length;
  let current = 0;
  let lock = false;
  let acc = 0;
  let touchY = 0;
  const DUR = 1000;

  /* ---------- WebAudio ---------- */
  let ctxA = null;
  let soundOn = true;
  const soundBtn = document.getElementById('soundBtn');
  function ensureAudio(){
    if(!ctxA){ const AC = window.AudioContext||window.webkitAudioContext; if(AC) ctxA = new AC(); }
    if(ctxA && ctxA.state==='suspended') ctxA.resume().catch(()=>{});
  }
  function noise(ctx, out, t, dur, vol, lp, hp){
    const n = Math.floor(ctx.sampleRate*dur);
    const b = ctx.createBuffer(1,n,ctx.sampleRate);
    const d = b.getChannelData(0); for(let i=0;i<n;i++) d[i]=Math.random()*2-1;
    const s = ctx.createBufferSource(); s.buffer=b;
    const f = ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.setValueAtTime(lp,t); f.frequency.exponentialRampToValueAtTime(hp,t+dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur);
    s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t+dur);
  }
  function clickSfx(kind='soft'){
    if(!soundOn) return; ensureAudio(); if(!ctxA) return;
    const t = ctxA.currentTime;
    const out = ctxA.createGain(); out.connect(ctxA.destination);
    if(kind==='nav'){
      // neon whoosh + deep thud (different character from site 1)
      const o = ctxA.createOscillator(); const g = ctxA.createGain();
      o.type='sine'; o.frequency.setValueAtTime(140,t); o.frequency.exponentialRampToValueAtTime(40,t+0.22);
      g.gain.setValueAtTime(0.22,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.26);
      o.connect(g); g.connect(out); o.start(t); o.stop(t+0.28);
      const o2 = ctxA.createOscillator(); const g2 = ctxA.createGain();
      o2.type='sawtooth'; o2.frequency.setValueAtTime(520,t); o2.frequency.exponentialRampToValueAtTime(120,t+0.06);
      g2.gain.setValueAtTime(0.035,t); g2.gain.exponentialRampToValueAtTime(0.001,t+0.08);
      o2.connect(g2); g2.connect(out); o2.start(t); o2.stop(t+0.09);
      noise(ctxA,out,t,0.12,0.09,3200,500);
    } else if(kind==='heavy'){
      const o = ctxA.createOscillator(); const g = ctxA.createGain();
      o.type='sine'; o.frequency.setValueAtTime(110,t); o.frequency.exponentialRampToValueAtTime(38,t+0.18);
      g.gain.setValueAtTime(0.26,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.24);
      o.connect(g); g.connect(out); o.start(t); o.stop(t+0.26);
      const o2 = ctxA.createOscillator(); const g2 = ctxA.createGain();
      o2.type='triangle'; o2.frequency.setValueAtTime(900,t); o2.frequency.exponentialRampToValueAtTime(200,t+0.05);
      g2.gain.setValueAtTime(0.06,t); g2.gain.exponentialRampToValueAtTime(0.001,t+0.07);
      o2.connect(g2); g2.connect(out); o2.start(t); o2.stop(t+0.08);
      noise(ctxA,out,t,0.06,0.07,1400,300);
    } else {
      const o = ctxA.createOscillator(); const g = ctxA.createGain();
      o.type='triangle'; o.frequency.setValueAtTime(1200,t); o.frequency.exponentialRampToValueAtTime(420,t+0.035);
      g.gain.setValueAtTime(0.07,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.06);
      o.connect(g); g.connect(out); o.start(t); o.stop(t+0.07);
    }
  }
  if(soundBtn){
    soundBtn.addEventListener('click', () => {
      ensureAudio(); soundOn=!soundOn;
      soundBtn.setAttribute('aria-pressed', String(soundOn));
      soundBtn.style.opacity = soundOn ? '1' : '0.55';
      if(soundOn) clickSfx('soft');
    });
  }
  ['pointerdown','keydown','touchstart'].forEach(ev=>window.addEventListener(ev,ensureAudio,{once:true,passive:true}));

  /* ---------- 3D panel layout (rotating cube / portal carousel) ---------- */
// Distinct from site 1: panels rotate around Y axis like a rotating cube/portal,
// combined with Z depth and slight X skew for a "neon portal" feel.
function layoutPanels(dir){
  panels.forEach((p,i) => {
    p.classList.toggle('is-active', i===current);
    const d = i - current;
    let tx=0, ty=0, tz=0, rx=0, ry=0, rz=0, sc=1, op=0, blur=2;

    if(d === 0){
      tx=0; ty=0; tz=0; rx=0; ry=0; rz=0; sc=1; op=1; blur=0;
    } else if(d < 0){
      // panels that passed: rotate sideways like a cube rolling (rotateY emphasis, distinct from site 1's rotateX drum)
      const pabs = Math.min(Math.abs(d),3);
      ry = 60 * pabs;            // rotate sideways like cube
      tz = -350 * pabs;
      tx = 15 * pabs;            // slight X offset for depth perception
      rx = 5 * pabs;             // slight tilt
      sc = 1 - pabs*0.05;
      op = 0; blur = 3;
      p.style.transformOrigin = '50% 50%';
    } else {
      // upcoming panels: waiting back, rotated in the opposite direction
      const n = Math.min(d,4);
      ry = -45 * n;              // rotated back sideways
      tz = -280 * n;
      ty = 30 * n;
      rx = -3 * n;               // slight tilt back
      sc = 1 - n*0.04;
      op = n===1 ? 0.18 : (n===2 ? 0.06 : 0);
      blur = n===1 ? 1.5 : 3;
      p.style.transformOrigin = '50% 50%';
    }
    p.style.transform = `translate3d(${tx}px, ${ty}px, ${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
    p.style.opacity = String(op);
    p.style.filter = blur ? `blur(${blur}px)` : 'none';
    p.style.zIndex = String(i===current ? 20 : 10 - Math.abs(d));
  });

    // rail
    dots.forEach((d,i)=>{
      d.classList.toggle('active', i===current);
      d.setAttribute('aria-current', i===current ? 'true':'false');
    });
    if(railFill){
      const pct = total<=1 ? 100 : (current/(total-1))*100;
      railFill.style.height = pct + '%';
    }

    // counters on results
    if(current===2) runCounters();
  }

  function goTo(index){
    const next = Math.max(0, Math.min(total-1, index));
    if(next===current || lock) return;
    const dir = next > current ? 1 : -1;
    lock = true; acc = 0;

    // outgoing flourish
    const out = panels[current];
    const inc = panels[next];
    out.style.transition = 'transform .85s cubic-bezier(.22,1,.36,1), opacity .65s ease, filter .65s ease';
    inc.style.transition = 'transform 1s cubic-bezier(.22,1,.36,1), opacity .75s ease, filter .75s ease';

    if(dir>0){
      // roll current upward out of view (rotateY emphasis, distinct from site 1's rotateX drop)
      out.style.transformOrigin = '50% 0%';
      out.style.transform = 'translate3d(0,-60px,-450px) rotateY(85deg) rotateX(-10deg) scale(0.88)';
    } else {
      // roll current downward (rotateY emphasis, distinct from site 1's rotateX lift)
      out.style.transformOrigin = '50% 100%';
      out.style.transform = 'translate3d(0,60px,-380px) rotateY(-85deg) rotateX(10deg) scale(0.9)';
    }
    out.style.opacity = '0';
    out.style.filter = 'blur(3px)';

    clickSfx('nav');
    current = next;
    requestAnimationFrame(() => layoutPanels(dir));

    const id = panels[current].id;
    if(id) history.replaceState(null,'','#'+id);
    setTimeout(()=>{ lock=false; }, DUR);
  }
  function next(){ goTo(current+1); }
  function prev(){ goTo(current-1); }

  /* ---------- wheel ---------- */
  window.addEventListener('wheel', (e) => {
    const tag = (e.target.tagName||'').toLowerCase();
    if(tag==='textarea' || tag==='select' || tag==='input') return;
    e.preventDefault();
    if(lock) return;
    acc += e.deltaY;
    const th = 55;
    if(Math.abs(acc) >= th){
      if(acc>0) next(); else prev();
      acc = 0;
    }
  }, {passive:false});

  /* ---------- touch ---------- */
  window.addEventListener('touchstart',(e)=>{ if(e.touches.length===1) touchY=e.touches[0].clientY; },{passive:true});
  window.addEventListener('touchend',(e)=>{
    if(lock) return;
    const endY = (e.changedTouches&&e.changedTouches[0])?e.changedTouches[0].clientY:touchY;
    const dy = touchY - endY;
    if(Math.abs(dy)>45){ if(dy>0) next(); else prev(); }
  },{passive:true});

  /* ---------- keys ---------- */
  window.addEventListener('keydown',(e)=>{
    if(['ArrowDown','PageDown',' '].includes(e.key)){ e.preventDefault(); next(); }
    else if(['ArrowUp','PageUp'].includes(e.key)){ e.preventDefault(); prev(); }
    else if(e.key==='Home'){ e.preventDefault(); goTo(0); }
    else if(e.key==='End'){ e.preventDefault(); goTo(total-1); }
  });

  /* ---------- triggers ---------- */
  triggers.forEach(el=>{
    el.addEventListener('click',(e)=>{
      const idx = Number(el.getAttribute('data-go'));
      if(Number.isNaN(idx)) return;
      e.preventDefault();
      const heavy = el.classList.contains('nbtn-solid');
      clickSfx(heavy ? 'heavy' : 'soft');
      goTo(idx);
      closeMobile();
    });
  });

  // default click sound for non-nav buttons
  document.querySelectorAll('button, .nbtn, .tg-link').forEach(b=>{
    b.addEventListener('pointerdown',()=>{ if(!b.hasAttribute('data-go')) clickSfx('soft'); },{passive:true});
  });

  /* ---------- mobile menu ---------- */
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  function closeMobile(){
    if(!mobileMenu) return;
    mobileMenu.classList.remove('open');
    burger && burger.classList.remove('open');
    burger && burger.setAttribute('aria-expanded','false');
  }
  if(burger && mobileMenu){
    burger.addEventListener('click', ()=>{
      ensureAudio(); clickSfx('soft');
      const open = mobileMenu.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
  }

  /* ---------- magnetic ---------- */
  document.querySelectorAll('.nbtn, .rail-dot').forEach(btn=>{
    btn.addEventListener('pointermove',(e)=>{
      const r=btn.getBoundingClientRect();
      const x=e.clientX-(r.left+r.width/2);
      const y=e.clientY-(r.top+r.height/2);
      const s = btn.classList.contains('rail-dot')?0.25:0.32;
      btn.style.transform=`translate(${x*s}px, ${y*s}px)`;
    });
    btn.addEventListener('pointerleave',()=>{ btn.style.transform=''; });
  });

  /* ---------- tilt ---------- */
  document.querySelectorAll('.tilt').forEach(card=>{
    card.addEventListener('pointermove',(e)=>{
      const r=card.getBoundingClientRect();
      const px=(e.clientX-r.left)/r.width;
      const py=(e.clientY-r.top)/r.height;
      const rx=(0.5-py)*10; const ry=(px-0.5)*10;
      card.style.transform=`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      const glow = card.querySelector('.offer-glow');
      if(glow){ glow.style.left=(px*100-30)+'%'; glow.style.top=(py*100-30)+'%'; glow.style.right='auto'; }
    });
    card.addEventListener('pointerleave',()=>{ card.style.transform=''; });
  });

  /* ---------- counters ---------- */
  let counted=false;
  function runCounters(){
    if(counted) return; counted=true;
    document.querySelectorAll('.count[data-target]').forEach(el=>{
      const target=parseFloat(el.getAttribute('data-target'));
      const suf=el.getAttribute('data-suf')||'';
      const dec=parseInt(el.getAttribute('data-dec')||'0',10);
      const dur=1500; const start=performance.now();
      function tick(now){
        const p=Math.min(1,(now-start)/dur);
        const e=1-Math.pow(1-p,3);
        const v=target*e;
        el.textContent = (dec? v.toFixed(dec): Math.round(v).toString()) + suf;
        if(p<1) requestAnimationFrame(tick);
        else el.textContent = (dec? target.toFixed(dec): String(target)) + suf;
      }
      requestAnimationFrame(tick);
    });
  }

  /* ---------- form -> Telegram ---------- */
  const form = document.getElementById('orderForm');
  const formNote = document.getElementById('formNote');
  if(form){
    form.addEventListener('submit',(e)=>{
      e.preventDefault(); clickSfx('heavy');
      const fd=new FormData(form);
      const name=(fd.get('name')||'').toString().trim();
      const business=(fd.get('business')||'').toString().trim();
      const goal=(fd.get('goal')||'').toString().trim();
      const message=(fd.get('message')||'').toString().trim();
      if(!name){
        formNote.textContent="Iltimos, ismingizni kiriting.";
        formNote.className='cform-note';
        form.querySelector('[name="name"]').focus();
        return;
      }
      const text =
`Salom, NOVA PULSE!%0A%0A`+
`Ism: ${encodeURIComponent(name)}%0A`+
`Biznes: ${encodeURIComponent(business||'-')}%0A`+
`Maqsad: ${encodeURIComponent(goal)}%0A`+
`Narx: $200 (Premium paket)%0A%0A`+
`Xabar: ${encodeURIComponent(message||'-')}`;
      const tgUser='username';
      window.open(`https://t.me/${tgUser}?text=${text}`,'_blank');
      formNote.textContent="Tayyor! Telegram oynasi ochildi (username ni o'zingiznikiga almashtiring).";
      formNote.className='cform-note ok';
    });
  }

  /* ---------- hash init ---------- */
  function initFromHash(){
    const h=(location.hash||'').replace('#','');
    const idx=panels.findIndex(p=>p.id===h);
    return idx>=0?idx:0;
  }
  panels.forEach(p=>{ p.style.transition='transform 1s cubic-bezier(.22,1,.36,1), opacity .8s ease, filter .8s ease'; });
  current = initFromHash();
  layoutPanels(0);

  window.novaDeck = {goTo,next,prev};
})();
