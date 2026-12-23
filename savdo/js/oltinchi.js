/* ==========================================================================
   JOHA CREATIVE AI STUDIO — JS ARCHITECTURE & INTERACTIVE ENGINES
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. DICTIONARY & I18N SYSTEM (UZ, EN, RU)
     ------------------------------------------------------------------------ */
  const DICT = {
    uz: {
      "nav.home": "Bosh sahifa",
      "nav.services": "Xizmatlar",
      "nav.showcase": "Portfolio",
      "nav.tech": "Texnologiyalar",
      "nav.pricing": "Narxlar",
      "nav.contact": "Aloqa",
      "hdr.cta": "Loyihani boshlash",

      "hero.badge": "JOHA CREATIVE AI STUDIO v3.0",
      "hero.title1": "RAQAMLI KELAJAKNI",
      "hero.title2": "BIZ BILAN YARATING.",
      "hero.desc": "Joha Studio — zamonaviy Web3, Sun'iy Intelekt va 3D interaktiv yechimlar markazi. Cheksiz dizayn, super tezkorlik va yuqori darajadagi foydalanuvchi tajribasi.",
      "hero.btn1": "Portfolioni ko'rish",
      "hero.btn2": "Xizmatlarimiz",
      "hero.stat1": "Muvaffaqiyatli loyiha",
      "hero.stat2": "Sifat va Mijoz Rizo",
      "hero.stat3": "Professional Yordam",
      "hero.scroll": "Pastga suring",

      "services.badge": "02 / XIZMATLAR",
      "services.title": "Innovatsion Raqamli <span class=\"text-gradient\">Yechimlar</span>",
      "services.sub": "Har bir loyiha uchun eksklyuziv dizayn va ilg'or dasturlash texnologiyalari.",

      "srv.1.title": "3D Web & Interaktiv Saytlar",
      "srv.1.desc": "Three.js, WebGL va CSS3D yordamida harakatdagi, animatsiyaga boy va unutilmas saytlar yaratish.",
      "srv.1.f1": "✓ WebGL Renderers",
      "srv.1.f2": "✓ Micro-animations & Motion",
      "srv.1.f3": "✓ Interactive Audio & Sound FX",

      "srv.2.title": "Sun'iy Intelekt Integratsiyasi",
      "srv.2.desc": "OpenAI, Claude, Fal.ai va Custom API lar orqali aqlli botlar, generatorlar va AI platformalar.",
      "srv.2.f1": "✓ Custom AI Prompting",
      "srv.2.f2": "✓ Real-time AI Generation",
      "srv.2.f3": "✓ Multi-modal API Connections",

      "srv.3.title": "UI/UX Prime Dizayn",
      "srv.3.desc": "Mukammal ranglar balansi, tipografika va qulay interfeys. Mobil va desktop moslashuvchanlik.",
      "srv.3.f1": "✓ Responsive Fluid Layout",
      "srv.3.f2": "✓ Glassmorphism & Neon Design",
      "srv.3.f3": "✓ User-centric Experience",

      "srv.4.title": "Yuqori Tezlik va SEO",
      "srv.4.desc": "Lighthouse 100/100 ko'rsatkichlari, qidiruv tizimlarida yuqori o'rinlar va tezkor yuklanish.",
      "srv.4.f1": "✓ Speed Optimization",
      "srv.4.f2": "✓ Modern Web Standards",
      "srv.4.f3": "✓ Security & Clean Architecture",

      "showcase.badge": "03 / PORTFOLIO",
      "showcase.title": "Tanlangan <span class=\"text-gradient\">Loyihalar</span>",
      "filter.all": "Barchasi",
      "filter.web3": "Web3 & 3D",
      "filter.ai": "AI Apps",
      "filter.ui": "UI/UX",
      "pf.1.desc": "3D Varoqlash va neon vizual effektli zamonaviy agentlik platformasi.",
      "pf.2.desc": "Text-to-Video va Image-to-Video generatsiya tizimi. 2K sifat va API ulanish.",
      "pf.3.desc": "Real-vaqt analitikasi, 3D aylanuvchi panellar va WebAudio sintez soundbar.",
      "pf.4.desc": "Zarrachalar generatori va interaktiv audio-vizual immersiv olam.",
      "pf.view": "Ko'rish",

      "tech.badge": "04 / TEXNOLOGIYALAR",
      "tech.title": "Barcha Qurilmalarda <span class=\"text-gradient\">Kuchsiz Tezlik</span>",
      "tech.sub": "Biz eng so'nggi zamonaviy kutubxonalar va sinovdan o'tgan freymvorklardan foydalanamiz.",
      "tech.1.title": "HTML5, CSS3D & Canvas FX",
      "tech.1.desc": "Hardware-accelerated animatsiyalar, zarrachalar fizikasi va 60 FPS silliqlik.",
      "tech.2.title": "Web Audio API Sound Engine",
      "tech.2.desc": "Tugmalar uchun yoqimli WebAudio sintezi va moslashuvchan ambient musiqa pleyeri.",
      "tech.3.title": "Multi-Language i18n Engine",
      "tech.3.desc": "O'zbek, Ingliz va Rus tillari o'rtasida bir zumda va silliq almashish imkoniyati.",

      "pricing.badge": "05 / NARXLAR",
      "pricing.title": "Qulay va <span class=\"text-gradient\">Shaffof Tariflar</span>",
      "pricing.sub": "Sizning loyihangiz miqyosiga mos keladigan eng ma'qul rejani tanlang.",
      "pr.hot": "TAVSIYA ETILADI",
      "pr.starter.tag": "START",
      "pr.starter.title": "Boshlang'ich",
      "pr.per": "/ bir marta",
      "pr.s.1": "✓ Prime Responsive Dizayn",
      "pr.s.2": "✓ 3-5 ta Interaktiv Sahifa",
      "pr.s.3": "✓ WebAudio Ovoz Effektlari",
      "pr.s.4": "✓ Ko'p tillik (UZ / EN)",
      "pr.s.5": "✓ SEO Boshlang'ich Sozlama",
      "pr.pro.tag": "PRO 3D",
      "pr.pro.title": "Professional 3D",
      "pr.p.1": "✓ Cheksiz 3D Vizual & Animatsiyalar",
      "pr.p.2": "✓ Full Multi-Language (UZ/EN/RU)",
      "pr.p.3": "✓ AI Engine Integratsiyasi",
      "pr.p.4": "✓ Sound SFX + Custom Soundtrack",
      "pr.p.5": "✓ Ustuvor 24/7 Qo'llab-quvvatlash",
      "pr.ent.tag": "ENTERPRISE",
      "pr.ent.title": "Individual",
      "pr.ent.val": "Kelishuv",
      "pr.e.1": "✓ Murakkab Ekosistema & Web3",
      "pr.e.2": "✓ Maxsus AI Modellar Integratsiyasi",
      "pr.e.3": "✓ Yopiq Server & Custom API",
      "pr.e.4": "✓ Shaxsiy Menejer & Texnik Jamoa",
      "pr.cta": "Buyurtma berish",
      "pr.ent.cta": "Bog'lanish",

      "contact.badge": "06 / ALOQA",
      "contact.title": "G'oyangizni <span class=\"text-gradient\">Muhokama Qilamiz</span>",
      "contact.sub": "Savollaringiz bormi yoki yangi loyiha boshlamoqchimisiz? Biz bilan ijtimoiy tarmoqlar yoki forma orqali bog'laning.",
      "contact.phone": "Telefon",
      "form.title": "Xabar Qoldirish",
      "form.name": "Ismingiz",
      "form.contact": "Bog'lanish (Telegram / Phone)",
      "form.msg": "Loyiha haqida batafsil",
      "form.submit": "Yuborish",
      "footer.motto": "Prime Visuals & Next-Gen Architecture"
    },

    en: {
      "nav.home": "Home",
      "nav.services": "Services",
      "nav.showcase": "Portfolio",
      "nav.tech": "Technologies",
      "nav.pricing": "Pricing",
      "nav.contact": "Contact",
      "hdr.cta": "Start Project",

      "hero.badge": "JOHA CREATIVE AI STUDIO v3.0",
      "hero.title1": "BUILD THE DIGITAL",
      "hero.title2": "FUTURE WITH US.",
      "hero.desc": "Joha Studio — Hub for next-gen Web3, Artificial Intelligence & 3D Interactive experiences. Boundary-pushing design, ultra speed, and top-tier UX.",
      "hero.btn1": "View Portfolio",
      "hero.btn2": "Our Services",
      "hero.stat1": "Completed Projects",
      "hero.stat2": "Client Satisfaction",
      "hero.stat3": "Professional Support",
      "hero.scroll": "Scroll Down",

      "services.badge": "02 / SERVICES",
      "services.title": "Innovative Digital <span class=\"text-gradient\">Solutions</span>",
      "services.sub": "Exclusive design and cutting-edge engineering tailored for every project.",

      "srv.1.title": "3D Web & Interactive Sites",
      "srv.1.desc": "Creating rich, animated, unforgettable websites with Three.js, WebGL & CSS3D.",
      "srv.1.f1": "✓ WebGL Renderers",
      "srv.1.f2": "✓ Micro-animations & Motion",
      "srv.1.f3": "✓ Interactive Audio & Sound FX",

      "srv.2.title": "AI Integration",
      "srv.2.desc": "Smart bots, generators, and AI platforms via OpenAI, Claude, Fal.ai, and custom APIs.",
      "srv.2.f1": "✓ Custom AI Prompting",
      "srv.2.f2": "✓ Real-time AI Generation",
      "srv.2.f3": "✓ Multi-modal API Connections",

      "srv.3.title": "UI/UX Prime Design",
      "srv.3.desc": "Flawless color harmony, typography, and intuitive UX. Responsive for mobile & desktop.",
      "srv.3.f1": "✓ Responsive Fluid Layout",
      "srv.3.f2": "✓ Glassmorphism & Neon Design",
      "srv.3.f3": "✓ User-centric Experience",

      "srv.4.title": "High Speed & SEO",
      "srv.4.desc": "Lighthouse 100/100 performance, high search engine rankings, and lightning load times.",
      "srv.4.f1": "✓ Speed Optimization",
      "srv.4.f2": "✓ Modern Web Standards",
      "srv.4.f3": "✓ Security & Clean Architecture",

      "showcase.badge": "03 / PORTFOLIO",
      "showcase.title": "Featured <span class=\"text-gradient\">Projects</span>",
      "filter.all": "All",
      "filter.web3": "Web3 & 3D",
      "filter.ai": "AI Apps",
      "filter.ui": "UI/UX",
      "pf.1.desc": "Modern agency platform with 3D paper turning and neon visual effects.",
      "pf.2.desc": "Text-to-Video and Image-to-Video generation platform. 2K quality & API integration.",
      "pf.3.desc": "Real-time analytics, 3D rotating panels, and WebAudio synthesizer soundbar.",
      "pf.4.desc": "Particle generator and interactive audio-visual immersive experience.",
      "pf.view": "Preview",

      "tech.badge": "04 / TECH STACK",
      "tech.title": "Flawless Speed Across <span class=\"text-gradient\">All Devices</span>",
      "tech.sub": "We utilize the latest modern libraries and battle-tested frameworks.",
      "tech.1.title": "HTML5, CSS3D & Canvas FX",
      "tech.1.desc": "Hardware-accelerated animations, particle physics, and silky 60 FPS performance.",
      "tech.2.title": "Web Audio API Sound Engine",
      "tech.2.desc": "Pleasant WebAudio synthesis for buttons and dynamic ambient music player.",
      "tech.3.title": "Multi-Language i18n Engine",
      "tech.3.desc": "Instant, smooth switching between Uzbek, English, and Russian languages.",

      "pricing.badge": "05 / PRICING",
      "pricing.title": "Flexible & <span class=\"text-gradient\">Transparent Plans</span>",
      "pricing.sub": "Choose the best plan tailored specifically to your project scale.",
      "pr.hot": "RECOMMENDED",
      "pr.starter.tag": "START",
      "pr.starter.title": "Starter",
      "pr.per": "/ one-time",
      "pr.s.1": "✓ Prime Responsive Design",
      "pr.s.2": "✓ 3-5 Interactive Pages",
      "pr.s.3": "✓ WebAudio Sound Effects",
      "pr.s.4": "✓ Multi-Language (UZ / EN)",
      "pr.s.5": "✓ Basic SEO Setup",
      "pr.pro.tag": "PRO 3D",
      "pr.pro.title": "Professional 3D",
      "pr.p.1": "✓ Unlimited 3D Visuals & Motion",
      "pr.p.2": "✓ Full Multi-Language (UZ/EN/RU)",
      "pr.p.3": "✓ AI Engine Integration",
      "pr.p.4": "✓ Sound SFX + Custom Soundtrack",
      "pr.p.5": "✓ Priority 24/7 Support",
      "pr.ent.tag": "ENTERPRISE",
      "pr.ent.title": "Custom",
      "pr.ent.val": "Negotiable",
      "pr.e.1": "✓ Complex Ecosystem & Web3",
      "pr.e.2": "✓ Custom AI Model Integration",
      "pr.e.3": "✓ Private Server & Custom API",
      "pr.e.4": "✓ Dedicated Manager & Tech Team",
      "pr.cta": "Order Now",
      "pr.ent.cta": "Contact Us",

      "contact.badge": "06 / CONTACT",
      "contact.title": "Let's Discuss <span class=\"text-gradient\">Your Idea</span>",
      "contact.sub": "Have questions or want to launch a new project? Get in touch via socials or form.",
      "contact.phone": "Phone",
      "form.title": "Leave a Message",
      "form.name": "Your Name",
      "form.contact": "Contact (Telegram / Phone)",
      "form.msg": "Project Details",
      "form.submit": "Send Message",
      "footer.motto": "Prime Visuals & Next-Gen Architecture"
    },

    ru: {
      "nav.home": "Главная",
      "nav.services": "Услуги",
      "nav.showcase": "Портфолио",
      "nav.tech": "Технологии",
      "nav.pricing": "Цены",
      "nav.contact": "Контакты",
      "hdr.cta": "Начать проект",

      "hero.badge": "JOHA CREATIVE AI STUDIO v3.0",
      "hero.title1": "СОЗДАВАЙТЕ ЦИФРОВОЕ",
      "hero.title2": "БУДУЩЕЕ С НАМИ.",
      "hero.desc": "Joha Studio — Центр Web3, Искусственного Интеллекта и 3D интерактивных решений. Неограниченный дизайн, суперскорость и премиальный UX.",
      "hero.btn1": "Смотреть портфолио",
      "hero.btn2": "Наши услуги",
      "hero.stat1": "Успешных проектов",
      "hero.stat2": "Довольных клиентов",
      "hero.stat3": "Поддержка 24/7",
      "hero.scroll": "Листайте вниз",

      "services.badge": "02 / УСЛУГИ",
      "services.title": "Инновационные <span class=\"text-gradient\">Цифровые Решения</span>",
      "services.sub": "Эксклюзивный дизайн и передовые технологии программирования для каждого проекта.",

      "srv.1.title": "3D Веб и Интерактивные Сайты",
      "srv.1.desc": "Создание динамичных, анимационных сайтов с помощью Three.js, WebGL и CSS3D.",
      "srv.1.f1": "✓ Рендереры WebGL",
      "srv.1.f2": "✓ Микро-анимации и движения",
      "srv.1.f3": "✓ Интерактивный звук и SFX",

      "srv.2.title": "Интеграция ИИ",
      "srv.2.desc": "Умные боты, генераторы и ИИ-платформы через OpenAI, Claude, Fal.ai и кастомные API.",
      "srv.2.f1": "✓ Кастомный ИИ-промптинг",
      "srv.2.f2": "✓ ИИ-генерация в реальном времени",
      "srv.2.f3": "✓ Мультимодальные API",

      "srv.3.title": "UI/UX Премиум Дизайн",
      "srv.3.desc": "Идеальный баланс цветов, типографика и удобный UX. Адаптивность для мобильных и десктопов.",
      "srv.3.f1": "✓ Адаптивный гибкий макет",
      "srv.3.f2": "✓ Глассморфизм и неоновый дизайн",
      "srv.3.f3": "✓ Удобство использования",

      "srv.4.title": "Высокая Скорость и SEO",
      "srv.4.desc": "Показатели 100/100 в Lighthouse, высокие позиции в поиске и мгновенная загрузка.",
      "srv.4.f1": "✓ Оптимизация скорости",
      "srv.4.f2": "✓ Современные веб-стандарты",
      "srv.4.f3": "✓ Безопасность и чистый код",

      "showcase.badge": "03 / ПОРТФОЛИО",
      "showcase.title": "Избранные <span class=\"text-gradient\">Проекты</span>",
      "filter.all": "Все",
      "filter.web3": "Web3 & 3D",
      "filter.ai": "ИИ Приложения",
      "filter.ui": "UI/UX",
      "pf.1.desc": "Платформа агентства с 3D-перелистыванием и неоновыми визуальными эффектами.",
      "pf.2.desc": "Генерация Text-to-Video и Image-to-Video. 2K качество и интеграция API.",
      "pf.3.desc": "Аналитика в реальном времени, 3D вращающиеся панели и звуковая панель WebAudio.",
      "pf.4.desc": "Генератор частиц и интерактивная аудио-визуальная среда.",
      "pf.view": "Просмотр",

      "tech.badge": "04 / ТЕХНОЛОГИИ",
      "tech.title": "Мгновенная Скорость на <span class=\"text-gradient\">Всех Устройствах</span>",
      "tech.sub": "Мы используем самые современные библиотеки и проверенные фреймворки.",
      "tech.1.title": "HTML5, CSS3D и Canvas FX",
      "tech.1.desc": "Аппаратно-ускоренные анимации, физика частиц и гладкие 60 FPS.",
      "tech.2.title": "Звуковой Движок Web Audio API",
      "tech.2.desc": "Приятный синтез звуков для кнопок и гибкий плеер эмбиент-музыки.",
      "tech.3.title": "Движок Мультиязычности i18n",
      "tech.3.desc": "Мгновенное и плавное переключение между Узбекским, Английским и Русским языками.",

      "pricing.badge": "05 / ЦЕНЫ",
      "pricing.title": "Удобные и <span class=\"text-gradient\">Прозрачные Тарифы</span>",
      "pricing.sub": "Выберите наилучший тарифный план для вашего масштаба.",
      "pr.hot": "РЕКОМЕНДУЕМ",
      "pr.starter.tag": "СТАРТ",
      "pr.starter.title": "Стартовый",
      "pr.per": "/ единоразово",
      "pr.s.1": "✓ Премиум Адаптивный Дизайн",
      "pr.s.2": "✓ 3-5 Интерактивных Страниц",
      "pr.s.3": "✓ WebAudio Звуковые Эффекты",
      "pr.s.4": "✓ Мультиязычность (UZ / EN)",
      "pr.s.5": "✓ Базовая SEO-настройка",
      "pr.pro.tag": "PRO 3D",
      "pr.pro.title": "Профессиональный 3D",
      "pr.p.1": "✓ Безлимитная 3D Визуализация",
      "pr.p.2": "✓ Полная Мультиязычность (UZ/EN/RU)",
      "pr.p.3": "✓ Интеграция ИИ Движка",
      "pr.p.4": "✓ Звуковые SFX + Саундтрек",
      "pr.p.5": "✓ Приоритетная Поддержка 24/7",
      "pr.ent.tag": "ENTERPRISE",
      "pr.ent.title": "Индивидуальный",
      "pr.ent.val": "Договорная",
      "pr.e.1": "✓ Сложная Экосистема & Web3",
      "pr.e.2": "✓ Интеграция Кастомных ИИ-Моделей",
      "pr.e.3": "✓ Приватный Сервер и API",
      "pr.e.4": "✓ Личный Менеджер и Команда",
      "pr.cta": "Заказать",
      "pr.ent.cta": "Связаться",

      "contact.badge": "06 / КОНТАКТЫ",
      "contact.title": "Обсудим <span class=\"text-gradient\">Вашу Идею</span>",
      "contact.sub": "Есть вопросы или хотите начать новый проект? Свяжитесь с нами через соцсети или форму.",
      "contact.phone": "Телефон",
      "form.title": "Оставить сообщение",
      "form.name": "Ваше имя",
      "form.contact": "Контакты (Telegram / Телефон)",
      "form.msg": "Детали проекта",
      "form.submit": "Отправить",
      "footer.motto": "Prime Visuals & Next-Gen Architecture"
    }
  };

  let currentLang = localStorage.getItem('joha_lang') || 'uz';

  function setLanguage(lang) {
    if (!DICT[lang]) return;
    currentLang = lang;
    localStorage.setItem('joha_lang', lang);

    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (DICT[lang][key]) {
        el.textContent = DICT[lang][key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      if (DICT[lang][key]) {
        el.innerHTML = DICT[lang][key];
      }
    });
  }

  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => {
      playClickSfx();
      setLanguage(btn.dataset.lang);
    });
  });

  setLanguage(currentLang);


  /* ------------------------------------------------------------------------
     2. WEBAUDIO SOUND SYNTHESIS ENGINE (Pleasant & Gentle)
     ------------------------------------------------------------------------ */
  let audioCtx = null;
  let soundEnabled = true;
  let musicEnabled = false;
  let musicOsc = null;
  let musicGain = null;
  let userAudioElement = null;

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // Soft high-frequency gentle click sound
  function playClickSfx() {
    if (!soundEnabled) return;
    initAudio();
    if (!audioCtx) return;

    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.05);
    } catch (e) {
      // Audio fallback
    }
  }

  // Soft hover popping sound
  function playHoverSfx() {
    if (!soundEnabled) return;
    initAudio();
    if (!audioCtx) return;

    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(350, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(450, audioCtx.currentTime + 0.03);

      gain.gain.setValueAtTime(0.02, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.03);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.03);
    } catch (e) {}
  }

  // Success chime
  function playSuccessSfx() {
    if (!soundEnabled) return;
    initAudio();
    if (!audioCtx) return;

    try {
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + idx * 0.08 + 0.3);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + idx * 0.08);
        osc.stop(audioCtx.currentTime + idx * 0.08 + 0.3);
      });
    } catch(e) {}
  }

  // Synthesized Ambient Music
  function toggleAmbientMusic() {
    initAudio();
    musicEnabled = !musicEnabled;

    const musicBtn = document.getElementById('musicToggle');
    if (musicBtn) musicBtn.setAttribute('aria-pressed', musicEnabled);

    if (userAudioElement) {
      if (musicEnabled) userAudioElement.play();
      else userAudioElement.pause();
      return;
    }

    if (!audioCtx) return;

    if (musicEnabled) {
      musicGain = audioCtx.createGain();
      musicGain.gain.setValueAtTime(0.02, audioCtx.currentTime);
      musicGain.connect(audioCtx.destination);

      musicOsc = audioCtx.createOscillator();
      musicOsc.type = 'sine';
      musicOsc.frequency.setValueAtTime(110, audioCtx.currentTime); // A2 chord
      musicOsc.connect(musicGain);
      musicOsc.start();
    } else {
      if (musicOsc) {
        musicOsc.stop();
        musicOsc.disconnect();
        musicOsc = null;
      }
    }
  }

  const sfxBtn = document.getElementById('sfxToggle');
  if (sfxBtn) {
    sfxBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      sfxBtn.setAttribute('aria-pressed', soundEnabled);
      if (soundEnabled) playClickSfx();
    });
  }

  const musicBtn = document.getElementById('musicToggle');
  if (musicBtn) {
    musicBtn.addEventListener('click', () => {
      toggleAmbientMusic();
      playClickSfx();
    });
  }

  // File Upload for Music
  const musicFileInput = document.getElementById('musicFileInput');
  if (musicFileInput) {
    musicFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const url = URL.createObjectURL(file);
        if (!userAudioElement) {
          userAudioElement = new Audio();
          userAudioElement.loop = true;
        }
        userAudioElement.src = url;
        musicEnabled = true;
        userAudioElement.play();
        if (musicBtn) musicBtn.setAttribute('aria-pressed', 'true');
      }
    });
  }


  /* ------------------------------------------------------------------------
     3. ALL BUTTONS HOVER & MAGNETIC PHYSICS ENGINE
     ------------------------------------------------------------------------ */
  document.querySelectorAll('button, .btn, .nav-link, .lang-btn, .icon-btn, .social-tile').forEach(el => {
    el.addEventListener('mouseenter', () => playHoverSfx());
    el.addEventListener('click', () => playClickSfx());
  });

  // Magnetic Button Effect
  document.querySelectorAll('.magnet').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });

  // 3D Card Physics Tilt
  document.querySelectorAll('.tilt3d').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });


  /* ------------------------------------------------------------------------
     4. SCENE NAVIGATION & RAIL ENGINE
     ------------------------------------------------------------------------ */
  const scenes = document.querySelectorAll('.scene');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-link');
  const railItems = document.querySelectorAll('.rail-item');
  const railBar = document.getElementById('railBar');
  let currentSceneIndex = 0;
  let isTransitioning = false;

  function goToScene(targetId) {
    const targetScene = document.getElementById(targetId);
    if (!targetScene) return;

    const index = parseInt(targetScene.dataset.index, 10);
    currentSceneIndex = index;

    scenes.forEach(s => s.classList.remove('active'));
    targetScene.classList.add('active');

    // Update Nav Links
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.go === targetId);
    });

    // Update Side Rail
    railItems.forEach(item => {
      item.classList.toggle('active', item.dataset.go === targetId);
    });

    if (railBar) {
      const pct = (index / (scenes.length - 1)) * 100;
      railBar.style.height = `${pct}%`;
    }

    // Scroll to scene element
    targetScene.scrollIntoView({ behavior: 'smooth' });
  }

  document.querySelectorAll('[data-go]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = btn.dataset.go;
      goToScene(target);

      // Close mobile menu if open
      const mobileNav = document.getElementById('mobileNav');
      if (mobileNav && mobileNav.classList.contains('open')) {
        mobileNav.classList.remove('open');
      }
    });
  });

  // Burger Menu
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (burgerBtn && mobileNav) {
    burgerBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });
  }

  // Header Scroll Shrink
  const header = document.getElementById('mainHeader');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Update Active Scene on Scroll
    scenes.forEach((scene, i) => {
      const rect = scene.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.4) {
        if (currentSceneIndex !== i) {
          currentSceneIndex = i;
          const sceneId = scene.id;

          navLinks.forEach(link => link.classList.toggle('active', link.dataset.go === sceneId));
          railItems.forEach(item => item.classList.toggle('active', item.dataset.go === sceneId));

          if (railBar) {
            const pct = (i / (scenes.length - 1)) * 100;
            railBar.style.height = `${pct}%`;
          }

          scenes.forEach(s => s.classList.remove('active'));
          scene.classList.add('active');
        }
      }
    });
  });


  /* ------------------------------------------------------------------------
     5. BACKGROUND PARTICLE CANVAS ENGINE
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('johaCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 25), 65);

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.radius = Math.random() * 2 + 1;
        this.color = Math.random() > 0.5 ? '#9333ea' : '#06b6d4';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function renderParticles() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(147, 51, 234, ${0.15 - dist / 800})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(renderParticles);
    }

    renderParticles();
  }


  /* ------------------------------------------------------------------------
     6. PORTFOLIO FILTER & MODAL SYSTEM
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.filter;
      portfolioItems.forEach(item => {
        if (cat === 'all' || item.dataset.category === cat) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Portfolio Modal
  const modal = document.getElementById('pfModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const modalBackdrop = document.getElementById('modalBackdrop');

  const PORTFOLIO_DATA = {
    pf1: {
      title: "Vektor Studio Platform",
      category: "WEB3 & 3D STUDIO",
      desc: "3D Varoqlash, neon vizual effektlar va 60 FPS silliqlikdagi eng zamonaviy agentlik platformasi. Foydalanuvchi sahifalarni varoqlashida ovoz va 3D perspektiva effektlari qo'llanilgan.",
      tech: ["Three.js", "CSS3D Camera", "WebAudio API", "i18n Engine"],
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
    },
    pf2: {
      title: "Artishok AI Video Generator",
      category: "AI MEDIA PLATFORM",
      desc: "Text-to-Video hamda Image-to-Video sun'iy intelektdan foydalanuvchi platforma. Promptlar orqali real-vaqt rejimida yuqori sifatli 2K videolarni generatsiya qiladi.",
      tech: ["OpenAI API", "Fal.ai", "FastAPI", "React Core"],
      image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80"
    },
    pf3: {
      title: "Nova Pulse Dashboard",
      category: "UI/UX & ANALYTICS",
      desc: "Real-vaqt analitik paneli, 3D aylanuvchi vizual kartalar va WebAudio sintezator ovoz interfeysi. Web3 ekotizimi uchun mo'ljallangan.",
      tech: ["Canvas FX", "Chart.js", "WebAudio", "Glassmorphic UI"],
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80"
    },
    pf4: {
      title: "CyberVerse Portal",
      category: "3D & INTERACTIVE",
      desc: "Zarrachalar fizika generatori va interaktiv immersiv audio-vizual muhit. Foydalanuvchi kursor harakati orqali 3D dunyoni boshqarishi mumkin.",
      tech: ["WebGL", "Three.js", "GLSL Shaders", "WebAudio"],
      image: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=800&q=80"
    }
  };

  document.querySelectorAll('.pf-preview-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.modal;
      const data = PORTFOLIO_DATA[key];
      if (!data) return;

      modalBody.innerHTML = `
        <div style="margin-bottom: 20px; border-radius: 16px; overflow: hidden; height: 240px; background: url('${data.image}') center/cover;"></div>
        <span style="color: var(--accent-cyan); font-size: 0.8rem; font-weight: 700;">${data.category}</span>
        <h3 style="font-family: var(--font-heading); font-size: 1.8rem; margin: 8px 0 16px;">${data.title}</h3>
        <p style="color: var(--text-muted); line-height: 1.6; margin-bottom: 20px;">${data.desc}</p>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          ${data.tech.map(t => `<span style="padding: 4px 12px; background: rgba(147, 51, 234, 0.2); border: 1px solid rgba(147, 51, 234, 0.4); border-radius: 20px; font-size: 0.8rem; color: #fff;">${t}</span>`).join('')}
        </div>
      `;

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);


  /* ------------------------------------------------------------------------
     7. FORM HANDLER WITH SOUND FEEDBACK
     ------------------------------------------------------------------------ */
  const form = document.getElementById('johaForm');
  const formStatus = document.getElementById('formStatus');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('inputName').value.trim();
      const contact = document.getElementById('inputContact').value.trim();

      if (!name || !contact) {
        formStatus.textContent = currentLang === 'uz' ? "Iltimos, barcha maydonlarni to'ldiring!" : (currentLang === 'en' ? "Please fill in all fields!" : "Пожалуйста, заполните все поля!");
        formStatus.className = 'form-status error';
        return;
      }

      formStatus.textContent = currentLang === 'uz' ? "Xabaringiz muvaffaqiyatli yuborildi! Tez orada bog'lanamiz." : (currentLang === 'en' ? "Message sent successfully! We will contact you soon." : "Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.");
      formStatus.className = 'form-status success';

      playSuccessSfx();
      form.reset();
    });
  }

});
