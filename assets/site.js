/* ==========================================================================
   진구니 스튜디오 (Jinguni Studio) — 공용 스크립트
   · 고객지원 이메일 상수 1곳 (SUPPORT_EMAIL) → 모든 .js-email 요소에 반영
   · KO / EN 언어 전환 (index.html) · 스크린샷 갤러리 + 라이트박스 · 스크롤 등장
   ========================================================================== */

/* ▶ 고객지원 이메일 (확정: 2026-12-30) — 변경 시 이 한 줄만 고치면 됩니다. */
var SUPPORT_EMAIL = 'jingunistudio@gmail.com';

(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var LANG_KEY = 'jinguni-studio-lang';

  /* ------------------------------------------------------------------------
     1) 고객지원 이메일 반영
     ------------------------------------------------------------------------ */
  function applyEmail() {
    var links = doc.querySelectorAll('.js-email');
    for (var i = 0; i < links.length; i++) {
      var el = links[i];
      el.setAttribute('href', 'mailto:' + SUPPORT_EMAIL);
      if (el.hasAttribute('data-email-text')) {
        el.textContent = SUPPORT_EMAIL;
      }
    }
  }

  /* ------------------------------------------------------------------------
     2) 다국어 (KO 기본 → EN 사전)
     ------------------------------------------------------------------------ */
  var EN = {
    'meta.title': 'Jinguni Studio · Indie Game Studio',
    'meta.desc': 'We craft stories that linger at your fingertips. Jinguni Studio is an indie game studio making turn-based SRPGs, action RPGs and card baseball for Android.',
    'skip': 'Skip to content',
    'nav.games': 'Games',
    'nav.about': 'Studio',
    'nav.support': 'Support',
    'nav.menu': 'Menu',
    'hero.eyebrow': 'Indie Game Studio',
    'hero.title': 'Jinguni Studio',
    'hero.tagline': 'Stories that linger at your fingertips.',
    'hero.lead': 'We build mobile games with tactile combat and worlds you remember. Four titles are now preparing for launch on Android.',
    'hero.cta1': 'See what\u2019s coming',
    'hero.cta2': 'About the studio',
    'hero.stat1': 'games in the works',
    'hero.stat2': 'coming to Google Play',
    'hero.stat3': 'toward our first launch',
    'hero.chipSmall': 'In development',
    'hero.chipText': '\u300aVellanore\u300b \u2014 HD-2D turn-based SRPG',
    'hero.imgAlt': 'Vellanore title screen',
    'games.eyebrow': 'Showcase',
    'games.h2': 'Four worlds preparing for launch',
    'games.lead': 'Two turn-based SRPGs, a side-scrolling action RPG and a card baseball sim \u2014 four Android games, each with its own genre and feel.',
    'g1.chip1': 'Quarter-view HD-2D turn-based SRPG',
    'g1.model': 'Premium',
    'g1.title': 'Vellanore',
    'g1.sub': 'VELLANOR CHRONICLES',
    'g1.desc': 'Vellanore \u2014 a continent steeped in magic. Across golden fields and ruined castles, a knight, a mage and an archer fight as one party. A quarter-view HD-2D tactical RPG where reading the terrain, facing and skill combos turns a single move into the whole battle.',
    'g1.p1': 'HD-2D battlefields blending pixel art with 3D lighting',
    'g1.p2': 'One-turn tactics linking move, attack, skill and item',
    'g1.p3': 'A story-driven world map with character events',
    'g1.ver': 'v0.3.0 \u00b7 In development',
    'g1.status': 'Coming soon',
    'g1.c1': 'Title screen',
    'g1.c2': 'Battle \u2014 HD-2D grid',
    'g1.c3': 'Story scene',
    'g1.c4': 'World map \u2014 stage select',
    'g2.chip1': 'Cartoon cel-shaded turn-based SRPG',
    'g2.model': 'Premium',
    'g2.title': 'Knights of the Wind',
    'g2.sub': 'KNIGHTS OF THE WIND',
    'g2.desc': 'The tale of a band of young knights who protect a windswept meadow village. Hand-drawn cel-shaded art and a turn-based battle system anyone can pick up make every stage light and joyful from the very first fight.',
    'g2.p1': 'Bright, warm battlefields drawn in cartoon cel-shading',
    'g2.p2': 'Clear objectives in every turn-based stage',
    'g2.p3': 'An intuitive UI for moving, attacking and waiting',
    'g2.ver': 'v0.2.2 \u00b7 In development',
    'g2.status': 'Coming soon',
    'g2.c1': 'Title screen',
    'g2.c2': 'Battle grid',
    'g2.c3': 'Stage world map',
    'g2.c4': 'Dialogue scene',
    'g3.chip1': 'Side-scrolling action RPG \u00b7 6 classes',
    'g3.model': 'Free \u00b7 In-app purchases + ads',
    'g3.title': 'Dungeon Blaze',
    'g3.sub': 'DUNGEON BLAZE',
    'g3.desc': 'A side-scrolling action RPG that carves deep into the dungeon with six distinct classes, from swordsman to brawler. Snappy combos, flashy skill effects and fifteen monster types await across forest, cave, snowfield and volcano.',
    'g3.p1': 'Six classes, each with its own style of combat',
    'g3.p2': 'Punchy hits from chained combos and skills',
    'g3.p3': 'Dungeons from forest to volcano, with 15 monster types',
    'g3.ver': 'v3.0.4',
    'g3.status': 'Coming soon',
    'g3.c1': 'Title screen',
    'g3.c2': 'Battle \u2014 forest dungeon',
    'g3.c3': 'World \u2014 dungeon select',
    'g3.c4': 'Party \u2014 sortie prep',
    'g4.chip1': 'Fictional card baseball sim',
    'g4.model': 'Free \u00b7 In-app purchases + ads',
    'g4.title': 'Stadium Night Card Baseball',
    'g4.sub': 'STADIUM NIGHT CARD BASEBALL',
    'g4.desc': 'Build your own team from 144 unique fictional player cards under the stadium lights. From card draws and lineup building to season league, PvP and rankings \u2014 play a whole season in one hand.',
    'g4.p1': '144 unique player cards and 10-pull draws',
    'g4.p2': 'A lineup board for batting order and field positions',
    'g4.p3': 'Season league, PvP and rankings',
    'g4.ver': 'v1.1.1',
    'g4.status': 'Coming soon',
    'g4.c1': 'Home screen',
    'g4.c2': 'Match screen',
    'g4.c3': 'Lineup board',
    'g4.c4': '10-pull results',
    'about.eyebrow': 'The Studio',
    'about.h2': 'We make games that stay with you',
    'about.lead': 'Jinguni Studio is a small independent game studio. Before big marketing, we think first about the one match you\u2019ll be glad you played.',
    'about.p1t': 'Story',
    'about.p1d': 'Before a single battle, we draw the world and the characters that will stay with you afterward.',
    'about.p2t': 'Feel',
    'about.p2d': 'Combat that answers every tap, screens that read at a glance, and flow that never gets in the way.',
    'about.p3t': 'Fair by design',
    'about.p3d': 'Paid package games carry no ads. Free games are supported by in-app purchases and ads.',
    'support.eyebrow': 'Support',
    'support.h2': 'Need a hand?',
    'support.desc': 'If something isn\u2019t working or you have a question about a game, email us at the address below. We\u2019ll reply in order as soon as we can.',
    'support.copy': 'Copy email',
    'support.copied': 'Copied!',
    'support.note': 'Payments and refunds are handled under Google Play policy.',
    'footer.tag': 'Stories that linger at your fingertips.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.support': 'Support',
    'lb.zoom': 'Zoom'
  };

  var koDefaults = {};
  var i18nEls = [];
  var currentLang = 'ko';
  /* DOM에 없는 상태 문구용 한국어 기본값 */
  var KO_EXTRA = { 'support.copied': '복사됨!', 'support.copy': '이메일 복사' };

  function collectI18n() {
    i18nEls = [].slice.call(doc.querySelectorAll('[data-i18n]'));
    for (var i = 0; i < i18nEls.length; i++) {
      var el = i18nEls[i];
      var key = el.getAttribute('data-i18n');
      if (!(key in koDefaults)) koDefaults[key] = el.textContent;
    }
  }

  function t(key) {
    if (currentLang === 'en' && key in EN) return EN[key];
    if (key in koDefaults) return koDefaults[key];
    if (key in KO_EXTRA) return KO_EXTRA[key];
    return key;
  }

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'ko';
    root.setAttribute('lang', currentLang);
    for (var i = 0; i < i18nEls.length; i++) {
      var el = i18nEls[i];
      var key = el.getAttribute('data-i18n');
      var val = currentLang === 'en' && key in EN ? EN[key] : koDefaults[key];
      if (val !== undefined) el.textContent = val;
    }
    /* 메타 태그 */
    var md = doc.querySelector('meta[name="description"]');
    if (md && currentLang === 'en') md.setAttribute('content', EN['meta.desc']);
    if (md && currentLang === 'ko' && koDefaults['meta.desc']) md.setAttribute('content', koDefaults['meta.desc']);
    /* 갤러리 대체 텍스트/캡션 갱신 */
    for (var g = 0; g < galleries.length; g++) galleries[g].refreshText();
    /* 토글 버튼 상태 */
    var btns = doc.querySelectorAll('[data-lang-btn]');
    for (var b = 0; b < btns.length; b++) {
      btns[b].setAttribute('aria-pressed', btns[b].getAttribute('data-lang-btn') === currentLang ? 'true' : 'false');
    }
    try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) {}
  }

  function initLang() {
    collectI18n();
    var md = doc.querySelector('meta[name="description"]');
    if (md) koDefaults['meta.desc'] = md.getAttribute('content') || '';
    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    if (saved === 'en' || saved === 'ko') {
      applyLang(saved);
    } else {
      applyLang('ko');
    }
    var btns = doc.querySelectorAll('[data-lang-btn]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        applyLang(this.getAttribute('data-lang-btn'));
      });
    }
  }

  /* ------------------------------------------------------------------------
     3) 스크린샷 갤러리 + 라이트박스
     ------------------------------------------------------------------------ */
  var galleries = [];
  var lightbox = null;
  var lbState = { gallery: null, index: 0, opener: null };

  function Gallery(rootEl) {
    this.root = rootEl;
    this.main = rootEl.querySelector('.shot-main');
    this.mainImg = this.main ? this.main.querySelector('img') : null;
    this.thumbs = [].slice.call(rootEl.querySelectorAll('.thumb'));
    this.idx = 0;
    this.name = rootEl.getAttribute('data-gallery') || '';
    this.nameEn = rootEl.getAttribute('data-gallery-en') || this.name;
    var self = this;
    if (this.main) {
      this.main.addEventListener('click', function () { openLightbox(self, self.idx, self.main); });
    }
    this.thumbs.forEach(function (thumb, i) {
      thumb.addEventListener('click', function () { self.select(i); });
    });
  }
  Gallery.prototype.cap = function (i) {
    var th = this.thumbs[i];
    if (!th) return '';
    return currentLang === 'en' ? (th.getAttribute('data-cap-en') || th.getAttribute('data-cap-ko') || '') : (th.getAttribute('data-cap-ko') || '');
  };
  Gallery.prototype.full = function (i) {
    var th = this.thumbs[i];
    return th ? th.getAttribute('data-full') : '';
  };
  Gallery.prototype.select = function (i) {
    if (i < 0 || i >= this.thumbs.length) return;
    this.idx = i;
    if (this.mainImg) {
      this.mainImg.src = this.full(i);
      this.mainImg.alt = this.cap(i);
    }
    this.thumbs.forEach(function (th, k) {
      var on = k === i;
      th.classList.toggle('is-active', on);
      th.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  };
  Gallery.prototype.refreshText = function () {
    if (this.mainImg) this.mainImg.alt = this.cap(this.idx);
    for (var i = 0; i < this.thumbs.length; i++) {
      var im = this.thumbs[i].querySelector('img');
      if (im) im.alt = this.cap(i);
    }
  };

  function initGalleries() {
    var nodes = doc.querySelectorAll('[data-gallery]');
    for (var i = 0; i < nodes.length; i++) galleries.push(new Gallery(nodes[i]));
    lightbox = doc.getElementById('lightbox');
    if (!lightbox) return;
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    lightbox.querySelector('.lb-close').addEventListener('click', closeLightbox);
    lightbox.querySelector('.lb-prev').addEventListener('click', function () { stepLightbox(-1); });
    lightbox.querySelector('.lb-next').addEventListener('click', function () { stepLightbox(1); });
    doc.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  function renderLightbox() {
    var g = lbState.gallery;
    if (!g) return;
    var img = lightbox.querySelector('.lb-img');
    var cap = lightbox.querySelector('.lb-cap-name');
    var cnt = lightbox.querySelector('.lb-cap-count');
    img.src = g.full(lbState.index);
    img.alt = g.cap(lbState.index);
    if (cap) cap.textContent = currentLang === 'en' ? g.nameEn : g.name;
    if (cnt) cnt.textContent = g.cap(lbState.index) + '  \u00b7  ' + (lbState.index + 1) + ' / ' + g.thumbs.length;
  }

  function openLightbox(gallery, index, opener) {
    if (!lightbox) return;
    lbState.gallery = gallery;
    lbState.index = index;
    lbState.opener = opener || null;
    renderLightbox();
    lightbox.hidden = false;
    doc.body.style.overflow = 'hidden';
    var closeBtn = lightbox.querySelector('.lb-close');
    if (closeBtn) closeBtn.focus();
  }

  function stepLightbox(dir) {
    var g = lbState.gallery;
    if (!g) return;
    var n = g.thumbs.length;
    lbState.index = (lbState.index + dir + n) % n;
    renderLightbox();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    doc.body.style.overflow = '';
    if (lbState.opener && typeof lbState.opener.focus === 'function') lbState.opener.focus();
  }

  /* ------------------------------------------------------------------------
     4) 이메일 복사 버튼
     ------------------------------------------------------------------------ */
  function initCopy() {
    var btn = doc.getElementById('copy-email');
    if (!btn) return;
    var label = btn.querySelector('[data-i18n]') || btn;
    var timer = null;
    btn.addEventListener('click', function () {
      var done = function () {
        var prev = label.getAttribute('data-i18n');
        label.textContent = t('support.copied');
        btn.classList.add('is-copied');
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () {
          label.textContent = t('support.copy');
          btn.classList.remove('is-copied');
        }, 1900);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(SUPPORT_EMAIL).then(done, function () { fallbackCopy(); done(); });
      } else {
        fallbackCopy();
        done();
      }
    });
    function fallbackCopy() {
      try {
        var ta = doc.createElement('textarea');
        ta.value = SUPPORT_EMAIL;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        doc.body.appendChild(ta);
        ta.select();
        doc.execCommand('copy');
        doc.body.removeChild(ta);
      } catch (e) {}
    }
  }

  /* ------------------------------------------------------------------------
     5) 모바일 메뉴 토글
     ------------------------------------------------------------------------ */
  function initNav() {
    var header = doc.querySelector('.site-header');
    var toggle = doc.querySelector('.nav-toggle');
    if (!header || !toggle) return;
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    var links = header.querySelectorAll('.nav-links a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        header.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    }
    doc.addEventListener('click', function (e) {
      if (!header.contains(e.target)) {
        header.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ------------------------------------------------------------------------
     6) 스크롤 등장 효과
     ------------------------------------------------------------------------ */
  function initReveal() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var els = [].slice.call(doc.querySelectorAll('.reveal'));
    if (!els.length) return;
    root.classList.add('reveal-ready');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
    /* 안전장치: 5초 뒤에도 화면 밖이라 못 본 요소가 있으면 그대로 보이도록 보장 */
    window.setTimeout(function () {
      els.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.4) el.classList.add('in');
      });
    }, 400);
  }

  /* ------------------------------------------------------------------------
     시작
     ------------------------------------------------------------------------ */
  function start() {
    applyEmail();
    initGalleries();
    initLang();
    initCopy();
    initNav();
    initReveal();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start);
  else start();
})();
