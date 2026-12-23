
/* ARTISHOK LAB - tortinchi.js
   Features: 3D scene transitions (mixed), wheel/touch/keys, magnetic, tilt3d,
   WebAudio satisfying click sounds, theme (dark/light/system), UZ/EN/RU i18n,
   donate modal, copy card, counters, FX canvas, mobile menu, Telegram form.
*/
(() => {
  'use strict';

  /* -------------------- CONFIG -------------------- */
  const CARD_NUMBER = '8600 0000 0000 0000'; // <-- O'zingizning karta raqamingizni shu yerga yozing
  const CARD_OWNER  = 'Qudratov M';
  const TG_USER     = 'Artishok_M';

  /* -------------------- ELEMENTS -------------------- */
  const scenes = Array.from(document.querySelectorAll('.scene'));
  const world = document.getElementById('world');
  const railDots = Array.from(document.querySelectorAll('.rail-dot[data-go]'));
  const railFill = document.getElementById('railFill');
  const goTriggers = Array.from(document.querySelectorAll('[data-go]'));
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const soundBtn = document.getElementById('soundBtn');
  const themeBtn = document.getElementById('themeBtn');
  const langBtns = Array.from(document.querySelectorAll('[data-lang]'));
  const donateModal = document.getElementById('donateModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const openDonate = document.getElementById('openDonate');
  const openDonate2 = document.getElementById('openDonate2');
  const copyCard = document.getElementById('copyCard');
  const copyCard2 = document.getElementById('copyCard2');
  const cardNumberInput = document.getElementById('cardNumber');
  const donNum = document.getElementById('donNum');
  const form = document.getElementById('orderForm');
  const formNote = document.getElementById('formNote');

  const total = scenes.length;
  let current = 0;
  let lock = false;
  let wheelAcc = 0;
  let touchY = 0;
  const DUR = 1050;

  /* -------------------- I18N -------------------- */
  const I18N = {
    uz: {
      'nav.home':'Bosh sahifa','nav.services':'Xizmatlar','nav.audience':'Auditoriya','nav.result':'Natija','nav.price':'Narx','nav.contact':'Aloqa',
      'cta.start':'Boshlash',
      'hero.ey':'ARTISHOK DIGITAL LAB',
      'hero.l1':'HUDDI SHUNDAY',
      'hero.l2':"HATTODAN HAM ZO'R",
      'hero.l3':'SAYT YARATAMIZ',
      'hero.lead':"Prime dizayn, 3D animatsiya, neon energiya va sotuvga ishlaydigan struktura. Biz sizning g'oyangizni pul ishlaydigan premium brendga aylantiramiz ? 100%.",
      'hero.cta1':'$100?$1000 paketlar','hero.cta2':"Donat / To'lov",
      'hero.b1':'kattalar auditoriyasi','hero.b2':'loyiha / ishonch','hero.b3':'birinchi 100 mijoz',
      'hero.card':'Sayt ? AI ? YouTube ? Video','hero.scroll':"g'ildirak / swipe",
      'svc.ey':'02 / XIZMATLAR','svc.title':"Hammasi bitta joyda. <span class=\"grad\">Tanlang va o'sing.</span>",'svc.lead':"Sayt, AI, YouTube, video yoki kurs ? sizga kerakli yo'nalishni tanlang. Qolganini Artishok premium qiladi.",
      'svc.1.t':'Premium Web Sayt','svc.1.p':"Biznesingiz uchun sotuvchi, 3D animatsiyali, neon va prime dizaynli sayt. Huddi shunday ? yoki undan ham zo'r.",
      'svc.2.t':'AI Kurs & Boshqaruv','svc.2.p':"Sun'iy intellekt kursiga yoziling va AI larni qo'g'irchoqdek boshqaring. Amaliy, tushunarli, natijali.",
      'svc.3.t':'YouTube Kanal Buyurtma','svc.3.p':"YouTubedan pul topa oladigan kanalingizga buyurtma bering: strategiya, dizayn, kontent tizimi.",
      'svc.4.t':'Prime Video & Media','svc.4.p':"Prime sifatli videoga buyurtma bering. Brendingizga mos, e'tiborni tortadigan, professional natija.",
      'svc.5.t':'Web Sayt Kursi','svc.5.p':"Web sayt yaratish kursiga yoziling. Noldan real loyiha va daromadgacha yo'l.",
      'svc.6.t':"Donat / To'lov",'svc.6.p':"Artishok loyihalarini qo'llab-quvvatlang. Karta orqali xavfsiz va oson to'lov.",'svc.6.btn':"To'lov qilish",
      'aud.ey':'03 / AUDITORIYA','aud.title':"Kimlar uchun? <span class=\"grad\">Ambitsiyali kattalar uchun.</span>",'aud.lead':"18+ auditoriya: biznes egalari, ijodkorlar, bloggerlar va pul ishlashni jiddiy oladiganlar. Agar siz o'sishni xohlasangiz ? bu joy siz uchun.",
      'aud.p1':'Biznes egalari','aud.p2':'Blogerlar','aud.p3':'Startaplar','aud.p4':'Kurs sotuvchilar','aud.p5':'Freelancerlar',
      'aud.manifesto':"Siz bu saytdan o'zingizga kerakli sayt yarattirishingiz, Sun'iy intellekt AI kursiga yozilib AI larni qo'g'irchoqdek boshqarishingiz, YouTubedan pul topa oladigan kanalingizga buyurtma berishingiz, Prime sifatli videoga buyurtma berishingiz, eng kerakli saytlarni o'rganishingiz, Web sayt yaratish kursiga yozilishingiz mumkin bo'ladi. Hohlaganingizni tanlang ? va aloqa uchun: <b>TG @Artishok_M</b>",
      'res.ey':'04 / NATIJA','res.title':"Puliga arziydi. <span class=\"grad\">Hatto ortig'iga ham.</span>",'res.lead':"Biz \"shunchaki sayt\" qilmaymiz. Biz ishonch, brend va sotuv beradigan premium tajriba yaratamiz.",
      'res.m1':'Mijoz ishonchi','res.m2':"Dizayn ta'siri",'res.m3':'Tezlik hissi','res.b1':'Brend qiymati','res.b2':'Konversiya','res.b3':'Premium hissi','res.stamp':'100% NATIJA',
      'res.p1.t':'Prime dizayn','res.p1.p':"O'qishga oson, toza ierarxiya, lekin jonli va neon.",
      'res.p2.t':'3D + animatsiya','res.p2.p':"Har bir harakat ma'noli, \"crazy\" elementlar o'z joyida.",
      'res.p3.t':"Sotuvga yo'naltirilgan",'res.p3.p':'Tugma, taklif va aloqa ? mijozni harakatga olib keladi.',
      'res.p4.t':'Sizning brendingiz','res.p4.p':'Logo, rang, ovoz va uslub ? hammasi sizga mos.',
      'pr.ey':'05 / NARX','pr.title':'Aniq narx. <span class="grad">Premium qiymat.</span>','pr.lead':"Loyihangizga qarab $100 dan $1000 gacha. Qaysi paketni tanlamang ? natija premium bo'ladi.",
      'pr.offer.t':'Birinchi 100 ta mijoz uchun 50% chegirma!','pr.offer.p':'Shoshiling ? joylar soni cheklangan.',
      'pr.pay.t':"Karta orqali to'lov / Donat",'pr.pay.p':'Qudratov M (plastic karta egasi)','pr.copy':'Nusxa olish','pr.pay.note':"* Karta raqamini o'zingizning raqamingizga almashtiring (HTML ichida). To'lovdan so'ng skrinshotni Telegramga yuboring.",
      'pr.c1.r':'kichik loyiha','pr.from':'dan','pr.upto':'gacha','pr.c1.d':'Tez va sifatli start: landing, vizitka, promo sahifa.','pr.c1.1':'1 sahifali premium landing','pr.c1.2':'Mobil moslashuv','pr.c1.3':'CTA + aloqa tugmalari','pr.c1.4':'Neon animatsiya',
      'pr.c2.r':'eng mashhur','pr.c2.d':"Biznes uchun eng zo'r tanlov: to'liq premium sayt.",'pr.c2.1':"Ko'p bo'limli 3D sayt",'pr.c2.2':'Brend dizayn + animatsiya','pr.c2.3':"Sotuvga yo'naltirilgan struktura",'pr.c2.4':'Telegram/Instagram/YouTube CTA','pr.c2.5':'Ovozli premium interaktiv',
      'pr.c3.r':'maxsus loyiha','pr.c3.d':"Katta brend, murakkab 3D, maxsus effektlar va to'liq tizim.",'pr.c3.1':'Maxsus 3D / crazy animatsiya','pr.c3.2':"Ko'p sahifa / to'liq ekotizim",'pr.c3.3':'Brand + media + strategiya','pr.c3.4':'Individual premium yondashuv','pr.choose':'Tanlash',
      'ct.ey':'06 / ALOQA','ct.title':"G'oyangiz bormi? <span class=\"grad\">Biz uni portlatamiz.</span>",'ct.lead':"Biz sizga huddi shunday ? hattoki bundan ham zo'r saytni 100% yaratib beramiz. Hoziroq yozing.",
      'ct.phone':'Telefon','ct.form.t':'Buyurtma / Donat','ct.form.name':'Ism','ct.form.type':'Xizmat turi','ct.form.budget':'Byudjet','ct.form.msg':'Xabar','ct.form.send':'Telegramga yuborish','ct.form.note':'Tugma bosilganda Telegram ochiladi.',
      'foot.mid':"Biz sizga bundan ham zo'r saytni 100% yaratib beramiz.",
      'don.t':"Loyihani qo'llab-quvvatlang",'don.p':"Karta orqali to'lov qiling va skrinshotni Telegramga yuboring. Rahmat!",'don.owner':'Karta egasi','don.note':"Karta raqamini HTML/JS faylda o'zgartiring. To'lovdan keyin: @Artishok_M"
    },
    en: {
      'nav.home':'Home','nav.services':'Services','nav.audience':'Audience','nav.result':'Results','nav.price':'Pricing','nav.contact':'Contact',
      'cta.start':'Get started',
      'hero.ey':'ARTISHOK DIGITAL LAB',
      'hero.l1':'WE BUILD SITES',
      'hero.l2':'EVEN BETTER THAN THIS',
      'hero.l3':'FOR YOUR BRAND',
      'hero.lead':"Premium design, 3D animation, neon energy and a sales-driven structure. We turn your idea into a money-making premium brand ? 100%.",
      'hero.cta1':'$100?$1000 packages','hero.cta2':'Donate / Pay',
      'hero.b1':'adult audience','hero.b2':'projects / trust','hero.b3':'first 100 clients',
      'hero.card':'Web ? AI ? YouTube ? Video','hero.scroll':'scroll / swipe',
      'svc.ey':'02 / SERVICES','svc.title':'Everything in one place. <span class="grad">Choose and grow.</span>','svc.lead':'Website, AI, YouTube, video or courses ? pick what you need. Artishok makes it premium.',
      'svc.1.t':'Premium Website','svc.1.p':'A sales-focused website with 3D animation, neon and prime design for your business. Like this ? or even better.',
      'svc.2.t':'AI Course & Control','svc.2.p':'Join the AI course and learn to control AI tools like a pro. Practical, clear, results-driven.',
      'svc.3.t':'YouTube Channel Order','svc.3.p':'Order a YouTube channel built to earn: strategy, design, content system.',
      'svc.4.t':'Prime Video & Media','svc.4.p':'Order prime-quality video content tailored to your brand. Eye-catching and professional.',
      'svc.5.t':'Web Development Course','svc.5.p':'Learn to build websites from scratch to real projects and income.',
      'svc.6.t':'Donate / Payment','svc.6.p':'Support Artishok projects. Safe and easy card payment.','svc.6.btn':'Make a payment',
      'aud.ey':'03 / AUDIENCE','aud.title':'Who is it for? <span class="grad">Ambitious adults.</span>','aud.lead':'18+ audience: business owners, creators, bloggers and people serious about making money. If you want growth ? you are in the right place.',
      'aud.p1':'Business owners','aud.p2':'Bloggers','aud.p3':'Startups','aud.p4':'Course sellers','aud.p5':'Freelancers',
      'aud.manifesto':"Here you can order a custom website, join an AI course to control AI like a puppet master, order a YouTube channel that can earn money, order prime-quality video, learn top websites, or join a web development course. Choose what you want ? contact: <b>TG @Artishok_M</b>",
      'res.ey':'04 / RESULTS','res.title':'Worth every dollar. <span class="grad">And more.</span>','res.lead':'We don\'t build ?just a website?. We build a premium experience that creates trust, brand value and sales.',
      'res.m1':'Client trust','res.m2':'Design impact','res.m3':'Speed feel','res.b1':'Brand value','res.b2':'Conversion','res.b3':'Premium feel','res.stamp':'100% RESULT',
      'res.p1.t':'Prime design','res.p1.p':'Easy to read, clean hierarchy, but alive and neon.',
      'res.p2.t':'3D + animation','res.p2.p':'Every motion has meaning, with ?crazy? elements used in the right places.',
      'res.p3.t':'Built to sell','res.p3.p':'Buttons, offer and contact flow push the client to act.',
      'res.p4.t':'Your branding','res.p4.p':'Logo, colors, sound and style ? all tailored to you.',
      'pr.ey':'05 / PRICING','pr.title':'Clear price. <span class="grad">Premium value.</span>','pr.lead':'From $100 to $1000 depending on your project. Whatever you choose ? the result is premium.',
      'pr.offer.t':'50% OFF for the first 100 clients!','pr.offer.p':'Hurry ? limited spots.',
      'pr.pay.t':'Card payment / Donate','pr.pay.p':'Qudratov M (card owner)','pr.copy':'Copy','pr.pay.note':'* Replace the card number with your own (in HTML/JS). After payment, send a screenshot to Telegram.',
      'pr.c1.r':'small project','pr.from':'from','pr.upto':'up to','pr.c1.d':'Fast and quality start: landing, business card, promo page.','pr.c1.1':'1-page premium landing','pr.c1.2':'Mobile responsive','pr.c1.3':'CTA + contact buttons','pr.c1.4':'Neon animation',
      'pr.c2.r':'most popular','pr.c2.d':'The best choice for business: a full premium website.','pr.c2.1':'Multi-section 3D website','pr.c2.2':'Brand design + animation','pr.c2.3':'Sales-focused structure','pr.c2.4':'Telegram/Instagram/YouTube CTA','pr.c2.5':'Premium sound interactions',
      'pr.c3.r':'custom project','pr.c3.d':'Big brand, complex 3D, custom effects and full system.','pr.c3.1':'Custom 3D / crazy animation','pr.c3.2':'Multi-page / full ecosystem','pr.c3.3':'Brand + media + strategy','pr.c3.4':'Individual premium approach','pr.choose':'Choose',
      'ct.ey':'06 / CONTACT','ct.title':'Got an idea? <span class="grad">Let\'s blow it up.</span>','ct.lead':"We will build you a site like this ? or even better ? 100%. Message us now.",
      'ct.phone':'Phone','ct.form.t':'Order / Donate','ct.form.name':'Name','ct.form.type':'Service type','ct.form.budget':'Budget','ct.form.msg':'Message','ct.form.send':'Send to Telegram','ct.form.note':'Telegram will open when you press the button.',
      'foot.mid':'We will build you an even better website ? 100%.',
      'don.t':'Support the project','don.p':'Pay by card and send a screenshot to Telegram. Thank you!','don.owner':'Card owner','don.note':'Change the card number in HTML/JS. After payment: @Artishok_M'
    },
    ru: {
      'nav.home':'???????','nav.services':'??????','nav.audience':'?????????','nav.result':'?????????','nav.price':'????','nav.contact':'????????',
      'cta.start':'??????',
      'hero.ey':'ARTISHOK DIGITAL LAB',
      'hero.l1':'??????? ????',
      'hero.l2':'???? ????? ?????',
      'hero.l3':'??? ?????? ??????',
      'hero.lead':'???????-??????, 3D-????????, ???????? ??????? ? ?????????, ??????? ???????. ?? ?????????? ???? ???? ? ??????????? ?????, ??????? ???????? ?????? ? 100%.',
      'hero.cta1':'?????? $100?$1000','hero.cta2':'????? / ??????',
      'hero.b1':'???????? ?????????','hero.b2':'???????? / ???????','hero.b3':'?????? 100 ????????',
      'hero.card':'???? ? AI ? YouTube ? ?????','hero.scroll':'?????? / ?????',
      'svc.ey':'02 / ??????','svc.title':'??? ? ????? ?????. <span class="grad">????????? ? ???????.</span>','svc.lead':'????, AI, YouTube, ????? ??? ????? ? ???????? ??????. Artishok ??????? ??? ??????????.',
      'svc.1.t':'??????? ???-????','svc.1.p':'????????? ???? ? 3D-?????????, ?????? ? ???????-???????? ??? ?????? ???????. ????? ?? ? ??? ???? ?????.',
      'svc.2.t':'AI ???? ? ??????????','svc.2.p':'?????????? ?? ???? ?? ?? ? ????????? ????????? AI ??? ?????. ?????????, ???????, ?????????????.',
      'svc.3.t':'????? YouTube ??????','svc.3.p':'???????? YouTube-?????, ??????? ????? ????????? ?????: ?????????, ??????, ???????-???????.',
      'svc.4.t':'Prime ????? ? ?????','svc.4.p':'???????? ????? ???????-???????? ??? ??? ?????. ????, ???????????????, ????????.',
      'svc.5.t':'???? ?? ???????? ??????','svc.5.p':'????????? ????????? ????? ? ???? ?? ???????? ???????? ? ??????.',
      'svc.6.t':'????? / ??????','svc.6.p':'?????????? ??????? Artishok. ?????????? ? ??????? ?????? ??????.','svc.6.btn':'????????',
      'aud.ey':'03 / ?????????','aud.title':'??? ????? <span class="grad">??? ??????????? ????????.</span>','aud.lead':'????????? 18+: ????????? ???????, ????????, ??????? ? ??, ??? ???????? ????? ????????????. ???? ?????? ???? ? ??? ????.',
      'aud.p1':'????????? ???????','aud.p2':'???????','aud.p3':'????????','aud.p4':'???????? ??????','aud.p5':'??????????',
      'aud.manifesto':'????? ?? ?????? ???????? ?????? ????, ?????????? ?? AI-???? ? ????????? ?? ??? ????????, ???????? YouTube-?????, ??????? ????? ????????? ??????, ???????? ????? ???????-????????, ??????? ?????? ????? ??? ?????????? ?? ???? ?? ???-??????????. ????????? ? ? ??????: <b>TG @Artishok_M</b>',
      'res.ey':'04 / ?????????','res.title':'????? ????? ?????. <span class="grad">? ???? ??????.</span>','res.lead':'?? ?????? ?? ??????? ?????. ?? ??????? ??????????? ????, ??????? ???? ???????, ????? ? ???????.',
      'res.m1':'??????? ????????','res.m2':'???? ???????','res.m3':'???????? ????????','res.b1':'???????? ??????','res.b2':'?????????','res.b3':'???????-????????','res.stamp':'100% ?????????',
      'res.p1.t':'???????-??????','res.p1.p':'????? ??????, ?????? ????????, ?? ???? ? ???????.',
      'res.p2.t':'3D + ????????','res.p2.p':'?????? ???????? ?? ???????, ?crazy? ???????? ? ?????? ??????.',
      'res.p3.t':'???????? ?? ???????','res.p3.p':'??????, ????? ? ???????? ????? ??????? ? ????????.',
      'res.p4.t':'??? ????????','res.p4.p':'???????, ?????, ???? ? ????? ? ??? ??? ???.',
      'pr.ey':'05 / ????','pr.title':'?????? ????. <span class="grad">???????-????????.</span>','pr.lead':'?? $100 ?? $1000 ? ??????????? ?? ???????. ????? ????? ? ??????????? ?????????.',
      'pr.offer.t':'?????? 50% ??? ?????? 100 ????????!','pr.offer.p':'??????? ? ????? ??????????.',
      'pr.pay.t':'?????? ?????? / ?????','pr.pay.p':'Qudratov M (???????? ?????)','pr.copy':'??????????','pr.pay.note':'* ???????? ????? ????? ?? ???? (? HTML/JS). ????? ?????? ????????? ???????? ? Telegram.',
      'pr.c1.r':'????????? ??????','pr.from':'??','pr.upto':'??','pr.c1.d':'??????? ? ???????????? ?????: ???????, ???????, ?????.','pr.c1.1':'1 ???????-???????','pr.c1.2':'????????? ?????????','pr.c1.3':'CTA + ?????? ?????','pr.c1.4':'???????? ????????',
      'pr.c2.r':'????? ??????????','pr.c2.d':'?????? ????? ??? ???????: ??????????? ???????-????.','pr.c2.1':'????? ?????? + 3D','pr.c2.2':'?????-?????? + ????????','pr.c2.3':'????????? ??? ??????','pr.c2.4':'Telegram/Instagram/YouTube CTA','pr.c2.5':'??????? ???? ? ??????????',
      'pr.c3.r':'?????? ??????','pr.c3.d':'??????? ?????, ??????? 3D, ??????????? ? ?????? ???????.','pr.c3.1':'?????? 3D / crazy ????????','pr.c3.2':'????? ??????? / ??????????','pr.c3.3':'????? + ????? + ?????????','pr.c3.4':'?????????????? ???????-??????','pr.choose':'???????',
      'ct.ey':'06 / ????????','ct.title':'???? ????? <span class="grad">?? ?? ???????.</span>','ct.lead':'?? ??????? ??? ????? ?? ? ??? ???? ????? ? ???? ?? 100%. ?????? ????? ??????.',
      'ct.phone':'???????','ct.form.t':'????? / ?????','ct.form.name':'???','ct.form.type':'??? ??????','ct.form.budget':'??????','ct.form.msg':'?????????','ct.form.send':'????????? ? Telegram','ct.form.note':'??? ??????? ????????? Telegram.',
      'foot.mid':'?? ??????? ??? ??? ?????? ???? ? 100%.',
      'don.t':'?????????? ??????','don.p':'???????? ?????? ? ????????? ???????? ? Telegram. ???????!','don.owner':'???????? ?????','don.note':'???????? ????? ????? ? HTML/JS. ????? ??????: @Artishok_M'
    }
  };

  function applyLang(lang){
    const dict = I18N[lang] || I18N.uz;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if(dict[k] != null) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const k = el.getAttribute('data-i18n-html');
      if(dict[k] != null) el.innerHTML = dict[k];
    });
    langBtns.forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    localStorage.setItem('artishok_lang', lang);
  }

  /* -------------------- AUDIO (satisfying) -------------------- */
  let audioCtx = null;
  let soundOn = true;
  function ensureAudio(){
    if(!audioCtx){ const AC = window.AudioContext || window.webkitAudioContext; if(AC) audioCtx = new AC(); }
    if(audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(()=>{});
  }
  function noiseBurst(out, t, dur, vol, lp, hp){
    const n = Math.floor(audioCtx.sampleRate * dur);
    const b = audioCtx.createBuffer(1, n, audioCtx.sampleRate);
    const d = b.getChannelData(0);
    for(let i=0;i<n;i++) d[i] = Math.random()*2-1;
    const s = audioCtx.createBufferSource(); s.buffer = b;
    const f = audioCtx.createBiquadFilter(); f.type='bandpass'; f.frequency.setValueAtTime(lp,t); f.Q.value = 0.7;
    const g = audioCtx.createGain(); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur);
    s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t+dur);
  }
  function tone(out, t, type, f0, f1, dur, vol){
    const o = audioCtx.createOscillator(); const g = audioCtx.createGain();
    o.type = type; o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(Math.max(40,f1), t+dur);
    g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+0.01); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g); g.connect(out); o.start(t); o.stop(t+dur+0.02);
  }
  function sfx(kind='tap'){
    if(!soundOn) return;
    ensureAudio(); if(!audioCtx) return;
    const t = audioCtx.currentTime;
    const master = audioCtx.createGain(); master.gain.value = 0.9; master.connect(audioCtx.destination);
    // gentle limiter via compressor
    const comp = audioCtx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.knee.value = 20; comp.ratio.value = 6; comp.attack.value = 0.003; comp.release.value = 0.2;
    comp.connect(master);
    const out = comp;

    if(kind === 'tap'){
      // super satisfying "pop + click" (soft but addictive)
      tone(out, t, 'sine', 520, 160, 0.09, 0.18);
      tone(out, t, 'triangle', 1400, 520, 0.03, 0.05);
      noiseBurst(out, t, 0.035, 0.06, 2200, 900);
    } else if(kind === 'nav'){
      // whoosh + deep pop for scene change
      tone(out, t, 'sine', 220, 70, 0.18, 0.2);
      tone(out, t, 'sawtooth', 900, 180, 0.07, 0.035);
      noiseBurst(out, t, 0.12, 0.09, 1800, 500);
      // tiny sparkle
      tone(out, t+0.03, 'sine', 1800, 900, 0.08, 0.03);
    } else if(kind === 'success'){
      tone(out, t, 'sine', 440, 660, 0.08, 0.12);
      tone(out, t+0.08, 'sine', 660, 990, 0.12, 0.12);
      noiseBurst(out, t, 0.03, 0.03, 2500, 1200);
    } else if(kind === 'heavy'){
      tone(out, t, 'sine', 140, 45, 0.2, 0.24);
      tone(out, t, 'triangle', 1200, 260, 0.05, 0.05);
      noiseBurst(out, t, 0.08, 0.08, 1400, 300);
    }
  }

  function setSound(on){
    soundOn = !!on;
    if(soundBtn){ soundBtn.setAttribute('aria-pressed', String(soundOn)); soundBtn.style.opacity = soundOn ? '1' : '.55'; }
    localStorage.setItem('artishok_sound', soundOn ? '1':'0');
  }

  /* -------------------- THEME -------------------- */
  function applyTheme(mode){
    // mode: 'dark' | 'light' | 'system'
    let actual = mode;
    if(mode === 'system'){
      const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
      actual = prefersLight ? 'light' : 'dark';
    }
    document.documentElement.setAttribute('data-theme', actual);
    document.documentElement.dataset.themeMode = mode;
    localStorage.setItem('artishok_theme', mode);
  }
  function cycleTheme(){
    const cur = localStorage.getItem('artishok_theme') || 'dark';
    const next = cur === 'dark' ? 'light' : (cur === 'light' ? 'system' : 'dark');
    applyTheme(next);
    showToast(next === 'system' ? 'Theme: system' : (next === 'light' ? 'Theme: light' : 'Theme: dark'));
  }

  /* -------------------- TOAST -------------------- */
  let toastEl = null;
  let toastTimer = null;
  function showToast(msg){
    if(!toastEl){
      toastEl = document.createElement('div');
      toastEl.style.position='fixed'; toastEl.style.left='50%'; toastEl.style.bottom='28px'; toastEl.style.transform='translateX(-50%) translateY(16px)';
      toastEl.style.padding='12px 18px'; toastEl.style.borderRadius='14px'; toastEl.style.background='rgba(10,10,20,.9)';
      toastEl.style.border='1px solid rgba(53,242,255,.35)'; toastEl.style.color='#F6F6FB'; toastEl.style.font='700 13px/1.2 Manrope, sans-serif';
      toastEl.style.zIndex='999'; toastEl.style.boxShadow='0 16px 40px rgba(0,0,0,.4)'; toastEl.style.opacity='0';
      toastEl.style.transition='all .25s ease'; toastEl.style.pointerEvents='none'; toastEl.style.backdropFilter='blur(10px)';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.style.opacity='1'; toastEl.style.transform='translateX(-50%) translateY(0)';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>{ toastEl.style.opacity='0'; toastEl.style.transform='translateX(-50%) translateY(16px)'; }, 1800);
  }
  window.showToast = showToast;

  /* -------------------- 3D SCENE TRANSITIONS (mixed, Lusion-inspired feel) -------------------- */
  // Each transition uses a different 3D motion depending on target index
  function layoutScenes(dir){
    scenes.forEach((s, i) => {
      const d = i - current;
      s.classList.toggle('is-active', i === current);
      let tx=0, ty=0, tz=0, rx=0, ry=0, rz=0, sc=1, op=0, blur=2;
      const abs = Math.abs(d);

      if(d === 0){
        tx=0; ty=0; tz=0; rx=0; ry=0; rz=0; sc=1; op=1; blur=0;
      } else if(d < 0){
        // past: fly up and away with slight rotation
        const p = Math.min(abs,3);
        const variant = i % 3;
        if(variant===0){ // tilt back and up
          ry = -35*p; rx = 25*p; tz = -520*p; ty = -60*p; rz = -2*p;
        } else if(variant===1){ // cube turn left
          ry = -75*p; tz = -480*p; tx = -6*p; rx = 6*p;
        } else { // drop deep
          rx = 55*p; tz = -600*p; ty = -30*p; ry = 10*p;
        }
        sc = 1 - p*0.06; op = 0; blur = 3;
        s.style.transformOrigin = variant===1 ? '0% 50%' : '50% 100%';
      } else {
        // future: waiting in depth
        const n = Math.min(d,4);
        const variant = i % 3;
        if(variant===0){ // stacked cards below
          ty = 55*n; tz = -380*n; rx = -28*n; ry = 8*n; sc = 1 - n*0.05;
        } else if(variant===1){ // rotated right wall
          ry = 65*n; tz = -460*n; tx = 6*n; rx = -5*n; sc = 1 - n*0.05;
        } else { // deep tunnel
          tz = -520*n; sc = 1 - n*0.08; rx = -10*n; rz = n*1.5;
        }
        op = n===1 ? 0.16 : (n===2 ? 0.06 : 0);
        blur = n===1 ? 1.5 : 3;
        s.style.transformOrigin = variant===1 ? '100% 50%' : '50% 50%';
      }

      s.style.transform = `translate3d(${tx}${typeof tx==='number' && Math.abs(tx)<=10 && d!==0 && i%3===1 ? '%' : 'px'}, ${ty}px, ${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
      s.style.opacity = String(op);
      s.style.filter = blur ? `blur(${blur}px)` : 'none';
      s.style.zIndex = String(i===current ? 20 : 10-abs);
      s.style.pointerEvents = i===current ? 'auto' : 'none';
    });

    // rail
    railDots.forEach((d,i)=> d.classList.toggle('active', i===current));
    const pct = total<=1 ? 100 : (current/(total-1))*100;
    if(railFill) railFill.style.height = pct + '%';

    // hash
    const id = scenes[current] && scenes[current].id;
    if(id) history.replaceState(null,'','#'+id);

    // counters when result visible
    if(id === 'result') runCounters();
  }

  function goTo(index, fromUser=true){
    const next = Math.max(0, Math.min(total-1, index));
    if(next === current || lock) return;
    const dir = next > current ? 1 : -1;
    lock = true; wheelAcc = 0;

    // outgoing animation (direction + destination flavor)
    const out = scenes[current];
    const variant = next % 3;
    out.style.transition = 'transform .85s cubic-bezier(.22,1,.36,1), opacity .65s ease, filter .65s ease';
    if(dir > 0){
      if(variant===0){
        out.style.transformOrigin='50% 0%';
        out.style.transform='translate3d(0,-80px,-620px) rotateX(70deg) rotateY(-12deg) scale(.86)';
      } else if(variant===1){
        out.style.transformOrigin='0% 50%';
        out.style.transform='translate3d(-12%,-20px,-560px) rotateX(8deg) rotateY(-78deg) scale(.88)';
      } else {
        out.style.transformOrigin='50% 50%';
        out.style.transform='translate3d(0,0,-900px) rotateX(8deg) rotateZ(-6deg) scale(.7)';
      }
    } else {
      if(variant===0){
        out.style.transformOrigin='50% 100%';
        out.style.transform='translate3d(0,90px,-520px) rotateX(-55deg) rotateY(10deg) scale(.9)';
      } else if(variant===1){
        out.style.transformOrigin='100% 50%';
        out.style.transform='translate3d(12%,20px,-560px) rotateX(-6deg) rotateY(78deg) scale(.88)';
      } else {
        out.style.transformOrigin='50% 50%';
        out.style.transform='translate3d(0,60px,-420px) rotateX(-20deg) scale(.92)';
      }
    }
    out.style.opacity='0'; out.style.filter='blur(4px)';

    if(fromUser) sfx('nav');
    current = next;
    requestAnimationFrame(()=> layoutScenes(dir));
    setTimeout(()=>{ lock=false; }, DUR);
  }

  function goNext(){ goTo(current+1); }
  function goPrev(){ goTo(current-1); }

  /* -------------------- INPUTS -------------------- */
  window.addEventListener('wheel', (e) => {
    const tag = (e.target.tagName||'').toLowerCase();
    if(['textarea','select','input'].includes(tag)) return;
    if(donateModal && donateModal.classList.contains('open')) return;
    e.preventDefault();
    if(lock) return;
    wheelAcc += e.deltaY;
    const th = 55;
    if(Math.abs(wheelAcc) >= th){
      if(wheelAcc > 0) goNext(); else goPrev();
      wheelAcc = 0;
    }
  }, {passive:false});

  window.addEventListener('touchstart', (e)=>{ if(e.touches.length===1) touchY = e.touches[0].clientY; }, {passive:true});
  window.addEventListener('touchend', (e)=>{
    if(lock) return;
    if(donateModal && donateModal.classList.contains('open')) return;
    const endY = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0].clientY : touchY;
    const dy = touchY - endY;
    if(Math.abs(dy) > 45){ if(dy>0) goNext(); else goPrev(); }
  }, {passive:true});

  window.addEventListener('keydown', (e) => {
    if(donateModal && donateModal.classList.contains('open')){
      if(e.key === 'Escape') closeDonate();
      return;
    }
    const tag = (e.target.tagName||'').toLowerCase();
    if(['textarea','select','input'].includes(tag)) return;
    if(['ArrowDown','PageDown',' '].includes(e.key)){ e.preventDefault(); goNext(); }
    else if(['ArrowUp','PageUp'].includes(e.key)){ e.preventDefault(); goPrev(); }
    else if(e.key === 'Home'){ e.preventDefault(); goTo(0); }
    else if(e.key === 'End'){ e.preventDefault(); goTo(total-1); }
  });

  /* -------------------- NAV / CLICKS -------------------- */
  function closeMobile(){
    if(!mobileMenu) return;
    mobileMenu.classList.remove('open');
    burger && burger.classList.remove('open');
    burger && burger.setAttribute('aria-expanded','false');
  }
  if(burger && mobileMenu){
    burger.addEventListener('click', ()=>{ ensureAudio(); sfx('tap'); const open = mobileMenu.classList.toggle('open'); burger.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); });
  }

  goTriggers.forEach(el => {
    el.addEventListener('click', (e) => {
      const id = el.getAttribute('data-go');
      if(!id) return;
      e.preventDefault();
      const idx = scenes.findIndex(s => s.id === id);
      if(idx >= 0){
        sfx('nav');
        goTo(idx);
        closeMobile();
      }
    });
  });

  // generic satisfying click for all buttons/links
  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('button, .btn, .channel, .chip, .icon-btn, .rail-dot, .idx, .mm-link, .nav-link');
    if(!btn) return;
    // don't double-play for data-go (handled on click) - but pointerdown gives immediate feedback
    if(!btn.hasAttribute('data-go')) ensureAudio();
  }, {passive:true});
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button, .btn, .channel, .chip, .icon-btn, .rail-dot, .mm-link, .nav-link, .copy-row button');
    if(!btn) return;
    // ripple
    const rect = btn.getBoundingClientRect();
    const rip = document.createElement('span');
    rip.className = 'rip';
    const size = Math.max(rect.width, rect.height);
    rip.style.width = rip.style.height = size + 'px';
    rip.style.left = (e.clientX - rect.left - size/2) + 'px';
    rip.style.top  = (e.clientY - rect.top - size/2) + 'px';
    btn.appendChild(rip);
    rip.addEventListener('animationend', ()=> rip.remove());
    // sound (if not a nav trigger which already plays nav)
    if(!btn.hasAttribute('data-go') && !btn.id?.startsWith('copy') && btn.id !== 'modalClose'){
      sfx('tap');
    }
  });

  /* -------------------- MAGNETIC -------------------- */
  const magnets = Array.from(document.querySelectorAll('.magnet, .btn, .icon-btn, .chip, .rail-dot, .channel'));
  magnets.forEach(el => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width/2);
      const y = e.clientY - (r.top + r.height/2);
      const strength = el.classList.contains('rail-dot') ? 0.25 : 0.28;
      // don't fight tilt3d transform too aggressively; only for small controls
      if(el.classList.contains('tilt3d')) return;
      el.style.transform = `translate(${x*strength}px, ${y*strength}px)`;
    });
    el.addEventListener('pointerleave', () => {
      if(el.classList.contains('tilt3d')) return;
      el.style.transform = '';
    });
  });

  /* -------------------- TILT 3D -------------------- */
  const tilts = Array.from(document.querySelectorAll('.tilt3d'));
  tilts.forEach(card => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 10;
      const ry = (px - 0.5) * 10;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      // move glow
      const glow = card.querySelector('.p-glow, .hero-card-glow');
      if(glow){
        glow.style.left = (px*100 - 30) + '%';
        glow.style.top = (py*100 - 30) + '%';
        glow.style.right = 'auto';
      }
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  /* -------------------- COUNTERS -------------------- */
  let counted = false;
  function runCounters(){
    if(counted) return; counted = true;
    document.querySelectorAll('.count[data-target]').forEach(el => {
      const target = parseFloat(el.getAttribute('data-target'));
      const suf = el.getAttribute('data-suf') || '';
      const dec = parseInt(el.getAttribute('data-dec') || '0', 10);
      const dur = 1500; const start = performance.now();
      function tick(now){
        const p = Math.min(1, (now-start)/dur);
        const e = 1 - Math.pow(1-p,3);
        const v = target * e;
        el.textContent = (dec ? v.toFixed(dec) : Math.round(v).toString()) + suf;
        if(p < 1) requestAnimationFrame(tick);
        else el.textContent = (dec ? target.toFixed(dec) : String(target)) + suf;
      }
      requestAnimationFrame(tick);
    });
  }

  /* -------------------- DONATE MODAL -------------------- */
  function openDonateModal(){
    if(!donateModal) return;
    donateModal.classList.add('open');
    donateModal.setAttribute('aria-hidden','false');
    sfx('success');
  }
  function closeDonate(){
    if(!donateModal) return;
    donateModal.classList.remove('open');
    donateModal.setAttribute('aria-hidden','true');
  }
  openDonate && openDonate.addEventListener('click', (e)=>{ e.preventDefault(); openDonateModal(); });
  openDonate2 && openDonate2.addEventListener('click', (e)=>{ e.preventDefault(); openDonateModal(); });
  modalBackdrop && modalBackdrop.addEventListener('click', closeDonate);
  modalClose && modalClose.addEventListener('click', ()=>{ sfx('tap'); closeDonate(); });

  /* -------------------- COPY CARD -------------------- */
  function copyCardNumber(){
    const num = CARD_NUMBER;
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(num).then(()=>{ sfx('success'); showToast('Karta raqami nusxalandi!'); }).catch(()=> fallbackCopy(num));
    } else { fallbackCopy(num); }
  }
  function fallbackCopy(text){
    const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
    try{ document.execCommand('copy'); sfx('success'); showToast('Karta raqami nusxalandi!'); } catch(e){ showToast('Nusxa olishda xatolik'); }
    ta.remove();
  }
  copyCard && copyCard.addEventListener('click', (e)=>{ e.preventDefault(); copyCardNumber(); });
  copyCard2 && copyCard2.addEventListener('click', (e)=>{ e.preventDefault(); copyCardNumber(); });

  /* -------------------- SOUND / THEME / LANG -------------------- */
  soundBtn && soundBtn.addEventListener('click', ()=>{ ensureAudio(); setSound(!soundOn); if(soundOn) sfx('success'); showToast(soundOn ? 'Sound: ON' : 'Sound: OFF'); });
  themeBtn && themeBtn.addEventListener('click', ()=>{ ensureAudio(); sfx('tap'); cycleTheme(); });
  langBtns.forEach(btn => btn.addEventListener('click', ()=>{ sfx('tap'); applyLang(btn.dataset.lang || 'uz'); showToast('Lang: ' + (btn.dataset.lang||'uz').toUpperCase()); }));

  /* -------------------- FORM -> TELEGRAM -------------------- */
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      sfx('heavy');
      const fd = new FormData(form);
      const name = (fd.get('name')||'').toString().trim();
      const service = (fd.get('service')||'').toString().trim();
      const budget = (fd.get('budget')||'').toString().trim();
      const message = (fd.get('message')||'').toString().trim();
      if(!name){
        formNote.textContent = 'Iltimos, ismingizni kiriting / Please enter your name';
        formNote.className = 'cform-note';
        form.querySelector('[name="name"]').focus();
        sfx('tap');
        return;
      }
      const text =
`Salom, Artishok!%0A%0A`+
`Ism: ${encodeURIComponent(name)}%0A`+
`Xizmat: ${encodeURIComponent(service||'-')}%0A`+
`Byudjet: ${encodeURIComponent(budget||'-')}%0A%0A`+
`Xabar: ${encodeURIComponent(message||'-')}`;
      window.open(`https://t.me/${TG_USER}?text=${text}`,'_blank');
      formNote.textContent = 'Telegram ochildi! @Artishok_M ga yozing.';
      formNote.className = 'cform-note ok';
      sfx('success');
    });
  }

  /* -------------------- FX CANVAS (particles + connections) -------------------- */
  const fx = document.getElementById('fx');
  if(fx){
    const ctx = fx.getContext('2d');
    let W=0,H=0,DPR=1,pts=[],mouse={x:-999,y:-999};
    function resize(){
      DPR = Math.min(window.devicePixelRatio||1, 2);
      W = window.innerWidth; H = window.innerHeight;
      fx.width = Math.floor(W*DPR); fx.height = Math.floor(H*DPR);
      ctx.setTransform(DPR,0,0,DPR,0,0);
    }
    window.addEventListener('resize', resize); resize();
    const colors = ['rgba(124,255,107,','rgba(53,242,255,','rgba(255,94,219,','rgba(255,216,106,'];
    function mk(){
      return {x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.2+0.4,vx:(Math.random()-0.5)*0.28,vy:(Math.random()-0.5)*0.28,a:Math.random()*0.45+0.12,c:colors[Math.floor(Math.random()*colors.length)]};
    }
    for(let i=0;i<90;i++) pts.push(mk());
    window.addEventListener('pointermove', (e)=>{ mouse.x=e.clientX; mouse.y=e.clientY; }, {passive:true});
    function frame(){
      ctx.clearRect(0,0,W,H);
      // ambient blobs
      const g1 = ctx.createRadialGradient(W*0.78,H*0.2,0,W*0.78,H*0.2,Math.max(W,H)*0.34);
      g1.addColorStop(0,'rgba(53,242,255,0.08)'); g1.addColorStop(1,'rgba(53,242,255,0)');
      ctx.fillStyle=g1; ctx.fillRect(0,0,W,H);
      const g2 = ctx.createRadialGradient(W*0.18,H*0.75,0,W*0.18,H*0.75,Math.max(W,H)*0.28);
      g2.addColorStop(0,'rgba(255,94,219,0.06)'); g2.addColorStop(1,'rgba(255,94,219,0)');
      ctx.fillStyle=g2; ctx.fillRect(0,0,W,H);

      for(const p of pts){
        p.x+=p.vx; p.y+=p.vy;
        if(p.x<-10) p.x=W+10; if(p.x>W+10) p.x=-10;
        if(p.y<-10) p.y=H+10; if(p.y>H+10) p.y=-10;
        const dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.hypot(dx,dy);
        if(d<130){ p.x += dx/d*0.7; p.y += dy/d*0.7; }
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle = p.c + p.a + ')';
        ctx.fill();
      }
      for(let i=0;i<pts.length;i++){
        for(let j=i+1;j<pts.length;j++){
          const a=pts[i], b=pts[j];
          const dx=a.x-b.x, dy=a.y-b.y, d2=dx*dx+dy*dy;
          if(d2 < 150*150){
            const al=(1-d2/(150*150))*0.10;
            ctx.strokeStyle = a.c + al + ')';
            ctx.lineWidth=1;
            ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
          }
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* -------------------- INIT -------------------- */
  // set card number
  if(cardNumberInput) cardNumberInput.value = CARD_NUMBER;
  if(donNum) donNum.textContent = CARD_NUMBER;

  // theme
  const savedTheme = localStorage.getItem('artishok_theme') || 'dark';
  applyTheme(savedTheme);
  if(savedTheme === 'system' && window.matchMedia){
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ()=>{ if((localStorage.getItem('artishok_theme')||'dark')==='system') applyTheme('system'); });
  }

  // sound
  const savedSound = localStorage.getItem('artishok_sound');
  setSound(savedSound === null ? true : savedSound === '1');

  // lang
  const savedLang = localStorage.getItem('artishok_lang') || 'uz';
  applyLang(savedLang);

  // scenes initial
  scenes.forEach(s => { s.style.transition = 'transform 1s cubic-bezier(.22,1,.36,1), opacity .8s ease, filter .8s ease'; });
  // hash
  const hash = (location.hash||'').replace('#','');
  const idx = scenes.findIndex(s => s.id === hash);
  current = idx >= 0 ? idx : 0;
  layoutScenes(0);
  // force active visible
  scenes.forEach((s,i)=>{ if(i===current){ s.style.opacity='1'; s.style.filter='none'; s.style.transform='translate3d(0,0,0) rotateX(0) rotateY(0) rotateZ(0) scale(1)'; } });

  // expose
  window.artishok = {goTo, goNext, goPrev, applyLang, applyTheme, setSound};

})();
