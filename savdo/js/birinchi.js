
/* ==========================================================
   VEKTOR STUDIO ? JS
   3D sheet deck, wheel navigation, magnetic buttons,
   tilt, counters, click sounds (WebAudio), form.
   ========================================================== */
(() => {
  'use strict';

  /* ---------- state ---------- */
  const sheets = Array.from(document.querySelectorAll('.sheet'));
  const pagerDots = Array.from(document.querySelectorAll('.pager-dot[data-nav]'));
  const mnavBtns = Array.from(document.querySelectorAll('.mnav-btn[data-nav]'));
  const navTriggers = Array.from(document.querySelectorAll('[data-nav]'));
  const total = sheets.length;
  let current = 0;
  let lock = false;
  let wheelAcc = 0;
  let touchY = 0;
  const TRANS_MS = 950;

  /* ---------- audio (WebAudio click sounds) ---------- */
  let audioCtx = null;
  let soundOn = true;
  const soundToggle = document.getElementById('soundToggle');

  function ensureAudio(){
    if(!audioCtx){
      const AC = window.AudioContext || window.webkitAudioContext;
      if(AC) audioCtx = new AC();
    }
    if(audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(()=>{});
  }
  function playClick(type='soft'){
    if(!soundOn) return;
    ensureAudio();
    if(!audioCtx) return;
    const t = audioCtx.currentTime;
    const out = audioCtx.createGain();
    out.connect(audioCtx.destination);

    if(type === 'nav'){
      // layered "paper + thock" sound
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, t);
      osc.frequency.exponentialRampToValueAtTime(70, t + 0.12);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      osc.connect(gain); gain.connect(out);
      osc.start(t); osc.stop(t + 0.2);

      const osc2 = audioCtx.createOscillator();
      const g2 = audioCtx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(1200, t);
      osc2.frequency.exponentialRampToValueAtTime(260, t + 0.04);
      g2.gain.setValueAtTime(0.07, t);
      g2.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
      osc2.connect(g2); g2.connect(out);
      osc2.start(t); osc2.stop(t + 0.07);

      // noise burst (paper)
      noiseBurst(out, t, 0.08, 0.12, 1800);
    } else if(type === 'heavy'){
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(160, t);
      osc.frequency.exponentialRampToValueAtTime(55, t + 0.16);
      gain.gain.setValueAtTime(0.22, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain); gain.connect(out);
      osc.start(t); osc.stop(t + 0.24);
      noiseBurst(out, t, 0.05, 0.06, 900);
    } else {
      // soft ui tick
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, t);
      osc.frequency.exponentialRampToValueAtTime(320, t + 0.045);
      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      osc.connect(gain); gain.connect(out);
      osc.start(t); osc.stop(t + 0.08);
    }
  }
  function noiseBurst(out, t, dur, vol, freq){
    const bufferSize = Math.floor(audioCtx.sampleRate * dur);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for(let i=0;i<bufferSize;i++) data[i] = Math.random()*2-1;
    const src = audioCtx.createBufferSource();
    src.buffer = buffer;
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq, t);
    filter.frequency.exponentialRampToValueAtTime(400, t+dur);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t+dur);
    src.connect(filter); filter.connect(g); g.connect(out);
    src.start(t); src.stop(t+dur);
  }

  if(soundToggle){
    soundToggle.addEventListener('click', () => {
      ensureAudio();
      soundOn = !soundOn;
      soundToggle.setAttribute('aria-pressed', String(soundOn));
      soundToggle.querySelector('.btn-text').textContent = soundOn ? 'Ovoz' : "Ovoz o'ch.";
      if(soundOn) playClick('soft');
    });
  }
  // unlock audio on first gesture
  ['pointerdown','keydown','touchstart'].forEach(ev => {
    window.addEventListener(ev, ensureAudio, {once:true, passive:true});
  });

  /* ---------- sheet positioning (3D deck) ---------- */
  // Each sheet gets a different transition flavor based on index pair.
  function applySheetStates(animateDir){
    sheets.forEach((sheet, i) => {
      sheet.classList.toggle('is-active', i === current);
      sheet.classList.toggle('is-prev', i < current);
      sheet.classList.toggle('is-next', i > current);
      sheet.style.zIndex = String(i === current ? 20 : 10 - Math.abs(i-current));

      const d = i - current; // negative = past, positive = future
      let t = '';

      if(d === 0){
        t = 'translate3d(0,0,0) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1)';
        sheet.style.opacity = '1';
        sheet.style.filter = 'blur(0px)';
      } else if(d < 0){
        // past sheets: fold sideways like turning a page (rotateY emphasis, distinct from site 2's rotateX drum)
        const p = Math.min(Math.abs(d), 3);
        t = `translate3d(${ -p*12 }px, ${ -p*100 }vh, ${ -p*180 }px) rotateY(${ 20*p }deg) rotateX(${ 8*p }deg) rotateZ(${ -1*p }deg) scale(${ 1 - p*0.04 })`;
        sheet.style.opacity = '0';
        sheet.style.filter = 'blur(2px)';
      } else {
        // future sheets: stacked behind, slightly lower and deeper
        const n = Math.min(d, 4);
        // vary the feel by upcoming index for richness, emphasizing rotateZ for variety
        const variant = (i % 3);
        if(variant === 0){
          t = `translate3d(${ n*10 }px, ${ n*34 }px, ${ -n*140 }px) rotateX(${ -2*n }deg) rotateY(${ 3*n }deg) rotateZ(${ 1.5*n }deg) scale(${ 1 - n*0.035 })`;
        } else if(variant === 1){
          t = `translate3d(${ -n*8 }px, ${ n*40 }px, ${ -n*160 }px) rotateX(${ -1*n }deg) rotateY(${ -3*n }deg) rotateZ(${ -0.8*n }deg) scale(${ 1 - n*0.04 })`;
        } else {
          t = `translate3d(${ n*6 }px, ${ n*46 }px, ${ -n*180 }px) rotateX(${ -3*n }deg) rotateZ(${ 2*n }deg) scale(${ 1 - n*0.045 })`;
        }
        sheet.style.opacity = d === 1 ? '0.22' : (d === 2 ? '0.08' : '0');
        sheet.style.filter = d === 1 ? 'blur(1px)' : 'blur(2px)';
      }
      sheet.style.transform = t;
    });

    // pager + mnav
    pagerDots.forEach((d,i) => {
      d.classList.toggle('active', i===current);
      d.setAttribute('aria-current', i===current ? 'true' : 'false');
    });
    mnavBtns.forEach((b,i) => b.classList.toggle('active', i===current));

    // trigger counters when results sheet active
    if(current === 2) runCounters();
    // process line animates via CSS (is-active)
  }

  function goTo(index, opts={}){
    const next = Math.max(0, Math.min(total-1, index));
    if(next === current || lock) return;
    const dir = next > current ? 1 : -1;
    lock = true;
    wheelAcc = 0;

    // animate outgoing sheet with a direction-aware flourish
    const outgoing = sheets[current];
    const incoming = sheets[next];
    playTransitionFx(dir, outgoing, incoming);

    current = next;
    // apply states after a tiny delay to let outgoing animation read
    requestAnimationFrame(() => {
      applySheetStates(dir);
    });

    // update hash (silent)
    const id = sheets[current].id;
    if(id) history.replaceState(null, '', '#'+id);

    setTimeout(() => { lock = false; }, TRANS_MS);
  }

  function playTransitionFx(dir, outgoing, incoming){
    // Different motion personality depending on which sheet we're entering
    const flavor = Math.abs(current) % 3;
    // outgoing: distinct personality per forward/backward with rotateY emphasis
    outgoing.style.transition = 'transform .75s cubic-bezier(.22,1,.36,1), opacity .6s ease, filter .6s ease';
    incoming.style.transition = 'transform .95s cubic-bezier(.22,1,.36,1), opacity .7s ease, filter .7s ease';

    if(dir > 0){
      // going forward: sheet lifts and spins forward (rotateY dominant, rotateX secondary)
      if(flavor === 0){
        outgoing.style.transform = 'translate3d(-50px,-100vh,-200px) rotateY(35deg) rotateX(10deg) rotateZ(-5deg) scale(.9)';
      } else if(flavor === 1){
        outgoing.style.transform = 'translate3d(50px,-95vh,-250px) rotateY(-30deg) rotateX(8deg) rotateZ(6deg) scale(.88)';
      } else {
        outgoing.style.transform = 'translate3d(0,-105vh,-220px) rotateY(40deg) rotateX(12deg) rotateZ(-3deg) scale(.92)';
      }
    } else {
      // going back: sheet drops sideways with rotateY dominant
      outgoing.style.transform = 'translate3d(0,60px,-100px) rotateY(-25deg) rotateX(5deg) scale(.95)';
    }
    outgoing.style.opacity = '0';
    outgoing.style.filter = 'blur(2px)';

    // incoming starts from its stacked position (already set) then animates to active via applySheetStates
    playClick('nav');
  }

  function goNext(){ goTo(current+1); }
  function goPrev(){ goTo(current-1); }

  /* ---------- wheel ---------- */
  window.addEventListener('wheel', (e) => {
    // allow scroll inside form fields if needed
    const tag = (e.target.tagName || '').toLowerCase();
    if(tag === 'textarea' || tag === 'select') return;
    e.preventDefault();
    if(lock) return;
    wheelAcc += e.deltaY;
    const threshold = 55;
    if(Math.abs(wheelAcc) >= threshold){
      if(wheelAcc > 0) goNext(); else goPrev();
      wheelAcc = 0;
    }
  }, {passive:false});

  /* ---------- touch ---------- */
  window.addEventListener('touchstart', (e) => {
    if(e.touches.length !== 1) return;
    touchY = e.touches[0].clientY;
  }, {passive:true});
  window.addEventListener('touchend', (e) => {
    if(lock) return;
    const endY = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0].clientY : touchY;
    const dy = touchY - endY;
    if(Math.abs(dy) > 45){
      if(dy > 0) goNext(); else goPrev();
    }
  }, {passive:true});

  /* ---------- keyboard ---------- */
  window.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' '){
      e.preventDefault(); goNext();
    } else if(e.key === 'ArrowUp' || e.key === 'PageUp'){
      e.preventDefault(); goPrev();
    } else if(e.key === 'Home'){ e.preventDefault(); goTo(0); }
    else if(e.key === 'End'){ e.preventDefault(); goTo(total-1); }
  });

  /* ---------- nav triggers ---------- */
  navTriggers.forEach(el => {
    el.addEventListener('click', (e) => {
      const idx = Number(el.getAttribute('data-nav'));
      if(Number.isNaN(idx)) return;
      e.preventDefault();
      playClick(el.classList.contains('mag-btn-solid') ? 'heavy' : 'soft');
      goTo(idx);
    });
  });

  // generic button click sound
  document.querySelectorAll('button, .mag-btn').forEach(btn => {
    btn.addEventListener('pointerdown', () => { if(!btn.hasAttribute('data-nav')) playClick('soft'); }, {passive:true});
  });

  /* ---------- magnetic buttons ---------- */
  const magnets = Array.from(document.querySelectorAll('.mag-btn, .pager-dot'));
  magnets.forEach(btn => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width/2);
      const y = e.clientY - (r.top + r.height/2);
      const strength = btn.classList.contains('pager-dot') ? 0.25 : 0.35;
      btn.style.transform = `translate(${x*strength}px, ${y*strength}px)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });

  /* ---------- tilt cards ---------- */
  const tiltCards = Array.from(document.querySelectorAll('.tilt-card'));
  tiltCards.forEach(card => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rotY = (px - 0.5) * 10;
      const rotX = (0.5 - py) * 10;
      card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
      const glow = card.querySelector('.svc-card-glow, .price-card-glow');
      if(glow){
        glow.style.left = (px*100 - 20) + '%';
        glow.style.top = (py*100 - 20) + '%';
        glow.style.right = 'auto';
      }
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });

  /* ---------- counters ---------- */
  let countersDone = false;
  function runCounters(){
    if(countersDone) return;
    countersDone = true;
    const counters = Array.from(document.querySelectorAll('.kpi-val[data-count]'));
    counters.forEach(el => {
      const target = parseFloat(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const decimals = String(target).includes('.') ? 1 : 0;
      const dur = 1400;
      const start = performance.now();
      function tick(now){
        const p = Math.min(1, (now - start)/dur);
        const ease = 1 - Math.pow(1-p, 3);
        const val = target * ease;
        el.textContent = val.toFixed(decimals) + suffix;
        if(p < 1) requestAnimationFrame(tick);
        else el.textContent = target.toFixed(decimals) + suffix;
      }
      requestAnimationFrame(tick);
    });
  }

  /* ---------- form ---------- */
  const form = document.getElementById('orderForm');
  const formNote = document.getElementById('formNote');
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      playClick('heavy');
      const fd = new FormData(form);
      const name = (fd.get('name')||'').toString().trim();
      const business = (fd.get('business')||'').toString().trim();
      const goalMap = {lead:"Ko'proq mijoz (lead)", sales:"Sotuvni oshirish", brand:"Brend imijini kuchaytirish", ads:"Reklama uchun landing"};
      const goal = goalMap[fd.get('goal')] || fd.get('goal');
      const message = (fd.get('message')||'').toString().trim();

      if(!name){
        formNote.textContent = "Iltimos, ismingizni kiriting.";
        formNote.className = 'form-note';
        form.querySelector('[name="name"]').focus();
        return;
      }

      const text =
`Salom, VEKTOR STUDIO!%0A%0A` +
`Ism: ${encodeURIComponent(name)}%0A` +
`Biznes: ${encodeURIComponent(business || '-') }%0A` +
`Maqsad: ${encodeURIComponent(goal)}%0A` +
`Narx: $200 (Premium paket)%0A%0A` +
`Xabar: ${encodeURIComponent(message || '-')}`;

      // Open Telegram (user should replace username)
      const tgUser = 'username';
      const url = `https://t.me/${tgUser}?text=${text}`;
      formNote.textContent = "Tayyor! Telegram oynasi ochilmoqda (username ni o'zingiznikiga almashtiring).";
      formNote.className = 'form-note ok';
      window.open(url, '_blank');
    });
  }

  /* ---------- cursor glow ---------- */
  const glow = document.getElementById('cursorGlow');
  if(glow){
    window.addEventListener('pointermove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    }, {passive:true});
  }

  /* ---------- hash ---------- */
  function initFromHash(){
    const h = (location.hash || '').replace('#','').trim();
    if(!h) return 0;
    const idx = sheets.findIndex(s => s.id === h);
    return idx >= 0 ? idx : 0;
  }

  /* ---------- init ---------- */
  // set initial positions
  sheets.forEach((s,i) => {
    s.style.transition = 'transform 1s cubic-bezier(.22,1,.36,1), opacity .8s ease, filter .8s ease';
  });
  current = initFromHash();
  applySheetStates(0);
  // ensure initial active visible
  sheets.forEach((s,i)=>{
    if(i===current){ s.classList.add('is-active'); s.style.opacity='1'; s.style.filter='blur(0)'; s.style.transform='translate3d(0,0,0) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1)'; }
  });

  // expose for debugging
  window.vektorDeck = {goTo, goNext, goPrev};

})();
