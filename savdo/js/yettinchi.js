/* SAKKIZINCHI JS — interactions (janob.io-inspired landing) */
(() => {
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

  /* Header scroll */
  const hdr = $('#hdr');
  const toTop = $('#toTop');
  const onScroll = () => {
    const y = window.scrollY || 0;
    hdr && hdr.classList.toggle('scrolled', y > 20);
    toTop && toTop.classList.toggle('show', y > 600);
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* Mobile menu */
  const burger = $('#burger');
  const mobile = $('#mobileMenu');
  const closeMobile = () => { mobile && mobile.classList.remove('open'); burger && burger.classList.remove('open'); burger && burger.setAttribute('aria-expanded','false'); };
  burger && burger.addEventListener('click', () => {
    const open = mobile.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    playClick();
  });
  document.addEventListener('click', (e) => {
    if(!mobile || !burger) return;
    if(mobile.classList.contains('open') && !mobile.contains(e.target) && !burger.contains(e.target)) closeMobile();
  });

  /* Smooth scroll for [data-scroll] */
  $$('[data-scroll]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href') || '';
      if(!href.startsWith('#')) return;
      const target = $(href);
      if(!target) return;
      e.preventDefault();
      closeMobile();
      const top = target.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({top, behavior: 'smooth'});
    });
  });

  /* FAQ accordion */
  $$('.faq-item').forEach(item => {
    const q = $('.faq-q', item);
    const a = $('.faq-a', item);
    if(!q || !a) return;
    q.addEventListener('click', () => {
      const open = item.classList.contains('open');
      $$('.faq-item').forEach(i => { i.classList.remove('open'); const btn=i.querySelector('.faq-q'); const an=i.querySelector('.faq-a'); if(btn) btn.setAttribute('aria-expanded','false'); if(an) an.style.maxHeight='0px'; });
      if(!open){
        item.classList.add('open');
        q.setAttribute('aria-expanded','true');
        a.style.maxHeight = a.scrollHeight + 'px';
        playClick();
      }
    });
  });

  /* Curriculum accordion */
  $$('.module').forEach(mod => {
    const head = $('.module-head', mod);
    const body = $('.module-body', mod);
    if(!head || !body) return;
    // initialize
    if(body.classList.contains('open')){ body.style.maxHeight = body.scrollHeight + 'px'; head.setAttribute('aria-expanded','true'); }
    else { body.style.maxHeight = '0px'; head.setAttribute('aria-expanded','false'); }
    head.addEventListener('click', () => {
      const open = body.classList.contains('open');
      $$('.module').forEach(m => { const b=m.querySelector('.module-body'); const h=m.querySelector('.module-head'); if(b){ b.classList.remove('open'); b.style.maxHeight='0px'; } if(h) h.setAttribute('aria-expanded','false'); });
      if(!open){
        body.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
        head.setAttribute('aria-expanded','true');
        playClick();
      }
    });
  });

  /* Reveal on scroll */
  const io = ('IntersectionObserver' in window) ? new IntersectionObserver((entries) => {
    entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add('visible'); io.unobserve(en.target); } });
  }, {threshold:0.12, rootMargin:'0px 0px -40px 0px'}) : null;
  $$('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (Math.min(i % 6, 5) * 60) + 'ms';
    if(io) io.observe(el); else el.classList.add('visible');
  });

  /* Tilt */
  $$('.tilt').forEach(card => {
    let raf = null;
    const onMove = (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 8;
      const ry = (px - 0.5) * 10;
      if(raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`; });
    };
    const reset = () => { if(raf) cancelAnimationFrame(raf); card.style.transform = ''; };
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerleave', reset);
  });

  /* Magnetic buttons */
  $$('.magnet').forEach(el => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width/2);
      const y = e.clientY - (r.top + r.height/2);
      el.style.transform = `translate(${x*0.18}px, ${y*0.18}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  /* Click ripple + sound */
  function ripple(e){
    const btn = e.currentTarget;
    const r = btn.getBoundingClientRect();
    const s = document.createElement('span');
    s.className = 'ripple';
    const size = Math.max(r.width, r.height);
    s.style.width = s.style.height = size + 'px';
    s.style.left = (e.clientX - r.left - size/2) + 'px';
    s.style.top = (e.clientY - r.top - size/2) + 'px';
    btn.appendChild(s);
    s.addEventListener('animationend', () => s.remove());
  }
  $$('.btn, .soc, .project-chip, .pain-card, .outcome, .proof-card, .price-card').forEach(el => {
    el.addEventListener('click', (e) => { ripple(e); playClick(); });
  });

  /* Back to top */
  toTop && toTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  /* Tiny click sound (WebAudio) */
  let actx = null;
  function playClick(){
    try{
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if(actx.state === 'suspended') actx.resume().catch(()=>{});
      const t = actx.currentTime;
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(520, t);
      o.frequency.exponentialRampToValueAtTime(180, t + 0.06);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.08, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      o.connect(g); g.connect(actx.destination);
      o.start(t); o.stop(t + 0.1);
    }catch(_){ /* ignore */ }
  }

})();
// Hero scroll transition (rasm holati o'zgarishi)
const portrait = document.querySelector('.portrait-card');
const hero = document.querySelector('.hero');
function heroScroll(){
  if(!portrait || !hero) return;
  const r = hero.getBoundingClientRect();
  const progress = Math.min(Math.max(-r.top / 300, 0), 1);
  portrait.classList.toggle('scrolled', progress > 0.15);
  portrait.style.transform = `translateY(${progress * 18}px)`;
}
window.addEventListener('scroll', heroScroll, {passive:true});
heroScroll();
