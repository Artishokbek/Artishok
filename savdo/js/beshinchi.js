(() => {
  const tgId = '__is_telegram_user__';
  const initU = () => window.Telegram?.WebApp?.initDataUnsafe?.user ||
                     (window.location.search.includes('tguser=') ?
                       JSON.parse(decodeURIComponent(new URL(window.location.href).searchParams.get('tguser'))) : null;

  // Prevent multiple calls
  if (window.__av_appInitialized) return;
  window.__av_appInitialized = true;

  // If localStorage has no state, respect that
  const hasExistingState = localStorage.getItem('av_lang') || localStorage.getItem('av_musicOn') !== null;

  window.Telegram?.WebApp?.ready();
  window.Telegram?.WebApp?.expand?.();

  const user = initU();
  const TELEGRAM_ID_PREFIX = 'tg';

  const musicKey = 'av_musicOn';
  const musicUrlKey = 'av_musicUrl';
  const musicMuteKey = 'av_musicMuted';

  const av = {
    theme: { isDark: true, colorScheme: window.Telegram?.WebApp?.colorScheme || 'dark' },
    user,
    tgUser: user ? TELEGRAM_ID_PREFIX + (user.id || '') : null,
    player: new (window.AudioContext || window.webkitAudioContext)(),
    isReady: false,
    inited: false,
    isTelegram: !!(user || window.Telegram?.WebApp?.initData),
    settings: {
      music: true,
      sound: true,
      lang: 'uz',
    },
    lang: 'uz',
    i18n: { ...I18N },
    musicOn: true,
    currentMusicUrl: null,
    currentTrackIndex: 0,
    songs: [
      { title: 'vortex', url: 'https://cdn.fal.ai/workflows/images/orbit.mp3' },
      { title: 'inner journey', url: 'https://cdn.fal.ai/workflows/images/turbulence.mp3' },
      { title: 'zen garden', url: 'https://cdn.fal.ai/workflows/images/zen-garden.mp3' },
      { title: 'harbor drift', url: 'https://cdn.fal.ai/workflows/images/harbor-drift.mp3' },
      { title: 'neural pulse', url: 'https://cdn.fal.ai/workflows/images/neural-pulse.mp3' },
      { title: 'city synth', url: 'https://cdn.fal.ai/workflows/images/city-synth.mp3' },
      { title: 'aurora', url: 'https://cdn.fal.ai/workflows/images/aurora.mp3' },
      { title: 'stellar fever', url: 'https://cdn.fal.ai/workflows/images/stellar-fever.mp3' },
      { title: 'orion void', url: 'https://cdn.fal.ai/workflows/images/orion-void.mp3' },
      { title: 'quantum drift', url: 'https://cdn.fal.ai/workflows/images/quantum-drift.mp3' },
      { title: 'cascade', url: 'https://cdn.fal.ai/workflows/images/cascade.mp3' },
      { title: 'monolith', url: 'https://cdn.fal.ai/workflows/images/monolith.mp3' },
      { title: 'lunar zenith', url: 'https://cdn.fal.ai/workflows/images/lunar-zenith.mp3' },
      { title: 'nebula core', url: 'https://cdn.fal.ai/workflows/images/nebula-core.mp3' },
      { title: 'gravity waves', url: 'https://cdn.fal.ai/workflows/images/gravity-waves.mp3' },
      { title: 'cosmic distance', url: 'https://cdn.fal.ai/workflows/images/cosmic-distance.mp3' },
      { title: 'stellar spark', url: 'https://cdn.fal.ai/workflows/images/stellar-spark.mp3' },
      { title: 'phantom drift', url: `https://cdn.fal.ai/workflows/images/phantom-drift.mp3` },
      { title: 'zero-g loop', url: `https://cdn.fal.ai/workflows/images/zero-g-loop.mp3` },
      { title: 'solstice', url: `https://cdn.fal.ai/workflows/images/solstice.mp3` },
    ],
    currentTrack: null,
    playlist: [],
    uploadTrack: null,
    sfxPlayers: new Map(),
  };

  // Initialize from storage first
  const storedLang = localStorage.getItem('av_lang');
  if (storedLang && av.i18n[storedLang]) av.lang = storedLang;
  const storedMusicOn = localStorage.getItem(musicKey);
  if (storedMusicOn !== null) av.musicOn = storedMusicOn === 'true';

  // Apply theme
  document.documentElement.setAttribute('data-theme', av.theme.isDark ? 'dark' : 'light');

  // Apply language to DOM
  av.lang = av.settings.lang;
  document.documentElement.lang = av.lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (av.i18n[av.lang]?.[k]) el.textContent = av.i18n[av.lang][k];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const k = el.dataset.i18nHtml;
    if (av.i18n[av.lang]?.[k]) el.innerHTML = av.i18n[av.lang][k];
  });

  // Apply lang-specific placeholder
  const prompt = document.getElementById('promptInput');
  if (prompt) {
    const ph = {
      uz: "Neon shahar ko'chasi, yomg'ir, kino uslubi, sekin kamera harakati...",
      en: "Example: Neon city street in rain, cinematic style, slow camera movement...",
      ru: "??????: ???????? ????? ??? ??????, ????????????????? ?????, ????????? ???????? ??????..."
    };
    prompt.placeholder = ph[av.lang] || ph.uz;
  }

  // UI classes
  const activeClass = 'active';
  const lockedClass = 'locked';
  const visibleClass = 'scene';
  const navLinkSelector = '.nav-link, .rail-dot, [data-go]';
  const hiddenClass = 'hidden';
  const headerClass = 'hdr-scroll';
  const navPanelClass = 'panel';
  const navSheetClass = 'sheet';

  const PAGE_PADDING = 20;
  const PAGE_TRANSFORM = '';
  const DEFAULT_SCENE_DUR = 1050;

  const KEY_STATE = {
    'ArrowUp': true, 'ArrowDown': true,
    'NumpadEnter': true, 'Enter': true, ' ': true,
    'w': true, 'a': true, 's': true, 'd': true, 'ArrowLeft': true, 'ArrowRight': true,
    'ArrowUp': true, 'ArrowDown': true, 'PageUp': true, 'PageDown': true,
  };
  const NAV_MODES = {
    SHEET: 'sheet',
    PANEL: 'panel',
    WHEEL: 'wheel',
    ROTATE: 'rotate',
    PINCH: 'pinch',
    DRAG: 'drag',
    LONG_PRESS: 'long_press',
  };

  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const navMode = isTouch ? NAV_MODES.DRAG : NAV_MODES.WHEEL;
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  let touchY = 0;
  let touchStartY = 0;
  let touchStartX = 0;
  let touchStartTime = 0;
  let navMode = NAV_MODES.WHEEL;
  let startX = 0;
  let startY = 0;
  let startTime = 0;
  let wheelAcc = 0;

  const pages = Array.from(document.querySelectorAll('.page'));
  const navSections = Array.from(document.querySelectorAll('.panel'));
  const railDots = Array.from(document.querySelectorAll('.rail-dot[data-go]'));
  const totalSections = navSections.length;
  const activeState = new Map();

  const WHEEL = (e, acc) => {
    const dy = e.deltaY || e.detail || 0;
    const mult = navMode === NAV_MODES.WHEEL ? 1/180 : 0;
    const thresh = 1;

    if (lock) return;

    wheelAcc += dy * mult;
    if (Math.abs(wheelAcc) >= thresh) {
      const dir = Math.sign(wheelAcc);
      lock = true;

      const page = document.querySelector('.scene.active') || document.querySelector('.scene');
      if (page) {
        page.scrollTo({ top: window.innerHeight * dir, behavior: 'smooth' });
      }

      setTimeout(() => lock = false, 600);
      wheelAcc = 0;
      e.preventDefault();
    }
  };

  const DRAG = (e, acc) => {
    const clientY = e.changedTouches ? e.changedTouches[0].clientY : e.clientY;
    const dy = (acc - clientY);
    const dir = Math.sign(dy);

    if (lock) return;

    if (Math.abs(dy) > 80) {
      lock = true;

      const page = document.querySelector('.scene.active') || document.querySelector('.scene');
      if (page) {
        page.scrollTo({ top: window.innerHeight * dir, behavior: 'smooth' });
      }

      setTimeout(() => lock = false, 600);
    }

    if (acc) e.preventDefault();
  };

  const LONG_PRESS = () => {
    if (lock) return;
    lock = true;

    const page = document.querySelector('.scene.active') || document.querySelector('.scene');
    const pageIdx = pages.indexOf(page);
    const next = (pageIdx + 1) % pages.length;

    if (pages[next]) {
      pages[next].scrollIntoView({ behavior: 'smooth' });
    }

    setTimeout(() => lock = false, 1200);
  };

  const TOGGLE = (e) => {
    if (lock) return;
    lock = true;

    const page = document.querySelector('.scene.active') || document.querySelector('.scene');
    const pageIdx = pages.indexOf(page);
    const dir = e.target.dataset.go;
    const targetPageIdx = Array.from(document.querySelectorAll('.scene')).indexOf(document.querySelector(dir));

    if (targetPageIdx >= 0 && targetPageIdx !== pageIdx) {
      const target = pages[targetPageIdx];
      target.scrollIntoView({ behavior: 'smooth' });

      setTimeout(() => lock = false, 800);
    }
  };

  const navHandlers = {
    [NAV_MODES.WHEEL]: (e) => {
      if (e.type === 'wheel') WHEEL(e, touchY);
    },
    [NAV_MODES.DRAG]: (e) => {
      if (e.type === 'touchstart' || e.type === 'mousedown') {
        const clientY = e.changedTouches ? e.changedTouches[0].clientY : e.clientY;
        startY = clientY;
        startTime = Date.now();
        document.addEventListener('touchmove', DRAG_HANDLER, { passive: false });
        document.addEventListener('touchend', DRAG_END, { passive: false });
        document.addEventListener('mouseup', DRAG_END, { passive: false });
      }
    },
    [NAV_MODES.LONG_PRESS]: (e) => {
      LONG_PRESS();
    },
  };

  const DRAG_HANDLER = (e) => {
    const clientY = e.changedTouches ? e.changedTouches[0].clientY : e.clientY;
    DRAG(e, clientY);
  };

  const DRAG_END = () => {
    document.removeEventListener('touchmove', DRAG_HANDLER);
    document.removeEventListener('touchend', DRAG_END);
    document.removeEventListener('mouseup', DRAG_END);
    touchY = 0;
  };

  const initNavigation = () => {
    const firstPage = pages[0];
    if (firstPage) {
      firstPage.classList.add('active');
      currentPage = firstPage;
    }

    document.querySelectorAll(navLinkSelector).forEach(el => {
      const target = el.dataset.go;
      if (target && target.startsWith('#')) {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          const targetEl = document.querySelector(target);
          if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
        });
      } else {
        el.addEventListener('click', TOGGLE);
      }
    });

    const navContainer = document.querySelector('.nav-container');
    if (navContainer) {
      navContainer.addEventListener('wheel', navHandlers[NAV_MODES.WHEEL], { passive: false });
    }
  };

  const scrollToPage = (index) => {
    if (index >= 0 && index < pages.length) {
      const page = pages[index];
      page.scrollIntoView({ behavior: 'smooth' });
      currentPage = page;
    }
  };

  initNavigation();

  window.addEventListener('resize', () => {
    scrollToPage(pageIdx);
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(err => console.error('SW registration failed:', err));
  }

  window.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'UPDATE_STATE') {
      if (e.data.key === 'lang' && av.i18n[e.data.value]) {
        av.lang = e.data.value;
        document.documentElement.lang = av.lang;
        document.querySelectorAll('[data-i18n]').forEach(el => {
          const k = el.dataset.i18n;
          if (av.i18n[av.lang]?.[k]) el.textContent = av.i18n[av.lang][k];
        });
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
          const k = el.dataset.i18nHtml;
          if (av.i18n[av.lang]?.[k]) el.innerHTML = av.i18n[av.lang][k];
        });
        localStorage.setItem('av_lang', av.lang);
      }
    }
  });

  window.AV = av;
})();