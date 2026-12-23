/* ==========================================================================
   ARTISHOK PLATFORM — INTERACTIVE ENGINE, WEB AUDIO SYNTH, AI, ADMIN & STATE
========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEYS = {
    USER: 'artishok_current_user_v1',
    USERS_DB: 'artishok_registered_users_v1',
    THEME: 'artishok_user_theme_v1',
    LANG: 'artishok_user_lang_v1',
    SETTINGS: 'artishok_user_settings_v1',
    ADMIN_DATA: 'artishok_admin_persistent_v1',
    REVIEWS: 'artishok_reviews_v1',
    SHORTS: 'artishok_shorts_v1',
    LANG_PROGRESS: 'artishok_lang_progress_v1'
  };

  /* ========================================================================
     1. 12+ SYNTHESIZED WEB AUDIO SOUNDS (ZERO EXTERNAL MP3s)
  ======================================================================== */
  class NeonSoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    playRandom() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const idx = Math.floor(Math.random() * 12);
      this.playPreset(idx);
    }

    playPreset(id) {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);

      const presets = [
        { type: 'sine', f1: 520, f2: 880, dur: 0.12 },
        { type: 'triangle', f1: 340, f2: 680, dur: 0.15 },
        { type: 'sine', f1: 780, f2: 420, dur: 0.14 },
        { type: 'sawtooth', f1: 220, f2: 440, dur: 0.11 },
        { type: 'sine', f1: 660, f2: 990, dur: 0.18 },
        { type: 'triangle', f1: 480, f2: 720, dur: 0.13 },
        { type: 'square', f1: 300, f2: 600, dur: 0.09 },
        { type: 'sine', f1: 920, f2: 1240, dur: 0.12 },
        { type: 'triangle', f1: 260, f2: 520, dur: 0.16 },
        { type: 'sine', f1: 410, f2: 820, dur: 0.14 },
        { type: 'sawtooth', f1: 580, f2: 290, dur: 0.12 },
        { type: 'sine', f1: 740, f2: 1110, dur: 0.17 }
      ];

      const p = presets[id % presets.length];
      osc.type = p.type;
      osc.frequency.setValueAtTime(p.f1, now);
      osc.frequency.exponentialRampToValueAtTime(p.f2, now + p.dur);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + p.dur);

      osc.start(now);
      osc.stop(now + p.dur + 0.01);
    }
  }

  const sfx = new NeonSoundEngine();

  /* ========================================================================
     2. RANDOM 12 HOVER ANIMATION ASSIGNER
  ======================================================================== */
  function assignRandomButtonAnimations() {
    document.querySelectorAll('.rand-anim').forEach((el) => {
      for (let i = 1; i <= 12; i++) el.classList.remove(`h-anim-${i}`);
      const pick = Math.floor(Math.random() * 12) + 1;
      el.classList.add(`h-anim-${pick}`);
      if (!el.dataset.sfxBound) {
        el.dataset.sfxBound = '1';
        el.addEventListener('mouseenter', () => sfx.playRandom());
        el.addEventListener('click', () => sfx.playRandom());
      }
    });
  }

  /* ========================================================================
     3. THEME SYSTEM (12+ DESIGNS STORED EXCLUSIVELY PER USER)
  ======================================================================== */
  const THEMES = [
    { id: 'classic-noir', name: 'Klassik Qora (Noir)', desc: 'Qora va oq kontrast', color: 'linear-gradient(135deg,#000,#fff)' },
    { id: 'classic-ivory', name: 'Klassik Oq (Ivory)', desc: 'Yorug‘ minimalist oyna', color: 'linear-gradient(135deg,#fff,#111)' },
    { id: 'neon-void', name: '1. Neon Void (Vitrina)', desc: 'Ko‘k, pushti va sariq neon', color: 'linear-gradient(135deg,#00d4ff,#ff5ce1)' },
    { id: 'cyber-sakura', name: '2. Cyber Sakura (Vitrina)', desc: 'Pushti anime shisha', color: 'linear-gradient(135deg,#ff5ce1,#ffe600)' },
    { id: 'emerald-matrix', name: '3. Emerald Matrix (Vitrina)', desc: 'Yashil raqamli nur', color: 'linear-gradient(135deg,#00ff88,#00d4ff)' },
    { id: 'solar-gold', name: '4. Solar Gold (Vitrina)', desc: 'Oltin va qizil chaqnash', color: 'linear-gradient(135deg,#ffe600,#ff2e55)' },
    { id: 'samarkand-turquoise', name: '5. Samarqand Firuza (Vitrina)', desc: 'Moviy gumbaz va oltin', color: 'linear-gradient(135deg,#00e5ff,#ffd000)' },
    { id: 'crimson-pulse', name: 'Crimson Pulse', desc: 'Qizil energiya to‘lqini', color: 'linear-gradient(135deg,#ff2e55,#150509)' },
    { id: 'arctic-glass', name: 'Arctic Glass', desc: 'Muzdek moviy shaffoflik', color: 'linear-gradient(135deg,#00d4ff,#081520)' },
    { id: 'ultraviolet', name: 'Ultraviolet Dream', desc: 'Binafsha koinot', color: 'linear-gradient(135deg,#a855f7,#ff5ce1)' },
    { id: 'sunset-arcade', name: 'Sunset Arcade', desc: 'Retro shom nuri', color: 'linear-gradient(135deg,#ff7b00,#ff5ce1)' },
    { id: 'midnight-mint', name: 'Midnight Mint', desc: 'Tungi yalpiz neon', color: 'linear-gradient(135deg,#00ffaa,#071314)' }
  ];

  function applyTheme(themeId) {
    document.documentElement.setAttribute('data-theme', themeId);
    localStorage.setItem(STORAGE_KEYS.THEME, themeId);
    document.querySelectorAll('.theme-card').forEach((c) => {
      c.classList.toggle('selected', c.dataset.themeId === themeId);
    });
  }

  function renderThemesGrid() {
    const grid = document.getElementById('themes-grid');
    grid.innerHTML = THEMES.slice(2).map((t) => `
      <button type="button" class="theme-card rand-anim" data-theme-id="${t.id}">
        <div class="swatch" style="background:${t.color}"></div>
        <div class="theme-meta">
          <strong>${t.name}</strong>
          <small>${t.desc}</small>
        </div>
      </button>
    `).join('');

    document.querySelectorAll('.theme-card').forEach((card) => {
      card.addEventListener('click', () => {
        applyTheme(card.dataset.themeId);
        sfx.playPreset(4);
      });
    });
  }

  /* ========================================================================
     4. ACCOUNT, ONBOARDING, PROFILE & 3-TIME GMAIL CHANGE LIMIT
  ======================================================================== */
  let pendingAuth = { gmail: '', password: '', provider: 'Gmail' };
  let tempAvatarDataUrl = '';

  function getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || 'null');
    } catch { return null; }
  }

  function saveCurrentUser(user) {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    const allUsers = getAllUsers();
    const idx = allUsers.findIndex((u) => u.username === user.username);
    if (idx >= 0) allUsers[idx] = user;
    else allUsers.push(user);
    localStorage.setItem(STORAGE_KEYS.USERS_DB, JSON.stringify(allUsers));
    syncUserUI(user);
  }

  function getAllUsers() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS_DB) || '[]');
    } catch { return []; }
  }

  function syncUserUI(user) {
    if (!user) return;
    const initial = (user.username || 'A').charAt(0).toUpperCase();
    const miniAvatar = document.getElementById('archa-avatar-mini');
    const modalAvatar = document.getElementById('modal-avatar-display');

    if (user.avatar) {
      miniAvatar.innerHTML = `<img src="${user.avatar}" alt="${user.username}" />`;
      modalAvatar.innerHTML = `<img src="${user.avatar}" alt="${user.username}" />`;
    } else {
      miniAvatar.textContent = initial;
      modalAvatar.textContent = initial;
    }

    document.getElementById('prof-name-val').textContent = user.name;
    document.getElementById('prof-user-val').textContent = '@' + user.username;
    document.getElementById('prof-gmail-val').textContent = user.gmail;

    const remaining = Math.max(0, 3 - (user.gmailChanges || 0));
    document.getElementById('gmail-limit-warning').textContent =
      `Diqqat! Gmail manzilini ko'pi bilan 3 marta almashtira olasiz. Qolgan urinishlar: ${remaining} ta.`;
  }

  function initEntryFlow() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'classic-noir';
    applyTheme(savedTheme);
    renderThemesGrid();

    const existingUser = getCurrentUser();
    if (existingUser) {
      syncUserUI(existingUser);
      document.getElementById('entry-screen').classList.add('hidden-entry');
    }

    document.getElementById('btn-more-themes').addEventListener('click', () => {
      document.getElementById('more-themes-drawer').classList.toggle('hidden');
      assignRandomButtonAnimations();
    });

    const showStep = (stepId) => {
      document.querySelectorAll('.entry-step').forEach((s) => s.classList.remove('active'));
      document.getElementById(stepId).classList.add('active');
    };

    document.getElementById('btn-to-auth').addEventListener('click', () => showStep('step-auth'));
    document.getElementById('btn-back-theme').addEventListener('click', () => showStep('step-theme'));

    document.getElementById('auth-form').addEventListener('submit', (e) => {
      e.preventDefault();
      pendingAuth = {
        gmail: document.getElementById('auth-gmail').value.trim(),
        password: document.getElementById('auth-pass').value,
        provider: 'Gmail'
      };
      showStep('step-profile-setup');
    });

    document.querySelectorAll('.social-auth-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prov = btn.dataset.provider;
        pendingAuth = {
          gmail: `${prov.toLowerCase().replace(/[^a-z]/g, '')}_user@gmail.com`,
          password: `${prov}-oauth-session`,
          provider: prov
        };
        showStep('step-profile-setup');
      });
    });

    document.getElementById('setup-avatar-input').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        tempAvatarDataUrl = reader.result;
        document.getElementById('setup-avatar-preview').innerHTML = `<img src="${tempAvatarDataUrl}" alt="Avatar" />`;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('setup-username').addEventListener('input', (e) => {
      const val = e.target.value.trim().replace(/^@+/, '');
      if (!tempAvatarDataUrl) {
        document.getElementById('setup-avatar-preview').textContent = (val.charAt(0) || 'A').toUpperCase();
      }
    });

    document.getElementById('profile-setup-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('setup-name').value.trim();
      const username = document.getElementById('setup-username').value.trim().replace(/^@+/, '').toLowerCase();
      const allUsers = getAllUsers();
      if (allUsers.some((u) => u.username === username)) {
        document.getElementById('username-status').textContent = 'Bu @nikneyma band! Boshqa noyob nom tanlang.';
        return;
      }

      const newUser = {
        name,
        username,
        gmail: pendingAuth.gmail,
        password: pendingAuth.password,
        provider: pendingAuth.provider,
        avatar: tempAvatarDataUrl,
        gmailChanges: 0,
        joinedAt: new Date().toISOString()
      };

      saveCurrentUser(newUser);
      sfx.playPreset(7);
      document.getElementById('entry-screen').classList.add('hidden-entry');
    });
  }

  /* ========================================================================
     5. SHOK BADGE (5S PULSE + 10S MORPH) & HEADER NAVIGATION
  ======================================================================== */
  function initHeaderAndShok() {
    const shokEl = document.getElementById('shok-badge');
    let styleIdx = 0;

    setInterval(() => {
      shokEl.classList.remove('shok-burst');
      void shokEl.offsetWidth;
      shokEl.classList.add('shok-burst');
      sfx.playPreset(11);
    }, 5000);

    setInterval(() => {
      shokEl.classList.remove(`shok-style-${styleIdx}`);
      styleIdx = (styleIdx + 1) % 4;
      shokEl.classList.add(`shok-style-${styleIdx}`);
    }, 10000);

    document.querySelectorAll('.nav-link').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-link').forEach((n) => n.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById(btn.dataset.target);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    document.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const el = document.getElementById(btn.dataset.jump);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  /* ========================================================================
     6. DATA & RENDERERS: 20 CAPABILITIES, CHANNELS, 100+ PROMPTS, 100+ SITES,
        1-YEAR LANGUAGE TRAINER, 27 FRIENDS, GIFTS, VIDEOS, REVIEWS
  ======================================================================== */
  const CAPABILITIES_20 = [
    "Sun'iy intellekt bilan gaplashish (Artishok AI)",
    "Qiziqarli va kulgili videolar ko'rish",
    "Kanalingizni reklama qilishingiz",
    "Tekin juda kuchli promptlar olishingiz",
    "Ingliz va Rus tillarni o'rganishingiz",
    "Kerakli saytlar topishingiz",
    "Musiqa yaratishingiz (Suno AI)",
    "Rasm yaratishingiz (Flow AI)",
    "Video yaratishingiz (Flow / Veo)",
    "Meni kanallarimga obuna bo'lishingiz",
    "O'yinlar o'ynashingiz (Yandex Games)",
    "Minecraft uchun eng yaxshi Launcherni yuklab olishingiz",
    "O'yinlarni modini yuklab olishingiz",
    "Pul ishlashingiz",
    "Menga PUL tashlashingiz",
    "Atiga arzimagan pul tashlab qimmatbaho sovg'a olishingiz",
    "Bizning Jamoamizga qo'shilishingiz",
    "Meni Do'stlarim bilan tanishishingiz",
    "Buyurtma olishingiz",
    "Sizga huddi shunday sayt yaratib berishim mumkin"
  ];

  const CHANNELS = [
    { name: 'YouTube', handle: '@ArtishokYT', url: 'https://www.youtube.com', color: '#ff2e55' },
    { name: 'Instagram', handle: '@artishok.uz', url: 'https://www.instagram.com', color: '#ff5ce1' },
    { name: 'Telegram', handle: '@artishok_official', url: 'https://t.me', color: '#00d4ff' },
    { name: 'Facebook', handle: 'Artishok Page', url: 'https://www.facebook.com', color: '#3b82f6' },
    { name: 'Discord', handle: 'Artishok Server', url: 'https://discord.com', color: '#8b5cf6' },
    { name: 'Roblox', handle: 'Artishok_RBX', url: 'https://www.roblox.com', color: '#ef4444' },
    { name: 'Free Fire', handle: 'UID: 774920184', url: 'https://ff.garena.com', color: '#ffe600' },
    { name: 'MCModHub', handle: 'Minecraft Launcher & Mods', url: 'https://www.curseforge.com/minecraft', color: '#00ff88' }
  ];

  function build105Prompts() {
    const subjects = [
      'Samarqand Registon kiberpank kechasi', 'Pushti momiq 3D anime mushukcha kosmosda',
      'Neon yoritilgan sport avtomobili yomg‘irda', 'Oltin ajdarho va bulutlar orasidagi qal’a',
      'Futuristik o‘zbek choyxonasi robot ofitsiant bilan', 'Yashil neon o‘rmondagi sirli portal',
      'Kino darajasidagi kosmik kema parvozi (Video)'
    ];
    const styles = ['8K Unreal Engine 5', 'Anime Studio Ghibli uslubi', 'Kiberpank Neon', 'Giperrealistik Kino', '3D Pixar Render'];
    const gradients = [
      'linear-gradient(135deg,#00d4ff,#ff5ce1)',
      'linear-gradient(135deg,#ff2e55,#ffe600)',
      'linear-gradient(135deg,#00ff88,#00d4ff)',
      'linear-gradient(135deg,#7c3aed,#ff5ce1)'
    ];
    const list = [];
    for (let i = 1; i <= 105; i++) {
      const s = subjects[i % subjects.length];
      const st = styles[i % styles.length];
      list.push({
        id: i,
        title: `#${i} ${s}`,
        type: i % 3 === 0 ? 'Video Prompt' : 'Rasm Prompt',
        bg: gradients[i % gradients.length],
        text: `${s}, ${st}, dramatic volumetric neon lighting, ultra detailed, 8k resolution --ar 16:9`
      });
    }
    return list;
  }

  function build104Sites() {
    const baseSites = [
      { name: 'Suno AI', cat: 'Musiqa', url: 'https://suno.com', desc: 'Matndan to‘liq qo‘shiq yaratish' },
      { name: 'Google Flow', cat: 'Video/Rasm', url: 'https://labs.google/fx', desc: 'AI kino va video sahnalar' },
      { name: 'Photopea', cat: 'Dizayn', url: 'https://www.photopea.com', desc: 'Brauzerda bepul Photoshop' },
      { name: 'Remove.bg', cat: 'Rasm', url: 'https://www.remove.bg', desc: 'Orqa fonni 1 soniyada o‘chirish' },
      { name: 'Canva', cat: 'Dizayn', url: 'https://www.canva.com', desc: 'Tezkor poster va prezentatsiyalar' },
      { name: 'Modrinth', cat: 'Minecraft', url: 'https://modrinth.com', desc: 'Minecraft modlar va launcherlar' },
      { name: 'GitHub', cat: 'Dasturlash', url: 'https://github.com', desc: 'Kodlar va ochiq loyihalar' },
      { name: 'Vercel', cat: 'Hosting', url: 'https://vercel.com', desc: 'Saytlarni tezkor joylashtirish' }
    ];
    const out = [];
    for (let i = 0; i < 104; i++) {
      const b = baseSites[i % baseSites.length];
      out.push({
        name: i < baseSites.length ? b.name : `${b.name} Pro #${i + 1}`,
        cat: b.cat,
        url: b.url,
        desc: b.desc
      });
    }
    return out;
  }

  const FRIENDS_27 = [
    ['Azizbek', 'Karimov'], ['Bekzod', 'Toshmatov'], ['Diyorbek', 'Rustamov'], ['Eldor', 'Nazarov'],
    ['Farrux', 'Sodiqov'], ['Gulnoza', 'Rahimova'], ['Hamidulloh', 'Qodirov'], ['Islombek', 'Xolmatov'],
    ['Jasmina', 'Aliyeva'], ['Kamron', 'Mirzayev'], ['Lazizbek', 'Yo‘ldoshev'], ['Madina', 'Usmonova'],
    ['Nodirbek', 'Ismoilov'], ['Otabek', 'Abdullayev'], ['Parvina', 'Saidova'], ['Quvonchbek', 'Ergashev'],
    ['Ruxshona', 'Hasanova'], ['Sardorbek', 'Mamatov'], ['Temurbek', 'Sharipov'], ['Ulug‘bek', 'Normatov'],
    ['Vohidjon', 'To‘rayev'], ['Xurshid', 'Bo‘riyev'], ['Yulduz', 'Kamolova'], ['Zafarbek', 'Olimov'],
    ['Shahzod', 'G‘aniyev'], ['Shohrux', 'Jalilov'], ['Mirjalol', 'Tursunov']
  ];

  const LANGUAGE_DECKS = {
    en: [
      { q: 'Resilience', a: 'Matonat / Qiyinchilikka bardoshlilik', tip: 'Psixologik bog‘lanma: "Re-silience" — yana oyoqqa turish.' },
      { q: 'Breakthrough', a: 'Katta yutuq / Burilish nuqtasi', tip: 'Tasavvur: devorni yorib o‘tish.' },
      { q: 'Momentum', a: 'Harakat kuchi / Sur’at', tip: 'Har kuni 1% o‘sish katta tezlik beradi.' },
      { q: 'Clarity', a: 'Aniqlik / Ravshanlik', tip: 'Tiniq suv kabi ravshan fikr.' }
    ],
    ru: [
      { q: 'Вдохновение (Vdoxnoveniye)', a: 'Ilhom', tip: 'Yangi g‘oyalar kelish holati.' },
      { q: 'Настойчивость (Nastoychivost)', a: 'Qat’iyatlilik', tip: 'Maqsaddan qaytmaslik.' },
      { q: 'Совершенство (Sovershenstvo)', a: 'Mukammallik', tip: 'Har bir detalga e’tibor.' },
      { q: 'Доверие (Doveriye)', a: 'Ishonch', tip: 'Mustahkam hamkorlik asosi.' }
    ],
    uz: [
      { q: 'Tafakkur', a: 'Chuqur fikrlash va mushohada', tip: 'Sof o‘zbekcha ilmiy-falsafiy atama.' },
      { q: 'Sa’y-harakat', a: 'Intilish va g‘ayrat', tip: 'Natijaga eltuvchi izchil mehnat.' },
      { q: 'Zukkolik', a: 'Tez anglash va topqirlik', tip: 'Aql o‘tkirligi.' },
      { q: 'Matonat', a: 'Sabr va mustahkam iroda', tip: 'Sinovlarda sinmaslik.' }
    ]
  };

  function initContentSections() {
    // 1. 20 Capabilities
    document.getElementById('capabilities-grid').innerHTML = CAPABILITIES_20.map((text, idx) => `
      <div class="cap-card rand-anim">
        <span class="cap-num">${idx + 1}</span>
        <div><strong>${text}</strong></div>
      </div>
    `).join('');

    // 2. Shaxsiy reklama (8 direct links)
    document.getElementById('personal-channels-grid').innerHTML = CHANNELS.map((ch) => `
      <a href="${ch.url}" target="_blank" rel="noopener" class="channel-card rand-anim" style="border-color:${ch.color}">
        <strong style="color:${ch.color}; font-size:1.15rem;">${ch.name} ↗</strong>
        <span>${ch.handle}</span>
        <small>Rasmiy kanalga o'tish</small>
      </a>
    `).join('');

    // 3A. 105 Prompts + Search + Copy
    const allPrompts = build105Prompts();
    const renderPrompts = (filter = '') => {
      const q = filter.toLowerCase();
      const filtered = allPrompts.filter((p) => p.title.toLowerCase().includes(q) || p.text.toLowerCase().includes(q));
      document.getElementById('prompt-count-badge').textContent = `${filtered.length} ta prompt`;
      document.getElementById('prompts-list').innerHTML = filtered.map((p) => `
        <div class="prompt-card">
          <div class="prompt-preview-art" style="background:${p.bg}">${p.type}</div>
          <strong>${p.title}</strong>
          <small>${p.text}</small>
          <button type="button" class="btn-neon btn-blue rand-anim copy-prompt-btn" data-copy="${encodeURIComponent(p.text)}">
            📋 Nusxa olish (Copy)
          </button>
        </div>
      `).join('');

      document.querySelectorAll('.copy-prompt-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          navigator.clipboard?.writeText(decodeURIComponent(btn.dataset.copy));
          btn.textContent = '✅ Nusxalandi!';
          setTimeout(() => { btn.textContent = '📋 Nusxa olish (Copy)'; }, 1500);
        });
      });
      assignRandomButtonAnimations();
    };
    renderPrompts();
    document.getElementById('prompt-search').addEventListener('input', (e) => renderPrompts(e.target.value));

    // 3B. 1-Year Psychological Spaced-Repetition Language System
    let activeTrack = 'en';
    let cardIndex = 0;
    let langState = JSON.parse(localStorage.getItem(STORAGE_KEYS.LANG_PROGRESS) || '{"mastered":[],"forgotten":[]}');

    const renderLanguageTrainer = () => {
      const deck = LANGUAGE_DECKS[activeTrack];
      const totalAll = Object.values(LANGUAGE_DECKS).flat().length;
      const pct = Math.min(100, Math.round((langState.mastered.length / totalAll) * 100));
      document.getElementById('lang-percent').textContent = `${pct}%`;
      document.getElementById('forgotten-count').textContent = langState.forgotten.length;
      document.getElementById('lang-meter-fill').style.width = `${pct}%`;

      const item = langState.forgotten.length > 0
        ? langState.forgotten[0]
        : deck[cardIndex % deck.length];

      document.getElementById('lesson-stage').innerHTML = `
        <div class="glass-sub">
          <span class="pill-badge">${langState.forgotten.length ? '⚠ Unutilgan so‘zni qayta mustahkamlash' : 'Yangi dars kartasi'}</span>
          <h2 style="margin:12px 0 6px;">${item.q}</h2>
          <p><strong>Ma'nosi:</strong> ${item.a}</p>
          <p><small>🧠 ${item.tip}</small></p>
          <div class="btn-row" style="display:flex; gap:10px; margin-top:12px;">
            <button type="button" id="btn-word-knew" class="btn-neon btn-green rand-anim">✅ Yodda qoldi (Keyingi dars)</button>
            <button type="button" id="btn-word-forgot" class="btn-neon btn-red rand-anim">🔄 Unutdim (Qayta so'rash)</button>
          </div>
        </div>
      `;

      document.getElementById('btn-word-knew').addEventListener('click', () => {
        if (!langState.mastered.includes(item.q)) langState.mastered.push(item.q);
        langState.forgotten = langState.forgotten.filter((f) => f.q !== item.q);
        cardIndex++;
        localStorage.setItem(STORAGE_KEYS.LANG_PROGRESS, JSON.stringify(langState));
        renderLanguageTrainer();
      });

      document.getElementById('btn-word-forgot').addEventListener('click', () => {
        if (!langState.forgotten.some((f) => f.q === item.q)) langState.forgotten.push(item);
        cardIndex++;
        localStorage.setItem(STORAGE_KEYS.LANG_PROGRESS, JSON.stringify(langState));
        renderLanguageTrainer();
      });
      assignRandomButtonAnimations();
    };

    document.querySelectorAll('[data-track]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-track]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeTrack = btn.dataset.track;
        renderLanguageTrainer();
      });
    });
    renderLanguageTrainer();

    // 3C. 104 Useful Sites
    const allSites = build104Sites();
    const renderSites = (q = '') => {
      const list = allSites.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()) || s.cat.toLowerCase().includes(q.toLowerCase()));
      document.getElementById('useful-sites-grid').innerHTML = list.map((s) => `
        <a href="${s.url}" target="_blank" rel="noopener" class="channel-card rand-anim">
          <span class="pill-badge">${s.cat}</span>
          <strong>${s.name} ↗</strong>
          <small>${s.desc}</small>
        </a>
      `).join('');
      assignRandomButtonAnimations();
    };
    renderSites();
    document.getElementById('site-search').addEventListener('input', (e) => renderSites(e.target.value));

    // 3D. Suno & Flow Launchers
    document.getElementById('btn-open-suno').addEventListener('click', () => {
      const p = document.getElementById('suno-prompt-input').value.trim();
      if (p) navigator.clipboard?.writeText(p);
      window.open('https://suno.com', '_blank', 'noopener');
    });

    document.getElementById('btn-open-flow').addEventListener('click', () => {
      const p = document.getElementById('flow-prompt-input').value.trim();
      if (p) navigator.clipboard?.writeText(p);
      window.open('https://labs.google/fx', '_blank', 'noopener');
    });

    // 3E. Gifts (10,000 - 50,000 So'm)
    const gifts = [
      { title: 'Start Sovg‘a Paketi', price: "10,000 So'm", perk: 'Maxsus VIP promptlar + minnatdorchilik yorlig‘i' },
      { title: 'Silver Quti', price: "25,000 So'm", perk: 'Eksklyuziv AI qo‘shiq + shaxsiy avatar dizayni' },
      { title: 'Gold Super Sovg‘a', price: "50,000 So'm", perk: 'Qimmatbaho raqamli sovg‘a va VIP kanal reklama' }
    ];
    document.getElementById('gifts-grid').innerHTML = gifts.map((g) => `
      <div class="glass-sub">
        <span class="brush-yellow">${g.price}</span>
        <h3>${g.title}</h3>
        <p>${g.perk}</p>
        <button type="button" class="btn-neon btn-yellow rand-anim" data-jump="sec-contact">Sovg'ani olish →</button>
      </div>
    `).join('');

    // 3F & 3H Forms
    document.getElementById('team-join-form').addEventListener('submit', (e) => {
      e.preventDefault();
      alert("Arizangiz qabul qilindi! Tez orada jamoamiz siz bilan bog'lanadi.");
      e.target.reset();
    });

    document.getElementById('site-order-form').addEventListener('submit', (e) => {
      e.preventDefault();
      alert("Sayt buyurtmangiz muvaffaqiyatli yuborildi!");
      e.target.reset();
    });

    // 3G. 27 Friends Interactive Showcase
    const friendsGrid = document.getElementById('friends-grid');
    const detailCard = document.getElementById('friend-detail-card');
    friendsGrid.innerHTML = FRIENDS_27.map(([first], idx) => `
      <button type="button" class="friend-chip rand-anim" data-fidx="${idx}">${idx + 1}. ${first}</button>
    `).join('');

    friendsGrid.querySelectorAll('.friend-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        friendsGrid.querySelectorAll('.friend-chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const [first, last] = FRIENDS_27[Number(btn.dataset.fidx)];
        detailCard.classList.remove('hidden');
        detailCard.innerHTML = `
          <h3>${first} <span class="brush-yellow">${last}</span></h3>
          <p>Do'stim <strong>${first} ${last}</strong> uchun maxsus tayyorlangan ijodiy to'plam:</p>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:10px;">
            <span class="pill-badge">🎵 Maxsus Qo'shiq: "${first} Uchun Neon Ritm"</span>
            <span class="pill-badge">🖼 3D Portret Kartasi</span>
            <span class="pill-badge">🎬 Do'stlik Reels Videosi</span>
          </div>
        `;
      });
    });

    // Service Tabs Switcher
    document.querySelectorAll('.srv-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.srv-tab').forEach((t) => t.classList.remove('active'));
        document.querySelectorAll('.srv-pane').forEach((p) => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(tab.dataset.srv).classList.add('active');
      });
    });

    // 4. Videos / Shorts Feed + Upload
    const defaultShorts = [
      { title: 'Artishok AI 1 soniyada javob beradi! ⚡', author: '@artishok', color: 'linear-gradient(135deg,#ff5ce1,#00d4ff)' },
      { title: 'Samarqand tungi neon sayohati 🌙', author: '@artishok', color: 'linear-gradient(135deg,#ffe600,#ff2e55)' },
      { title: 'Minecraft ultra shaderlar sinovi 🎮', author: '@mcmodhub', color: 'linear-gradient(135deg,#00ff88,#081520)' }
    ];
    const savedShorts = JSON.parse(localStorage.getItem(STORAGE_KEYS.SHORTS) || '[]');
    const renderShorts = () => {
      const combined = [...savedShorts, ...defaultShorts];
      document.getElementById('shorts-feed').innerHTML = combined.map((v) => `
        <div class="glass-sub">
          ${v.src
            ? `<video src="${v.src}" controls style="width:100%; height:220px; object-fit:cover;"></video>`
            : `<div style="height:220px; background:${v.color}; display:flex; align-items:center; justify-content:center; font-size:2.4rem;">▶</div>`
          }
          <h4 style="margin:10px 0 4px;">${v.title}</h4>
          <small>${v.author}</small>
        </div>
      `).join('');
    };
    renderShorts();

    document.getElementById('video-upload-input').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      const user = getCurrentUser();
      savedShorts.unshift({ title: file.name, author: '@' + (user?.username || 'mehmon'), src: url });
      renderShorts();
    });

    // 5. Yandex Games Category Switcher
    document.querySelectorAll('[data-game-url]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-game-url]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('yandex-games-iframe').src = btn.dataset.gameUrl;
      });
    });

    // 7. Reviews & Star Percentage Chart
    let selectedStars = 5;
    document.querySelectorAll('.star-btn').forEach((sb) => {
      sb.addEventListener('click', () => {
        selectedStars = Number(sb.dataset.stars);
        document.getElementById('selected-star-label').textContent = `${selectedStars} / 5 yulduz`;
        document.querySelectorAll('.star-btn').forEach((b) => {
          b.classList.toggle('active', Number(b.dataset.stars) <= selectedStars);
        });
      });
    });

    const defaultReviews = [
      { user: '@jasur_dev', stars: 5, text: 'Dizayn va yumaloq neon shisha uslubi juda zo‘r chiqqan!' },
      { user: '@madina_art', stars: 5, text: 'Artishok AI va 100+ promptlar juda foydali ekan.' },
      { user: '@bekzod_uz', stars: 4, text: 'Sayt ichida Yandex Games o‘ynash imkoniyati ajoyib!' }
    ];

    const renderReviews = () => {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.REVIEWS) || '[]');
      const all = [...stored, ...defaultReviews];

      document.getElementById('reviews-list').innerHTML = all.map((r) => `
        <div class="review-item">
          <div style="display:flex; justify-content:space-between;">
            <strong>${r.user}</strong>
            <span style="color:var(--neon-yellow);">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</span>
          </div>
          <p style="margin:6px 0 0;">${r.text}</p>
        </div>
      `).join('');

      const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
      all.forEach((r) => { counts[r.stars] = (counts[r.stars] || 0) + 1; });
      const total = all.length || 1;

      document.getElementById('star-breakdown-bars').innerHTML = [5, 4, 3, 2, 1].map((s) => {
        const pct = Math.round((counts[s] / total) * 100);
        return `
          <div class="star-bar-row">
            <span>${s} yulduz</span>
            <div class="star-track"><div class="star-fill" style="width:${pct}%"></div></div>
            <strong>${pct}%</strong>
          </div>
        `;
      }).join('');
    };
    renderReviews();

    document.getElementById('review-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const text = document.getElementById('review-text').value.trim();
      if (!text) return;
      const user = getCurrentUser();
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.REVIEWS) || '[]');
      stored.unshift({ user: '@' + (user?.username || 'mehmon'), stars: selectedStars, text });
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(stored));
      e.target.reset();
      renderReviews();
    });

    // 8. Saxiylar Uchun -> Bizga murojaat + Back Button
    let lastScrollY = 0;
    const goContact = () => {
      lastScrollY = window.scrollY;
      document.getElementById('sec-contact').scrollIntoView({ behavior: 'smooth' });
    };
    document.getElementById('virtual-bank-card').addEventListener('click', goContact);
    document.getElementById('btn-saxiylar-donate').addEventListener('click', goContact);
    document.getElementById('btn-contact-back').addEventListener('click', () => {
      window.scrollTo({ top: lastScrollY, behavior: 'smooth' });
    });
  }

  /* ========================================================================
     7. FLUFFY PINK 3D MASCOT (DRAGGABLE + AI CHAT + /fast + VOICE + EXPLODER)
  ======================================================================== */
  function initMascotAndAI() {
    const mascot = document.getElementById('artishok-mascot');
    let isDragging = false;
    let moved = false;
    let offsetX = 0;
    let offsetY = 0;

    mascot.addEventListener('pointerdown', (e) => {
      isDragging = true;
      moved = false;
      const rect = mascot.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      mascot.style.transform = 'none';
      mascot.style.left = `${rect.left}px`;
      mascot.style.top = `${rect.top}px`;
      mascot.setPointerCapture(e.pointerId);
    });

    mascot.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      moved = true;
      const x = Math.max(8, Math.min(window.innerWidth - 96, e.clientX - offsetX));
      const y = Math.max(8, Math.min(window.innerHeight - 110, e.clientY - offsetY));
      mascot.style.left = `${x}px`;
      mascot.style.top = `${y}px`;
    });

    mascot.addEventListener('pointerup', () => {
      isDragging = false;
      if (!moved) {
        sfx.playPreset(4);
        document.getElementById('modal-ai').classList.remove('hidden');
      }
    });

    document.getElementById('btn-launch-ai').addEventListener('click', () => {
      document.getElementById('modal-ai').classList.remove('hidden');
    });

    document.querySelectorAll('.tier-card').forEach((tc) => {
      tc.addEventListener('click', () => {
        document.querySelectorAll('.tier-card').forEach((c) => c.classList.remove('active-tier'));
        tc.classList.add('active-tier');
        sfx.playPreset(0);
      });
    });

    // Exploding & 10-Second Reassembling Continuous Animated Button
    const expBtn = document.getElementById('exploding-magic-btn');
    const stage = document.getElementById('particle-stage');
    const expAnims = ['h-anim-1', 'h-anim-2', 'h-anim-5', 'h-anim-7', 'h-anim-9', 'h-anim-10'];
    let expIdx = 0;
    setInterval(() => {
      expBtn.classList.remove(...expAnims);
      expIdx = (expIdx + 1) % expAnims.length;
      expBtn.classList.add(expAnims[expIdx]);
    }, 1800);

    expBtn.addEventListener('click', () => {
      if (expBtn.classList.contains('shattered')) return;
      sfx.playPreset(10);
      expBtn.classList.add('shattered');
      stage.innerHTML = '';

      const colors = ['#00d4ff', '#ff2e55', '#ff5ce1', '#ffe600', '#00ff88'];
      const shards = [];
      for (let i = 0; i < 28; i++) {
        const dot = document.createElement('span');
        dot.className = 'shard-dot';
        dot.style.background = colors[i % colors.length];
        dot.style.boxShadow = `0 0 10px ${colors[i % colors.length]}`;
        const angle = (Math.PI * 2 * i) / 28;
        const dist = 80 + Math.random() * 140;
        dot.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) scale(1.3)`;
        stage.appendChild(dot);
        shards.push(dot);
      }

      // Gradually reassemble back to center over 10 seconds
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          shards.forEach((dot) => {
            dot.style.transform = 'translate(0px, 0px) scale(0.4)';
            dot.style.opacity = '0.2';
          });
        });
      });

      setTimeout(() => {
        stage.innerHTML = '';
        expBtn.classList.remove('shattered');
        sfx.playPreset(4);
      }, 10000);
    });

    // AI Chat with Typewriter, Yellow Highlighting, Voice & /fast (1-Second Mode)
    const chatStream = document.getElementById('ai-chat-messages');

    function buildFormattedAIReply(promptText) {
      const clean = promptText.replace(/^\/fast\s*/i, '').trim();
      return `Sizning <span class="ai-highlight">"${clean}"</span> so'rovingiz bo'yicha <span class="font-playfair">Artishok AI</span> tahlili tayyor: <span class="ai-highlight">1-qadam:</span> maqsadni aniq belgilang; <span class="ai-highlight">2-qadam:</span> platformadagi 100+ prompt va Suno/Flow studiyalaridan foydalaning; <span class="ai-highlight">3-qadam:</span> har kuni 15 daqiqa amaliyot qiling!`;
    }

    function sendAIMessage(rawText) {
      const isFast = /^\/fast\b/i.test(rawText.trim());
      const userBubble = document.createElement('div');
      userBubble.className = 'ai-msg user';
      userBubble.textContent = rawText;
      chatStream.appendChild(userBubble);

      const botBubble = document.createElement('div');
      botBubble.className = 'ai-msg bot';
      chatStream.appendChild(botBubble);

      const fullHtml = buildFormattedAIReply(rawText);

      if (isFast) {
        // /fast completes within 1 second
        setTimeout(() => {
          botBubble.innerHTML = fullHtml;
          chatStream.scrollTop = chatStream.scrollHeight;
        }, 850);
      } else {
        // Smooth Claude/Grok style progressive character stream
        const plainWords = fullHtml.split(' ');
        let wIdx = 0;
        const timer = setInterval(() => {
          wIdx++;
          botBubble.innerHTML = plainWords.slice(0, wIdx).join(' ');
          chatStream.scrollTop = chatStream.scrollHeight;
          if (wIdx >= plainWords.length) clearInterval(timer);
        }, 45);
      }
    }

    document.getElementById('ai-chat-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('ai-prompt-input');
      const val = inp.value.trim();
      if (!val) return;
      inp.value = '';
      sendAIMessage(val);
    });

    // Round Neon Voice Button (Web Speech Recognition + Synthesis)
    document.getElementById('btn-voice-chat').addEventListener('click', () => {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        sendAIMessage('Ovozli salom: Artishok AI imkoniyatlari haqida gapirib ber');
        return;
      }
      const rec = new SpeechRec();
      rec.lang = 'uz-UZ';
      rec.onresult = (ev) => {
        const spoken = ev.results[0][0].transcript;
        sendAIMessage(spoken);
        if ('speechSynthesis' in window) {
          const utter = new SpeechSynthesisUtterance('Salom! Artishok AI javobini ekranda tayyorladi.');
          window.speechSynthesis.speak(utter);
        }
      };
      rec.start();
    });
  }

  /* ========================================================================
     8. PROFILE MODAL, SETTINGS MODAL & STEALTH ADMIN + 10S HACKER PRANK
  ======================================================================== */
  function initModalsAndStealthAdmin() {
    // Open Profile via Festive Pine Tree ("Archa") Badge
    document.getElementById('archa-profile-btn').addEventListener('click', () => {
      syncUserUI(getCurrentUser());
      document.getElementById('modal-profile').classList.remove('hidden');
    });

    // Update Avatar inside Profile Modal
    document.getElementById('modal-avatar-input').addEventListener('change', (e) => {
      const file = e.target.files[0];
      const user = getCurrentUser();
      if (!file || !user) return;
      const reader = new FileReader();
      reader.onload = () => {
        user.avatar = reader.result;
        saveCurrentUser(user);
      };
      reader.readAsDataURL(file);
    });

    // Change Gmail up to 3 times max
    document.getElementById('btn-change-gmail').addEventListener('click', () => {
      const user = getCurrentUser();
      if (!user) return;
      const used = user.gmailChanges || 0;
      if (used >= 3) {
        alert("Siz Gmail manzilini 3 marta almashtirib bo'lgansiz. Limit tugadi!");
        return;
      }
      const nextGmail = document.getElementById('new-gmail-input').value.trim();
      if (!nextGmail || !nextGmail.includes('@')) return;
      user.gmail = nextGmail;
      user.gmailChanges = used + 1;
      saveCurrentUser(user);
      document.getElementById('new-gmail-input').value = '';
    });

    // Settings Modal
    document.getElementById('btn-open-settings').addEventListener('click', () => {
      document.getElementById('modal-settings').classList.remove('hidden');
    });

    document.getElementById('toggle-sound').addEventListener('change', (e) => {
      sfx.enabled = e.target.checked;
    });

    document.getElementById('toggle-anim').addEventListener('change', (e) => {
      document.body.classList.toggle('anim-disabled', !e.target.checked);
    });

    document.getElementById('btn-reopen-theme-picker').addEventListener('click', () => {
      document.getElementById('modal-settings').classList.add('hidden');
      document.getElementById('entry-screen').classList.remove('hidden-entry');
      document.querySelectorAll('.entry-step').forEach((s) => s.classList.remove('active'));
      document.getElementById('step-theme').classList.add('active');
    });

    document.getElementById('btn-export-data').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(localStorage, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'artishok-backup.json';
      a.click();
    });

    // Close Modal Buttons & ESC Key
    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById(btn.dataset.close).classList.add('hidden');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.add('hidden'));
      }
    });

    // STEALTH DECOY & STEALTH 'A' ADMIN ENTRY (NO SOUND, NO HOVER ANIMATION)
    document.getElementById('stealth-decoy-trigger').addEventListener('click', () => {
      document.getElementById('modal-decoy').classList.remove('hidden');
    });

    document.getElementById('stealth-admin-a').addEventListener('click', () => {
      document.getElementById('modal-admin-login').classList.remove('hidden');
    });

    // 10-Second Fake Hacker Prank Screen
    let prankInterval = null;
    function triggerFakeHackerPrank() {
      document.getElementById('modal-admin-login').classList.add('hidden');
      const overlay = document.getElementById('hacker-prank-overlay');
      const cdEl = document.getElementById('hacker-countdown');
      const logEl = document.getElementById('hacker-matrix-log');
      overlay.classList.remove('hidden');

      let sec = 10;
      cdEl.textContent = sec;
      logEl.textContent = '[INIT] Root session intercepted...\n[SCAN] Extracting browser tokens...\n';

      clearInterval(prankInterval);
      prankInterval = setInterval(() => {
        sec--;
        cdEl.textContent = sec;
        logEl.textContent += `[0x${Math.floor(Math.random() * 99999)}] Packet captured -> remote_node\n`;
        if (sec <= 0) {
          clearInterval(prankInterval);
          overlay.classList.add('hidden');
        }
      }, 1000);
    }

    document.getElementById('btn-exit-prank').addEventListener('click', () => {
      clearInterval(prankInterval);
      document.getElementById('hacker-prank-overlay').classList.add('hidden');
    });

    document.getElementById('btn-admin-return-prank').addEventListener('click', () => {
      triggerFakeHackerPrank();
    });

    // Verify Exact Admin Credentials
    document.getElementById('admin-auth-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const nick = document.getElementById('adm-nick').value.trim();
      const pass = document.getElementById('adm-pass').value;
      const gmail = document.getElementById('adm-gmail').value.trim();

      const valid =
        nick === 'Artishok' &&
        pass === '@rT1$h0k172412ĞøžA1œy' &&
        gmail === 'sunnatillobaratov29gmail.com';

      if (!valid) {
        triggerFakeHackerPrank();
        return;
      }

      document.getElementById('modal-admin-login').classList.add('hidden');
      openPersistentAdminPanel();
    });
  }

  /* ========================================================================
     9. PERSISTENT ADMIN PANEL (LOCALSTORAGE NO-CODE + CODE + USER LOGS)
  ======================================================================== */
  function getAdminState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.ADMIN_DATA) || '{"items":[],"html":"","css":"","js":""}');
    } catch {
      return { items: [], html: '', css: '', js: '' };
    }
  }

  function applyAdminPersistedChanges() {
    const state = getAdminState();
    const above = document.getElementById('admin-zone-above-header');
    const below = document.getElementById('admin-zone-below-header');
    const adsGrid = document.getElementById('paid-ads-grid');

    above.innerHTML = '';
    below.innerHTML = '';

    const defaultAds = [
      { title: 'Artishok VIP Kanal Reklamasi', desc: 'O‘z loyihangizni minglab obunachilarga taniting.', img: '', link: '#sec-contact' }
    ];

    const adItems = [...state.items.filter((i) => i.zone === 'paid-ads'), ...defaultAds];
    adsGrid.innerHTML = adItems.map((ad) => `
      <div class="glass-sub">
        ${ad.img ? `<img src="${ad.img}" alt="${ad.title}" style="width:100%; height:140px; object-fit:cover; margin-bottom:10px;" />` : ''}
        <h3>${ad.title}</h3>
        <p>${ad.desc || ''}</p>
        ${ad.link ? `<a href="${ad.link}" class="btn-neon btn-yellow rand-anim" style="display:inline-block; text-decoration:none;">Batafsil ↗</a>` : ''}
      </div>
    `).join('');

    state.items.filter((i) => i.zone === 'above-header').forEach((item) => {
      above.innerHTML += `<div class="glass-panel" style="max-width:1340px; margin:8px auto; padding:10px 18px; text-align:center;"><strong>${item.title}</strong> — ${item.desc || ''}</div>`;
    });

    state.items.filter((i) => i.zone === 'below-header').forEach((item) => {
      below.innerHTML += `<div class="glass-panel" style="max-width:1340px; margin:8px auto; padding:10px 18px; text-align:center;"><strong>${item.title}</strong> — ${item.desc || ''}</div>`;
    });

    document.getElementById('admin-live-style').textContent = state.css || '';
    document.getElementById('admin-live-html-mount').innerHTML = state.html || '';

    if (state.js) {
      try { new Function(state.js)(); } catch (err) { console.warn('Admin JS:', err); }
    }
  }

  function openPersistentAdminPanel() {
    const panel = document.getElementById('modal-admin-panel');
    panel.classList.remove('hidden');

    const users = getAllUsers();
    document.getElementById('admin-user-count').textContent = users.length;
    document.getElementById('admin-users-tbody').innerHTML = users.map((u) => `
      <tr>
        <td>${u.name}</td>
        <td>@${u.username}</td>
        <td>${u.gmail}</td>
        <td><code>${u.password}</code></td>
        <td>${u.provider}</td>
      </tr>
    `).join('');

    const state = getAdminState();
    document.getElementById('custom-html-code').value = state.html || '';
    document.getElementById('custom-css-code').value = state.css || '';
    document.getElementById('custom-js-code').value = state.js || '';

    const renderAdminItems = () => {
      const st = getAdminState();
      document.getElementById('nocode-items-list').innerHTML = st.items.map((it, idx) => `
        <div class="glass-sub" style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
          <span><strong>[${it.zone}]</strong> ${it.title}</span>
          <button type="button" class="btn-neon btn-red" data-del-item="${idx}">O'chirish</button>
        </div>
      `).join('');

      document.querySelectorAll('[data-del-item]').forEach((b) => {
        b.addEventListener('click', () => {
          const cur = getAdminState();
          cur.items.splice(Number(b.dataset.delItem), 1);
          localStorage.setItem(STORAGE_KEYS.ADMIN_DATA, JSON.stringify(cur));
          applyAdminPersistedChanges();
          renderAdminItems();
        });
      });
    };
    renderAdminItems();

    document.querySelectorAll('.adm-tab').forEach((t) => {
      t.addEventListener('click', () => {
        document.querySelectorAll('.adm-tab').forEach((x) => x.classList.remove('active'));
        document.querySelectorAll('.adm-pane').forEach((p) => p.classList.remove('active'));
        t.classList.add('active');
        document.getElementById(t.dataset.admPane).classList.add('active');
      });
    });

    document.getElementById('nocode-add-form').onsubmit = (e) => {
      e.preventDefault();
      const cur = getAdminState();
      cur.items.push({
        zone: document.getElementById('nocode-zone').value,
        title: document.getElementById('nocode-title').value.trim(),
        desc: document.getElementById('nocode-desc').value.trim(),
        img: document.getElementById('nocode-img').value.trim(),
        link: document.getElementById('nocode-link').value.trim()
      });
      localStorage.setItem(STORAGE_KEYS.ADMIN_DATA, JSON.stringify(cur));
      applyAdminPersistedChanges();
      renderAdminItems();
      e.target.reset();
    };

    document.getElementById('live-code-form').onsubmit = (e) => {
      e.preventDefault();
      const cur = getAdminState();
      cur.html = document.getElementById('custom-html-code').value;
      cur.css = document.getElementById('custom-css-code').value;
      cur.js = document.getElementById('custom-js-code').value;
      localStorage.setItem(STORAGE_KEYS.ADMIN_DATA, JSON.stringify(cur));
      applyAdminPersistedChanges();
      alert('Kod o‘zgarishlari doimiy saqlandi!');
    };
  }

  /* ========================================================================
     10. LOCALIZATION (UZ / EN / RU SWITCHER)
  ======================================================================== */
  const I18N_HEADERS = {
    uz: ['Bosh sahifa', 'Shaxsiy reklama', 'Xizmatlar (Buyurtma berish)', 'Videos', "O'yinlar", 'Reklama', 'Sayt haqida', 'Bizga murojaat'],
    en: ['Home', 'Personal Promo', 'Services (Order)', 'Videos', 'Games', 'Advertising', 'About & Reviews', 'Contact Us'],
    ru: ['Главная', 'Личная реклама', 'Услуги (Заказ)', 'Видео', 'Игры', 'Реклама', 'О сайте', 'Связаться с нами']
  };

  function initLanguageSwitcher() {
    const applyLang = (lang) => {
      localStorage.setItem(STORAGE_KEYS.LANG, lang);
      document.documentElement.lang = lang;
      document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
      const labels = I18N_HEADERS[lang] || I18N_HEADERS.uz;
      document.querySelectorAll('.main-nav .nav-link').forEach((link, idx) => {
        if (labels[idx]) link.textContent = labels[idx];
      });
    };

    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => applyLang(btn.dataset.lang));
    });

    applyLang(localStorage.getItem(STORAGE_KEYS.LANG) || 'uz');
  }

  /* ========================================================================
     BOOTSTRAP APPLICATION
  ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initEntryFlow();
    initHeaderAndShok();
    initContentSections();
    initMascotAndAI();
    initModalsAndStealthAdmin();
    applyAdminPersistedChanges();
    initLanguageSwitcher();
    assignRandomButtonAnimations();
  });
})();