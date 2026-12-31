/* ==========================================================================
   진구니 스튜디오 (Jinguni Studio) — 공용 스크립트
   · 고객지원 이메일 상수 1곳 (SUPPORT_EMAIL) → 모든 .js-email 요소에 반영
   · KO / EN / JA / ZH (간체) 언어 전환 (index.html · privacy.html · terms.html)
     - 브라우저 언어 자동 감지 + localStorage 저장 + 수동 전환 버튼
   · 스크린샷 갤러리 + 라이트박스 · 스크롤 등장
   ========================================================================== */

/* ▶ 고객지원 이메일 (확정: 2026-12-30) — 변경 시 이 한 줄만 고치면 됩니다. */
var SUPPORT_EMAIL = 'jingunistudio@gmail.com';

(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var LANG_KEY = 'jinguni-studio-lang';
  var LANGS = ['ko', 'en', 'ja', 'zh'];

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
     2) 다국어 사전 (KO 기본은 HTML 원문에서 수집 → EN / JA / ZH 사전)
     ------------------------------------------------------------------------ */
  var EN = {
    'meta.title': 'Jinguni Studio · Indie Game Studio',
    'meta.desc': 'We craft stories that linger at your fingertips. Jinguni Studio is an indie game studio making Android games: the turn-based SRPGs Vellanore and Knights of the Wind, the side-scrolling action RPG Dungeon Blaze and the card baseball game Stadium Night Card Baseball.',
    'meta.ogDesc': 'We craft stories that linger at your fingertips. An indie game studio making turn-based SRPGs, action RPGs and card baseball for Android.',
    'meta.twDesc': 'Stories that linger at your fingertips.',
    'skip': 'Skip to content',
    'nav.games': 'Games',
    'nav.about': 'Studio',
    'nav.support': 'Support',
    'nav.menu': 'Menu',
    'nav.mainLabel': 'Main navigation',
    'brand.home': 'Jinguni Studio home',
    'lang.group': 'Language',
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
    'hero.chipText': '\u300aVellanore\u300b \u2014 HD\u20112D turn-based SRPG',
    'hero.imgAlt': 'Vellanore title screen \u2014 a fantasy world where four heroes stand',
    'games.eyebrow': 'Showcase',
    'games.h2': 'Four worlds preparing for launch',
    'games.lead': 'Two turn-based SRPGs, a side-scrolling action RPG and a card baseball sim \u2014 four Android games, each with its own genre and feel.',
    'g1.chip1': 'Quarter-view HD\u20112D turn-based SRPG',
    'g1.model': 'Premium',
    'g1.title': 'Vellanore',
    'g1.sub': 'VELLANOR',
    'g1.desc': 'Vellanore \u2014 a continent steeped in magic. Across golden fields and ruined castles, a knight, a mage and an archer fight as one party. A quarter-view HD\u20112D tactical RPG where reading the terrain, facing and skill combos can turn the tide of battle with a single move.',
    'g1.p1': 'HD\u20112D battlefields blending pixel art with 3D lighting',
    'g1.p2': 'One-turn tactics linking move, attack, skill and item',
    'g1.p3': 'A story-driven world map with character events',
    'g1.ver': 'v0.3.0 \u00b7 In development',
    'g1.status': 'Coming soon',
    'g1.c1': 'Title screen',
    'g1.c2': 'Battle \u2014 HD\u20112D grid',
    'g1.c3': 'Story scene',
    'g1.c4': 'World map \u2014 stage select',
    'g1.zoomAria': 'Zoom Vellanore screenshot',
    'g1.thumbsAria': 'Vellanore screenshot selector',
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
    'g2.zoomAria': 'Zoom Knights of the Wind screenshot',
    'g2.thumbsAria': 'Knights of the Wind screenshot selector',
    'g3.chip1': 'Side-scrolling action RPG \u00b7 6 classes',
    'g3.model': 'Free \u00b7 In\u2011app purchases + ads',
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
    'g3.zoomAria': 'Zoom Dungeon Blaze screenshot',
    'g3.thumbsAria': 'Dungeon Blaze screenshot selector',
    'g4.chip1': 'Fictional card baseball sim',
    'g4.model': 'Free \u00b7 In\u2011app purchases + ads',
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
    'g4.zoomAria': 'Zoom Stadium Night Card Baseball screenshot',
    'g4.thumbsAria': 'Stadium Night Card Baseball screenshot selector',
    'about.eyebrow': 'The Studio',
    'about.h2': 'We make games that stay with you',
    'about.lead': 'Jinguni Studio is a small independent game studio. Before big marketing, we think first about the one match you\u2019ll be glad you played.',
    'about.p1t': 'Story',
    'about.p1d': 'Before a single battle, we draw the world and the characters that will stay with you afterward.',
    'about.p2t': 'Feel',
    'about.p2d': 'Combat that answers every tap, screens that read at a glance, and flow that never gets in the way.',
    'about.p3t': 'Fair by design',
    'about.p3d': 'Paid package games carry no ads. Free games are supported by in\u2011app purchases and ads.',
    'support.eyebrow': 'Support',
    'support.h2': 'Need a hand?',
    'support.desc': 'If something isn\u2019t working or you have a question about a game, email us at the address below. We\u2019ll reply in order as soon as we can.',
    'support.copy': 'Copy email',
    'support.copied': 'Copied!',
    'support.note': 'Payments and refunds are handled under Google Play policy.',
    'footer.tag': 'Stories that linger at your fingertips.',
    'footer.home': 'Home',
    'footer.privacy': 'Privacy Policy',
    'g3.rates': 'Draw rates \u2014 Common 20.0000% \u00b7 Uncommon 35.0000% \u00b7 Rare 28.0000% \u00b7 Heroic 13.0000% \u00b7 Legendary 4.0000%',
    'g4.rates': 'Draw rates \u2014 SSR 3.0000% \u00b7 SR 12.0000% \u00b7 R 35.0000% \u00b7 N 50.0000% \u00b7 50-draw pity',
    'footer.rates': 'Draw rates',
    'footer.terms': 'Terms of Service',
    'footer.jplegal': 'Japan Legal Notices',
    'footer.support': 'Support',
    'lb.zoom': 'Zoom',
    'lb.dialog': 'Screenshot preview',
    'lb.close': 'Close (Esc)',
    'lb.prev': 'Previous screenshot',
    'lb.next': 'Next screenshot',
    /* 법률 문서 공용 */
    'doc.skip': 'Skip to content',
    'doc.nav.label': 'Document menu',
    'doc.nav.home': 'Home',
    'doc.nav.privacy': 'Privacy Policy',
    'doc.nav.terms': 'Terms of Service',
    'doc.back': '\u2190 Back to Jinguni Studio home',
    'doc.toc.label': 'Table of contents',
    'doc.toc.title': 'Contents',
    'doc.meta.studio': 'Jinguni Studio',
    'doc.meta.applies': 'Four Android games and related services',
    /* privacy.html */
    'privacy.metaTitle': 'Privacy Policy \u2014 Jinguni Studio',
    'privacy.metaDesc': 'Privacy Policy for the Android games of Jinguni Studio \u2014 available in Korean, English, Japanese and Simplified Chinese.',
    'privacy.title': 'Privacy Policy',
    'privacy.sub': 'Legal Notice',
    'privacy.meta.effective': 'Effective 2026-12-30',
    'privacy.toc1': 'Information We Collect',
    'privacy.toc2': 'Paid Package Games',
    'privacy.toc3': 'Free Games \u2014 Ads & Purchases',
    'privacy.toc4': 'Children\u2019s Privacy',
    'privacy.toc5': 'Retention & Deletion',
    'privacy.toc6': 'Third-Party Services',
    'privacy.toc7': 'Changes to This Policy',
    'privacy.toc8': 'Contact',
    'privacy.s1.h': '1. Information We Collect',
    'privacy.s2.h': '2. Paid Package Games\u00a0\u2014 No Ads, Local Save',
    'privacy.s3.h': '3. Free Games \u2014 Ads (Google AdMob) & In\u2011app Purchases',
    'privacy.s4.h': '4. Children\u2019s Privacy',
    'privacy.s5.h': '5. Retention and Deletion',
    'privacy.s6.h': '6. Sharing and Third\u2011Party Services',
    'privacy.s7.h': '7. Changes to This Policy',
    'privacy.s8.h': '8. Contact',
    /* terms.html */
    'terms.metaTitle': 'Terms of Service \u2014 Jinguni Studio',
    'terms.metaDesc': 'Terms of Service for the Android games of Jinguni Studio \u2014 available in Korean, English, Japanese and Simplified Chinese.',
    'terms.title': 'Terms of Service',
    'terms.sub': 'Legal Notice',
    'terms.meta.effective': 'Effective 2026-12-30',
    'terms.toc1': 'Purpose',
    'terms.toc2': 'Definitions',
    'terms.toc3': 'License',
    'terms.toc4': 'Paid Games & Refunds',
    'terms.toc5': 'In\u2011app Purchases & Ads',
    'terms.toc6': 'User Obligations',
    'terms.toc7': 'Intellectual Property',
    'terms.toc8': 'Changes & Suspension',
    'terms.toc9': 'Limitation of Liability',
    'terms.toc10': 'Governing Law & Disputes',
    'terms.toc11': 'Contact',
    'terms.toc12': 'Supplementary Provisions',
    'terms.s1.h': 'Article 1 (Purpose)',
    'terms.s2.h': 'Article 2 (Definitions)',
    'terms.s3.h': 'Article 3 (License)',
    'terms.s4.h': 'Article 4 (Purchase and Refunds for Paid Games)',
    'terms.s5.h': 'Article 5 (In\u2011app Purchases and Ads in Free Games)',
    'terms.s6.h': 'Article 6 (User Obligations)',
    'terms.s7.h': 'Article 7 (Intellectual Property)',
    'terms.s8.h': 'Article 8 (Changes to and Suspension of the Service)',
    'terms.s9.h': 'Article 9 (Limitation of Liability)',
    'terms.s10.h': 'Article 10 (Governing Law and Dispute Resolution)',
    'terms.s11.h': 'Article 11 (Contact)',
    'terms.s12.h': 'Supplementary Provisions'
  };

  var JA = {
    'meta.title': '\u30b8\u30f3\u30b0\u30cb\u30b9\u30bf\u30b8\u30aa \u00b7 Jinguni Studio',
    'meta.desc': '指先にいつまでも残る物語を。Jinguni Studioは、Android向けにターン制SRPG『ヴェラノア年代記』『風の騎士団』、横スクロールアクションRPG『ダンジョンブレイズ』、カード野球『スタジアムナイト・カードベースボール』を作るインディーゲームスタジオです。',
    'meta.ogDesc': '\u6307\u5148\u306b\u3044\u3064\u307e\u3067\u3082\u6b8b\u308b\u7269\u8a9e\u3092\u3002Android\u5411\u3051\u306e\u30bf\u30fc\u30f3\u5236SRPG\u30fb\u30a2\u30af\u30b7\u30e7\u30f3RPG\u30fb\u30ab\u30fc\u30c9\u91ce\u7403\u30b2\u30fc\u30e0\u3092\u4f5c\u308b\u30a4\u30f3\u30c7\u30a3\u30fc\u30b2\u30fc\u30e0\u30b9\u30bf\u30b8\u30aa\u3002',
    'meta.twDesc': '\u6307\u5148\u306b\u3001\u3044\u3064\u307e\u3067\u3082\u6b8b\u308b\u7269\u8a9e\u3092\u3002',
    'skip': '\u672c\u6587\u3078\u30b9\u30ad\u30c3\u30d7',
    'nav.games': '\u30b2\u30fc\u30e0',
    'nav.about': '\u30b9\u30bf\u30b8\u30aa',
    'nav.support': '\u30b5\u30dd\u30fc\u30c8',
    'nav.menu': '\u30e1\u30cb\u30e5\u30fc',
    'nav.mainLabel': '\u30e1\u30a4\u30f3\u30e1\u30cb\u30e5\u30fc',
    'brand.home': '\u30b8\u30f3\u30b0\u30cb\u30b9\u30bf\u30b8\u30aa \u30db\u30fc\u30e0',
    'lang.group': '\u8a00\u8a9e',
    'hero.eyebrow': '\u30a4\u30f3\u30c7\u30a3\u30fc\u30b2\u30fc\u30e0\u30b9\u30bf\u30b8\u30aa',
    'hero.title': '\u30b8\u30f3\u30b0\u30cb\u30b9\u30bf\u30b8\u30aa',
    'hero.tagline': '\u6307\u5148\u306b\u3001\u3044\u3064\u307e\u3067\u3082\u6b8b\u308b\u7269\u8a9e\u3092\u3002',
    'hero.lead': '\u624b\u89e6\u308a\u306e\u3044\u3044\u6226\u95d8\u3068\u3001\u9577\u304f\u8a18\u61b6\u306b\u6b8b\u308b\u4e16\u754c\u3092\u63cf\u3044\u305f\u30e2\u30d0\u30a4\u30eb\u30b2\u30fc\u30e0\u3092\u4f5c\u3063\u3066\u3044\u307e\u3059\u3002\u73fe\u5728\u30014\u30bf\u30a4\u30c8\u30eb\u304cAndroid\u3067\u306e\u30ea\u30ea\u30fc\u30b9\u306b\u5411\u3051\u3066\u6e96\u5099\u4e2d\u3067\u3059\u3002',
    'hero.cta1': '\u30ea\u30ea\u30fc\u30b9\u4e88\u5b9a\u4f5c\u3092\u898b\u308b',
    'hero.cta2': '\u30b9\u30bf\u30b8\u30aa\u306b\u3064\u3044\u3066',
    'hero.stat1': '\u30ea\u30ea\u30fc\u30b9\u6e96\u5099\u4e2d\u306e\u30b2\u30fc\u30e0',
    'hero.stat2': 'Google Play\u3067\u914d\u4fe1\u4e88\u5b9a',
    'hero.stat3': '\u521d\u30ea\u30ea\u30fc\u30b9\u306b\u5411\u3051\u3066',
    'hero.chipSmall': '\u30ea\u30ea\u30fc\u30b9\u6e96\u5099\u4e2d',
    'hero.chipText': '\u300e\u30f4\u30a7\u30e9\u30ce\u30a2\u5e74\u4ee3\u8a18\u300f \u2014 \u30af\u30a9\u30fc\u30bf\u30fc\u30d3\u30e5\u30fcHD\u20112D\u30bf\u30fc\u30f3\u5236SRPG',
    'hero.imgAlt': '\u300e\u30f4\u30a7\u30e9\u30ce\u30a2\u5e74\u4ee3\u8a18\u300f\u30bf\u30a4\u30c8\u30eb\u753b\u9762 \u2014 4\u4eba\u306e\u4e3b\u4eba\u516c\u304c\u4e26\u3073\u7acb\u3064\u30d5\u30a1\u30f3\u30bf\u30b8\u30fc\u306e\u4e16\u754c',
    'games.eyebrow': '\u30b7\u30e7\u30fc\u30b1\u30fc\u30b9',
    'games.h2': '4\u3064\u306e\u4e16\u754c\u3092\u6e96\u5099\u4e2d',
    'games.lead': '\u30bf\u30fc\u30f3\u5236SRPG2\u672c\u3001\u6a2a\u30b9\u30af\u30ed\u30fc\u30eb\u30a2\u30af\u30b7\u30e7\u30f3\u3001\u30ab\u30fc\u30c9\u91ce\u7403\u307e\u3067\u2014\u2014\u30b8\u30e3\u30f3\u30eb\u3082\u624b\u89e6\u308a\u3082\u7570\u306a\u308b4\u672c\u306eAndroid\u30b2\u30fc\u30e0\u3092\u958b\u767a\u3057\u3066\u3044\u307e\u3059\u3002',
    'g1.chip1': '\u30af\u30a9\u30fc\u30bf\u30fc\u30d3\u30e5\u30fcHD\u20112D\u30bf\u30fc\u30f3\u5236SRPG',
    'g1.model': '\u8cb7\u3044\u5207\u308a\u6709\u6599',
    'g1.title': '\u30f4\u30a7\u30e9\u30ce\u30a2\u5e74\u4ee3\u8a18',
    'g1.sub': 'VELLANOR',
    'g1.desc': '\u9b54\u6cd5\u304c\u606f\u3065\u304f\u5927\u9678\u30f4\u30a7\u30e9\u30ce\u30a2\u3002\u9ec4\u91d1\u306e\u539f\u91ce\u3068\u5ec3\u589f\u3068\u306a\u3063\u305f\u57ce\u3092\u821e\u53f0\u306b\u3001\u9a0e\u58eb\u30fb\u9b54\u5c0e\u58eb\u30fb\u5f13\u4f7f\u3044\u304c\u3072\u3068\u3064\u306e\u30d1\u30fc\u30c6\u30a3\u3068\u306a\u3063\u3066\u6226\u3044\u307e\u3059\u3002\u5730\u5f62\u3068\u5411\u304d\u3001\u30b9\u30ad\u30eb\u306e\u7d44\u307f\u5408\u308f\u305b\u3092\u8aad\u3080\u4e00\u624b\u304c\u6226\u5c40\u3092\u5909\u3048\u308b\u3001\u30af\u30a9\u30fc\u30bf\u30fc\u30d3\u30e5\u30fcHD\u20112D\u30bf\u30fc\u30f3\u5236SRPG\u3067\u3059\u3002',
    'g1.p1': '\u30c9\u30c3\u30c8\u7d75\u30683D\u30e9\u30a4\u30c6\u30a3\u30f3\u30b0\u304c\u878d\u5408\u3057\u305fHD\u20112D\u306e\u6226\u5834',
    'g1.p2': '\u79fb\u52d5\u30fb\u653b\u6483\u30fb\u30b9\u30ad\u30eb\u30fb\u9053\u5177\u3092\u3064\u306a\u30501\u30bf\u30fc\u30f3\u306e\u6226\u8853',
    'g1.p3': '\u7269\u8a9e\u3092\u305f\u3069\u3063\u3066\u6b69\u304f\u30ef\u30fc\u30eb\u30c9\u30de\u30c3\u30d7\u3068\u4f1a\u8a71\u30a4\u30d9\u30f3\u30c8',
    'g1.ver': 'v0.3.0 \u00b7 \u958b\u767a\u4e2d',
    'g1.status': '\u30ea\u30ea\u30fc\u30b9\u6e96\u5099\u4e2d',
    'g1.c1': '\u30bf\u30a4\u30c8\u30eb\u753b\u9762',
    'g1.c2': '\u6226\u95d8 \u2014 HD\u20112D\u30b0\u30ea\u30c3\u30c9',
    'g1.c3': '\u30a4\u30d9\u30f3\u30c8\u4f1a\u8a71',
    'g1.c4': '\u30ef\u30fc\u30eb\u30c9\u30de\u30c3\u30d7 \u2014 \u30b9\u30c6\u30fc\u30b8\u9078\u629e',
    'g1.zoomAria': '\u300e\u30f4\u30a7\u30e9\u30ce\u30a2\u5e74\u4ee3\u8a18\u300f\u306e\u30b9\u30af\u30ea\u30fc\u30f3\u30b7\u30e7\u30c3\u30c8\u3092\u62e1\u5927\u8868\u793a',
    'g1.thumbsAria': '\u300e\u30f4\u30a7\u30e9\u30ce\u30a2\u5e74\u4ee3\u8a18\u300f\u306e\u30b9\u30af\u30ea\u30fc\u30f3\u30b7\u30e7\u30c3\u30c8\u9078\u629e',
    'g2.chip1': '\u30ab\u30fc\u30c8\u30a5\u30fc\u30f3\u30fb\u30bb\u30eb\u30eb\u30c3\u30af\u306e\u30bf\u30fc\u30f3\u5236SRPG',
    'g2.model': '\u8cb7\u3044\u5207\u308a\u6709\u6599',
    'g2.title': '\u98a8\u306e\u9a0e\u58eb\u56e3',
    'g2.sub': 'KNIGHTS OF THE WIND',
    'g2.desc': '\u98a8\u306e\u5439\u304f\u8349\u539f\u306e\u6751\u3092\u5b88\u308b\u3001\u5c11\u5e74\u5c11\u5973\u306e\u9a0e\u58eb\u56e3\u306e\u7269\u8a9e\u3002\u624b\u63cf\u304d\u306e\u3088\u3046\u306a\u30ab\u30fc\u30c8\u30a5\u30fc\u30f3\u306e\u30bb\u30eb\u30eb\u30c3\u30af\u8868\u73fe\u3068\u3001\u8ab0\u3067\u3082\u3059\u3050\u306b\u899a\u3048\u3089\u308c\u308b\u30bf\u30fc\u30f3\u5236\u30d0\u30c8\u30eb\u3067\u3001\u6700\u521d\u306e\u6226\u5834\u304b\u3089\u6c17\u8efd\u306b\u697d\u3057\u304f\u904a\u3079\u307e\u3059\u3002',
    'g2.p1': '\u30ab\u30fc\u30c8\u30a5\u30fc\u30f3\u8abf\u306e\u30bb\u30eb\u30eb\u30c3\u30af\u3067\u63cf\u304f\u3001\u660e\u308b\u304f\u6e29\u304b\u306a\u6226\u5834',
    'g2.p2': '\u30b9\u30c6\u30fc\u30b8\u3054\u3068\u306b\u76ee\u6a19\u304c\u306f\u3063\u304d\u308a\u3057\u305f\u30bf\u30fc\u30f3\u5236\u30d0\u30c8\u30eb',
    'g2.p3': '\u79fb\u52d5\u30fb\u653b\u6483\u30fb\u5f85\u6a5f\u3092\u76f4\u611f\u7684\u306b\u64cd\u4f5c\u3067\u304d\u308bUI',
    'g2.ver': 'v0.2.2 \u00b7 \u958b\u767a\u4e2d',
    'g2.status': '\u30ea\u30ea\u30fc\u30b9\u6e96\u5099\u4e2d',
    'g2.c1': '\u30bf\u30a4\u30c8\u30eb\u753b\u9762',
    'g2.c2': '\u6226\u95d8\u30b0\u30ea\u30c3\u30c9',
    'g2.c3': '\u30b9\u30c6\u30fc\u30b8\u30ef\u30fc\u30eb\u30c9\u30de\u30c3\u30d7',
    'g2.c4': '\u4f1a\u8a71\u30a4\u30d9\u30f3\u30c8',
    'g2.zoomAria': '\u300e\u98a8\u306e\u9a0e\u58eb\u56e3\u300f\u306e\u30b9\u30af\u30ea\u30fc\u30f3\u30b7\u30e7\u30c3\u30c8\u3092\u62e1\u5927\u8868\u793a',
    'g2.thumbsAria': '\u300e\u98a8\u306e\u9a0e\u58eb\u56e3\u300f\u306e\u30b9\u30af\u30ea\u30fc\u30f3\u30b7\u30e7\u30c3\u30c8\u9078\u629e',
    'g3.chip1': '\u6a2a\u30b9\u30af\u30ed\u30fc\u30eb\u30a2\u30af\u30b7\u30e7\u30f3RPG\u30fb6\u30af\u30e9\u30b9',
    'g3.model': '\u7121\u6599\u30fb\u30a2\u30d7\u30ea\u5185\u8ab2\u91d1\uff0b\u5e83\u544a',
    'g3.title': '\u30c0\u30f3\u30b8\u30e7\u30f3\u30d6\u30ec\u30a4\u30ba',
    'g3.sub': 'DUNGEON BLAZE',
    'g3.desc': '\u5263\u58eb\u304b\u3089\u683c\u95d8\u5bb6\u307e\u3067\u500b\u6027\u8c4a\u304b\u306a6\u30af\u30e9\u30b9\u3067\u30c0\u30f3\u30b8\u30e7\u30f3\u306e\u5965\u6df1\u304f\u3078\u6f5c\u308a\u629c\u3051\u308b\u3001\u6a2a\u30b9\u30af\u30ed\u30fc\u30eb\u30a2\u30af\u30b7\u30e7\u30f3RPG\u3002\u624b\u5fdc\u3048\u306e\u3042\u308b\u30b3\u30f3\u30dc\u3068\u83ef\u3084\u304b\u306a\u30b9\u30ad\u30eb\u6f14\u51fa\u300115\u7a2e\u306e\u30e2\u30f3\u30b9\u30bf\u30fc\u304c\u5f85\u3061\u53d7\u3051\u308b\u68ee\u30fb\u6d1e\u7a9f\u30fb\u96ea\u539f\u30fb\u706b\u5c71\u3092\u8d8a\u3048\u3066\u3001\u3055\u3089\u306b\u6df1\u3044\u968e\u5c64\u3078\u3068\u9032\u307f\u307e\u3059\u3002',
    'g3.p1': '6\u30af\u30e9\u30b9 \u2014 \u305d\u308c\u305e\u308c\u7570\u306a\u308b\u6226\u95d8\u30b9\u30bf\u30a4\u30eb',
    'g3.p2': '\u30b3\u30f3\u30dc\u3068\u30b9\u30ad\u30eb\u304c\u5f3e\u3051\u308b\u723d\u5feb\u306a\u624b\u5fdc\u3048',
    'g3.p3': '\u68ee\u30fb\u6d1e\u7a9f\u30fb\u96ea\u539f\u30fb\u706b\u5c71\u3092\u5de1\u308b\u30c0\u30f3\u30b8\u30e7\u30f3\u306815\u7a2e\u306e\u30e2\u30f3\u30b9\u30bf\u30fc',
    'g3.ver': 'v3.0.4',
    'g3.status': '\u30ea\u30ea\u30fc\u30b9\u6e96\u5099\u4e2d',
    'g3.c1': '\u30bf\u30a4\u30c8\u30eb\u753b\u9762',
    'g3.c2': '\u6226\u95d8 \u2014 \u68ee\u306e\u30c0\u30f3\u30b8\u30e7\u30f3',
    'g3.c3': '\u30ef\u30fc\u30eb\u30c9 \u2014 \u30c0\u30f3\u30b8\u30e7\u30f3\u9078\u629e',
    'g3.c4': '\u30d1\u30fc\u30c6\u30a3 \u2014 \u51fa\u6483\u6e96\u5099',
    'g3.zoomAria': '\u300e\u30c0\u30f3\u30b8\u30e7\u30f3\u30d6\u30ec\u30a4\u30ba\u300f\u306e\u30b9\u30af\u30ea\u30fc\u30f3\u30b7\u30e7\u30c3\u30c8\u3092\u62e1\u5927\u8868\u793a',
    'g3.thumbsAria': '\u300e\u30c0\u30f3\u30b8\u30e7\u30f3\u30d6\u30ec\u30a4\u30ba\u300f\u306e\u30b9\u30af\u30ea\u30fc\u30f3\u30b7\u30e7\u30c3\u30c8\u9078\u629e',
    'g4.chip1': '\u4eee\u60f3\u91ce\u7403\u30ab\u30fc\u30c9\u30b7\u30df\u30e5\u30ec\u30fc\u30b7\u30e7\u30f3',
    'g4.model': '\u7121\u6599\u30fb\u30a2\u30d7\u30ea\u5185\u8ab2\u91d1\uff0b\u5e83\u544a',
    'g4.title': '\u30b9\u30bf\u30b8\u30a2\u30e0\u30ca\u30a4\u30c8\u30fb\u30ab\u30fc\u30c9\u30d9\u30fc\u30b9\u30dc\u30fc\u30eb',
    'g4.sub': 'STADIUM NIGHT CARD BASEBALL',
    'g4.desc': '\u30ca\u30a4\u30bf\u30fc\u7167\u660e\u306e\u706f\u308b\u30b9\u30bf\u30b8\u30a2\u30e0\u3067\u3001\u500b\u6027\u3042\u3075\u308c\u308b144\u540d\u306e\u4eee\u60f3\u9078\u624b\u30ab\u30fc\u30c9\u3092\u96c6\u3081\u3066\u81ea\u5206\u3060\u3051\u306e\u30c1\u30fc\u30e0\u3092\u4f5c\u308b\u30ab\u30fc\u30c9\u91ce\u7403\u3002\u9078\u624b\u30ac\u30c1\u30e3\u3068\u30e9\u30a4\u30f3\u30ca\u30c3\u30d7\u7de8\u6210\u3001\u30b7\u30fc\u30ba\u30f3\u30ea\u30fc\u30b0\u3001PvP\u3001\u30e9\u30f3\u30ad\u30f3\u30b0\u4e89\u3044\u307e\u3067\u3001\u7247\u624b\u3067\u30b7\u30fc\u30ba\u30f3\u3092\u6700\u5f8c\u307e\u3067\u697d\u3057\u3081\u307e\u3059\u3002',
    'g4.p1': '144\u540d\u306e\u500b\u6027\u8c4a\u304b\u306a\u9078\u624b\u30ab\u30fc\u30c9\u306810\u9023\u30ac\u30c1\u30e3',
    'g4.p2': '\u6253\u9806\u3068\u5b88\u5099\u4f4d\u7f6e\u3092\u6c7a\u3081\u308b\u30e9\u30a4\u30f3\u30ca\u30c3\u30d7\u30dc\u30fc\u30c9',
    'g4.p3': '\u30b7\u30fc\u30ba\u30f3\u30ea\u30fc\u30b0\u30fbPvP\u30fb\u30e9\u30f3\u30ad\u30f3\u30b0\u7af6\u4e89',
    'g4.ver': 'v1.1.1',
    'g4.status': '\u30ea\u30ea\u30fc\u30b9\u6e96\u5099\u4e2d',
    'g4.c1': '\u30db\u30fc\u30e0\u753b\u9762',
    'g4.c2': '\u8a66\u5408\u753b\u9762',
    'g4.c3': '\u30e9\u30a4\u30f3\u30ca\u30c3\u30d7\u30dc\u30fc\u30c9',
    'g4.c4': '10\u9023\u30ac\u30c1\u30e3\u7d50\u679c',
    'g4.zoomAria': '\u300e\u30b9\u30bf\u30b8\u30a2\u30e0\u30ca\u30a4\u30c8\u30fb\u30ab\u30fc\u30c9\u30d9\u30fc\u30b9\u30dc\u30fc\u30eb\u300f\u306e\u30b9\u30af\u30ea\u30fc\u30f3\u30b7\u30e7\u30c3\u30c8\u3092\u62e1\u5927\u8868\u793a',
    'g4.thumbsAria': '\u300e\u30b9\u30bf\u30b8\u30a2\u30e0\u30ca\u30a4\u30c8\u30fb\u30ab\u30fc\u30c9\u30d9\u30fc\u30b9\u30dc\u30fc\u30eb\u300f\u306e\u30b9\u30af\u30ea\u30fc\u30f3\u30b7\u30e7\u30c3\u30c8\u9078\u629e',
    'about.eyebrow': '\u30b9\u30bf\u30b8\u30aa',
    'about.h2': '\u7269\u8a9e\u304c\u6b8b\u308b\u30b2\u30fc\u30e0\u3092\u4f5c\u308b',
    'about.lead': '\u30b8\u30f3\u30b0\u30cb\u30b9\u30bf\u30b8\u30aa\u306f\u5c0f\u3055\u306a\u30a4\u30f3\u30c7\u30a3\u30fc\u30b2\u30fc\u30e0\u30b9\u30bf\u30b8\u30aa\u3067\u3059\u3002\u83ef\u3084\u304b\u306a\u30de\u30fc\u30b1\u30c6\u30a3\u30f3\u30b0\u3088\u308a\u3082\u3001\u5b9f\u969b\u306b\u904a\u3093\u3067\u6e80\u8db3\u3067\u304d\u308b\u4e00\u6226\u3092\u4f55\u3088\u308a\u5927\u5207\u306b\u3057\u3066\u3044\u307e\u3059\u3002',
    'about.p1t': '\u7269\u8a9e',
    'about.p1d': '\u4e00\u6226\u306e\u6226\u95d8\u3088\u308a\u3082\u3001\u305d\u306e\u5148\u306b\u9577\u304f\u6b8b\u308b\u4e16\u754c\u3068\u4eba\u7269\u3092\u307e\u305a\u63cf\u304d\u307e\u3059\u3002',
    'about.p2t': '\u624b\u89e6\u308a',
    'about.p2d': '\u3072\u3068\u3064\u306e\u30bf\u30c3\u30d7\u306b\u3082\u5373\u5ea7\u306b\u5fdc\u3048\u308b\u6226\u95d8\u3001\u8aad\u307f\u3084\u3059\u3044\u753b\u9762\u3001\u90aa\u9b54\u3092\u3057\u306a\u3044\u6d41\u308c\u3092\u3068\u3053\u3068\u3093\u78e8\u304d\u4e0a\u3052\u307e\u3059\u3002',
    'about.p3t': '\u8aa0\u5b9f\u306a\u904b\u55b6',
    'about.p3d': '\u8cb7\u3044\u5207\u308a\u306e\u6709\u6599\u30b2\u30fc\u30e0\u306b\u306f\u5e83\u544a\u3092\u5165\u308c\u307e\u305b\u3093\u3002\u7121\u6599\u30b2\u30fc\u30e0\u306f\u30a2\u30d7\u30ea\u5185\u8ab2\u91d1\u3068\u5e83\u544a\u3067\u904b\u55b6\u3057\u3066\u3044\u307e\u3059\u3002',
    'support.eyebrow': '\u30b5\u30dd\u30fc\u30c8',
    'support.h2': '\u304a\u56f0\u308a\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u304b\uff1f',
    'support.desc': '\u30b2\u30fc\u30e0\u306e\u3054\u5229\u7528\u4e2d\u306b\u6c17\u306b\u306a\u308b\u70b9\u3084\u3054\u4e0d\u660e\u306a\u70b9\u304c\u3042\u308a\u307e\u3057\u305f\u3089\u3001\u4e0b\u8a18\u306e\u30e1\u30fc\u30eb\u30a2\u30c9\u30ec\u30b9\u307e\u3067\u304a\u554f\u3044\u5408\u308f\u305b\u304f\u3060\u3055\u3044\u3002\u78ba\u8a8d\u306e\u3046\u3048\u3001\u9806\u756a\u306b\u8fd4\u4fe1\u3044\u305f\u3057\u307e\u3059\u3002',
    'support.copy': '\u30e1\u30fc\u30eb\u30a2\u30c9\u30ec\u30b9\u3092\u30b3\u30d4\u30fc',
    'support.copied': '\u30b3\u30d4\u30fc\u3057\u307e\u3057\u305f\uff01',
    'support.note': '\u6c7a\u6e08\u3068\u8fd4\u91d1\u306fGoogle Play\u306e\u30dd\u30ea\u30b7\u30fc\u306b\u5f93\u3063\u3066\u51e6\u7406\u3055\u308c\u307e\u3059\u3002',
    'footer.tag': '\u6307\u5148\u306b\u3001\u3044\u3064\u307e\u3067\u3082\u6b8b\u308b\u7269\u8a9e\u3092\u3002',
    'footer.home': '\u30db\u30fc\u30e0',
    'footer.privacy': '\u30d7\u30e9\u30a4\u30d0\u30b7\u30fc\u30dd\u30ea\u30b7\u30fc',
    'g3.rates': '\u63d0\u4f9b\u5272\u5408 \u2014 \u30ce\u30fc\u30de\u30eb 20.0000% \u00b7 \u30a2\u30f3\u30b3\u30e2\u30f3 35.0000% \u00b7 \u30ec\u30a2 28.0000% \u00b7 \u30d2\u30fc\u30ed\u30fc 13.0000% \u00b7 \u30ec\u30b8\u30a7\u30f3\u30c9 4.0000%',
    'g4.rates': '\u63d0\u4f9b\u5272\u5408 \u2014 SSR 3.0000% \u00b7 SR 12.0000% \u00b7 R 35.0000% \u00b7 N 50.0000% \u00b7 50\u56de\u5929\u4e95',
    'footer.rates': '\u63d0\u4f9b\u5272\u5408',
    'footer.terms': '\u5229\u7528\u898f\u7d04',
    'footer.jplegal': '\u7279\u5b9a\u5546\u53d6\u5f15\u6cd5\u30fb\u8cc7\u91d1\u6c7a\u6e08\u6cd5',
    'footer.support': '\u30b5\u30dd\u30fc\u30c8',
    'lb.zoom': '\u62e1\u5927\u8868\u793a',
    'lb.dialog': '\u30b9\u30af\u30ea\u30fc\u30f3\u30b7\u30e7\u30c3\u30c8\u62e1\u5927\u8868\u793a',
    'lb.close': '\u9589\u3058\u308b (Esc)',
    'lb.prev': '\u524d\u306e\u30b9\u30af\u30ea\u30fc\u30f3\u30b7\u30e7\u30c3\u30c8',
    'lb.next': '\u6b21\u306e\u30b9\u30af\u30ea\u30fc\u30f3\u30b7\u30e7\u30c3\u30c8',
    /* 법률 문서 공용 */
    'doc.skip': '\u672c\u6587\u3078\u30b9\u30ad\u30c3\u30d7',
    'doc.nav.label': '\u30c9\u30ad\u30e5\u30e1\u30f3\u30c8\u30e1\u30cb\u30e5\u30fc',
    'doc.nav.home': '\u30db\u30fc\u30e0',
    'doc.nav.privacy': '\u30d7\u30e9\u30a4\u30d0\u30b7\u30fc\u30dd\u30ea\u30b7\u30fc',
    'doc.nav.terms': '\u5229\u7528\u898f\u7d04',
    'doc.back': '\u2190 \u30b8\u30f3\u30b0\u30cb\u30b9\u30bf\u30b8\u30aa \u30db\u30fc\u30e0\u3078',
    'doc.toc.label': '\u76ee\u6b21',
    'doc.toc.title': '\u76ee\u6b21',
    'doc.meta.studio': '\u30b8\u30f3\u30b0\u30cb\u30b9\u30bf\u30b8\u30aa \u00b7 Jinguni Studio',
    'doc.meta.applies': 'Android\u30b2\u30fc\u30e04\u30bf\u30a4\u30c8\u30eb\u304a\u3088\u3073\u95a2\u9023\u30b5\u30fc\u30d3\u30b9',
    /* privacy.html */
    'privacy.metaTitle': '\u30d7\u30e9\u30a4\u30d0\u30b7\u30fc\u30dd\u30ea\u30b7\u30fc \u2014 \u30b8\u30f3\u30b0\u30cb\u30b9\u30bf\u30b8\u30aa',
    'privacy.metaDesc': 'Jinguni Studio\u306eAndroid\u30b2\u30fc\u30e0\u306e\u30d7\u30e9\u30a4\u30d0\u30b7\u30fc\u30dd\u30ea\u30b7\u30fc\uff08\u97d3\u56fd\u8a9e\u30fb\u82f1\u8a9e\u30fb\u65e5\u672c\u8a9e\u30fb\u4e2d\u56fd\u8a9e\u3008\u7c21\u4f53\u5b57\u3009\uff09\u3002',
    'privacy.title': '\u30d7\u30e9\u30a4\u30d0\u30b7\u30fc\u30dd\u30ea\u30b7\u30fc',
    'privacy.sub': 'Privacy Policy',
    'privacy.meta.effective': '\u65bd\u884c\u65e5 2026-12-30',
    'privacy.toc1': '\u53ce\u96c6\u3059\u308b\u60c5\u5831',
    'privacy.toc2': '\u8cb7\u3044\u5207\u308a\u6709\u6599\u30b2\u30fc\u30e0',
    'privacy.toc3': '\u7121\u6599\u30b2\u30fc\u30e0 \u2014 \u5e83\u544a\u30fb\u6c7a\u6e08',
    'privacy.toc4': '\u5150\u7ae5\u306e\u30d7\u30e9\u30a4\u30d0\u30b7\u30fc',
    'privacy.toc5': '\u4fdd\u7ba1\u304a\u3088\u3073\u524a\u9664',
    'privacy.toc6': '\u7b2c\u4e09\u8005\u63d0\u4f9b',
    'privacy.toc7': '\u30dd\u30ea\u30b7\u30fc\u306e\u5909\u66f4',
    'privacy.toc8': '\u304a\u554f\u3044\u5408\u308f\u305b',
    'privacy.s1.h': '1. \u53ce\u96c6\u3059\u308b\u60c5\u5831',
    'privacy.s2.h': '2. \u8cb7\u3044\u5207\u308a\u6709\u6599\u30b2\u30fc\u30e0 \u2014 \u5e83\u544a\u306a\u3057\u30fb\u30ed\u30fc\u30ab\u30eb\u4fdd\u5b58',
    'privacy.s3.h': '3. \u7121\u6599\u30b2\u30fc\u30e0 \u2014 \u5e83\u544a\uff08Google AdMob\uff09\u30fb\u30a2\u30d7\u30ea\u5185\u8ab2\u91d1',
    'privacy.s4.h': '4. \u5150\u7ae5\u306e\u30d7\u30e9\u30a4\u30d0\u30b7\u30fc',
    'privacy.s5.h': '5. \u60c5\u5831\u306e\u4fdd\u7ba1\u304a\u3088\u3073\u524a\u9664',
    'privacy.s6.h': '6. \u7b2c\u4e09\u8005\u63d0\u4f9b\u304a\u3088\u3073\u696d\u52d9\u59d4\u8a17',
    'privacy.s7.h': '7. \u30dd\u30ea\u30b7\u30fc\u306e\u5909\u66f4',
    'privacy.s8.h': '8. \u304a\u554f\u3044\u5408\u308f\u305b',
    /* terms.html */
    'terms.metaTitle': '\u5229\u7528\u898f\u7d04 \u2014 \u30b8\u30f3\u30b0\u30cb\u30b9\u30bf\u30b8\u30aa',
    'terms.metaDesc': 'Jinguni Studio\u306eAndroid\u30b2\u30fc\u30e0\u306e\u5229\u7528\u898f\u7d04\uff08\u97d3\u56fd\u8a9e\u30fb\u82f1\u8a9e\u30fb\u65e5\u672c\u8a9e\u30fb\u4e2d\u56fd\u8a9e\u3008\u7c21\u4f53\u5b57\u3009\uff09\u3002',
    'terms.title': '\u5229\u7528\u898f\u7d04',
    'terms.sub': 'Terms of Service',
    'terms.meta.effective': '\u65bd\u884c\u65e5 2026-12-30',
    'terms.toc1': '\u76ee\u7684',
    'terms.toc2': '\u5b9a\u7fa9',
    'terms.toc3': '\u5229\u7528\u8a31\u8afe',
    'terms.toc4': '\u6709\u6599\u30b2\u30fc\u30e0\u30fb\u8fd4\u91d1',
    'terms.toc5': '\u30a2\u30d7\u30ea\u5185\u8ab2\u91d1\u30fb\u5e83\u544a',
    'terms.toc6': '\u5229\u7528\u8005\u306e\u7fa9\u52d9',
    'terms.toc7': '\u77e5\u7684\u8ca1\u7523\u6a29',
    'terms.toc8': '\u30b5\u30fc\u30d3\u30b9\u306e\u5909\u66f4\u30fb\u505c\u6b62',
    'terms.toc9': '\u8cac\u4efb\u306e\u5236\u9650',
    'terms.toc10': '\u6e96\u62e0\u6cd5\u30fb\u7d1b\u4e89',
    'terms.toc11': '\u304a\u554f\u3044\u5408\u308f\u305b',
    'terms.toc12': '\u9644\u5247',
    'terms.s1.h': '\u7b2c1\u6761\uff08\u76ee\u7684\uff09',
    'terms.s2.h': '\u7b2c2\u6761\uff08\u5b9a\u7fa9\uff09',
    'terms.s3.h': '\u7b2c3\u6761\uff08\u5229\u7528\u8a31\u8afe\uff09',
    'terms.s4.h': '\u7b2c4\u6761\uff08\u6709\u6599\u30b2\u30fc\u30e0\u306e\u8cfc\u5165\u304a\u3088\u3073\u8fd4\u91d1\uff09',
    'terms.s5.h': '\u7b2c5\u6761\uff08\u7121\u6599\u30b2\u30fc\u30e0\u306e\u30a2\u30d7\u30ea\u5185\u8ab2\u91d1\u3068\u5e83\u544a\uff09',
    'terms.s6.h': '\u7b2c6\u6761\uff08\u5229\u7528\u8005\u306e\u7fa9\u52d9\uff09',
    'terms.s7.h': '\u7b2c7\u6761\uff08\u77e5\u7684\u8ca1\u7523\u6a29\uff09',
    'terms.s8.h': '\u7b2c8\u6761\uff08\u30b5\u30fc\u30d3\u30b9\u306e\u5909\u66f4\u30fb\u505c\u6b62\uff09',
    'terms.s9.h': '\u7b2c9\u6761\uff08\u8cac\u4efb\u306e\u5236\u9650\uff09',
    'terms.s10.h': '\u7b2c10\u6761\uff08\u6e96\u62e0\u6cd5\u304a\u3088\u3073\u7d1b\u4e89\u89e3\u6c7a\uff09',
    'terms.s11.h': '\u7b2c11\u6761\uff08\u304a\u554f\u3044\u5408\u308f\u305b\uff09',
    'terms.s12.h': '\u9644\u5247'
  };

  var ZH = {
    'meta.title': 'Jinguni Studio \u00b7 \u72ec\u7acb\u6e38\u620f\u5de5\u4f5c\u5ba4',
    'meta.desc': '让故事在指尖久久留存。Jinguni Studio 是一家独立游戏工作室，为 Android 制作回合制 SRPG《维拉诺尔编年史》《风之骑士团》、横版动作 RPG《地下城烈焰》与卡牌棒球游戏《球场之夜卡牌棒球》。',
    'meta.ogDesc': '\u8ba9\u6545\u4e8b\u5728\u6307\u5c16\u4e45\u4e45\u7559\u5b58\u3002\u5236\u4f5c Android \u56de\u5408\u5236 SRPG\u3001\u52a8\u4f5c RPG \u4e0e\u5361\u724c\u68d2\u7403\u6e38\u620f\u7684\u72ec\u7acb\u6e38\u620f\u5de5\u4f5c\u5ba4\u3002',
    'meta.twDesc': '\u8ba9\u6545\u4e8b\u5728\u6307\u5c16\u4e45\u4e45\u7559\u5b58\u3002',
    'skip': '\u8df3\u5230\u6b63\u6587',
    'nav.games': '\u6e38\u620f',
    'nav.about': '\u5de5\u4f5c\u5ba4',
    'nav.support': '\u652f\u6301',
    'nav.menu': '\u83dc\u5355',
    'nav.mainLabel': '\u4e3b\u5bfc\u822a',
    'brand.home': 'Jinguni Studio \u9996\u9875',
    'lang.group': '\u8bed\u8a00',
    'hero.eyebrow': '\u72ec\u7acb\u6e38\u620f\u5de5\u4f5c\u5ba4',
    'hero.title': 'Jinguni Studio',
    'hero.tagline': '\u8ba9\u6545\u4e8b\u5728\u6307\u5c16\u4e45\u4e45\u7559\u5b58\u3002',
    'hero.lead': '\u6211\u4eec\u6253\u9020\u517c\u5177\u723d\u5feb\u6218\u6597\u624b\u611f\u4e0e\u96be\u5fd8\u4e16\u754c\u7684\u79fb\u52a8\u6e38\u620f\u3002\u76ee\u524d\u6709\u56db\u6b3e\u4f5c\u54c1\u6b63\u5728\u7b79\u5907\u767b\u9646 Android\u3002',
    'hero.cta1': '\u67e5\u770b\u5373\u5c06\u63a8\u51fa\u7684\u4f5c\u54c1',
    'hero.cta2': '\u5173\u4e8e\u5de5\u4f5c\u5ba4',
    'hero.stat1': '\u6b63\u5728\u7b79\u5907\u7684\u6e38\u620f',
    'hero.stat2': '\u5373\u5c06\u767b\u9646 Google Play',
    'hero.stat3': '\u8fc8\u5411\u9996\u6b21\u53d1\u884c',
    'hero.chipSmall': '\u5373\u5c06\u63a8\u51fa',
    'hero.chipText': '\u300a\u7ef4\u62c9\u8bfa\u5c14\u7f16\u5e74\u53f2\u300b\u2014 45 \u5ea6\u4fef\u89c6\u89d2 HD\u20112D \u56de\u5408\u5236\u00a0SRPG',
    'hero.imgAlt': '\u300a\u7ef4\u62c9\u8bfa\u5c14\u7f16\u5e74\u53f2\u300b\u6807\u9898\u753b\u9762 \u2014\u2014 \u56db\u4f4d\u4e3b\u89d2\u4f2b\u7acb\u7684\u5947\u5e7b\u4e16\u754c',
    'games.eyebrow': '\u4f5c\u54c1\u5c55\u793a',
    'games.h2': '\u56db\u6b3e\u5373\u5c06\u95ee\u4e16\u7684\u6e38\u620f\u4e16\u754c',
    'games.lead': '\u4e24\u6b3e\u56de\u5408\u5236 SRPG\u3001\u4e00\u6b3e\u6a2a\u7248\u52a8\u4f5c\u6e38\u620f\uff0c\u518d\u52a0\u4e0a\u5361\u724c\u68d2\u7403\u2014\u2014\u6211\u4eec\u6b63\u5728\u5f00\u53d1\u56db\u6b3e\u98ce\u683c\u4e0e\u624b\u611f\u5404\u5f02\u7684 Android \u6e38\u620f\u3002',
    'g1.chip1': '45 \u5ea6\u4fef\u89c6\u89d2 HD\u20112D \u56de\u5408\u5236\u00a0SRPG',
    'g1.model': '\u4e70\u65ad\u5236\u4ed8\u8d39',
    'g1.title': '\u7ef4\u62c9\u8bfa\u5c14\u7f16\u5e74\u53f2',
    'g1.sub': 'VELLANOR',
    'g1.desc': '\u9b54\u6cd5\u6d78\u6da6\u7684\u5927\u9646\u2014\u2014\u7ef4\u62c9\u8bfa\u5c14\u3002\u5728\u91d1\u8272\u7684\u539f\u91ce\u4e0e\u5316\u4e3a\u5e9f\u589f\u7684\u57ce\u5821\u95f4\uff0c\u9a91\u58eb\u3001\u9b54\u5bfc\u58eb\u4e0e\u5f13\u624b\u7ec4\u6210\u4e00\u961f\u5e76\u80a9\u4f5c\u6218\u3002\u770b\u900f\u5730\u5f62\u3001\u671d\u5411\u4e0e\u6280\u80fd\u642d\u914d\u7684\u4e00\u6b65\u68cb\u5373\u53ef\u626d\u8f6c\u6218\u5c40\uff0c\u8fd9\u4fbf\u662f 45 \u5ea6\u4fef\u89c6\u89d2 HD\u20112D \u56de\u5408\u5236\u00a0SRPG\u3002',
    'g1.p1': '\u50cf\u7d20\u4e0e 3D \u5149\u5f71\u4ea4\u7ec7\u7684 HD\u20112D \u6218\u573a',
    'g1.p2': '\u79fb\u52a8\u3001\u653b\u51fb\u3001\u6280\u80fd\u4e0e\u9053\u5177\u73af\u73af\u76f8\u6263\u7684\u5355\u56de\u5408\u6218\u672f',
    'g1.p3': '\u968f\u6545\u4e8b\u524d\u884c\u7684\u5927\u5730\u56fe\u4e0e\u5bf9\u8bdd\u4e8b\u4ef6',
    'g1.ver': 'v0.3.0 \u00b7 \u5f00\u53d1\u4e2d',
    'g1.status': '\u5373\u5c06\u63a8\u51fa',
    'g1.c1': '\u6807\u9898\u753b\u9762',
    'g1.c2': '\u6218\u6597 \u2014 HD\u20112D \u7f51\u683c',
    'g1.c3': '\u5267\u60c5\u5bf9\u8bdd',
    'g1.c4': '\u5927\u5730\u56fe \u2014 \u5173\u5361\u9009\u62e9',
    'g1.zoomAria': '\u67e5\u770b\u300a\u7ef4\u62c9\u8bfa\u5c14\u7f16\u5e74\u53f2\u300b\u5927\u56fe',
    'g1.thumbsAria': '\u9009\u62e9\u300a\u7ef4\u62c9\u8bfa\u5c14\u7f16\u5e74\u53f2\u300b\u622a\u56fe',
    'g2.chip1': '\u5361\u901a\u8d5b\u7490\u7490\u98ce\u683c\u56de\u5408\u5236 SRPG',
    'g2.model': '\u4e70\u65ad\u5236\u4ed8\u8d39',
    'g2.title': '\u98ce\u4e4b\u9a91\u58eb\u56e2',
    'g2.sub': 'KNIGHTS OF THE WIND',
    'g2.desc': '\u5b88\u62a4\u98ce\u4e4b\u8349\u539f\u6751\u843d\u7684\u5c11\u5e74\u5c11\u5973\u9a91\u58eb\u56e2\u7269\u8bed\u3002\u624b\u7ed8\u8d28\u611f\u7684\u5361\u901a\u8d5b\u7490\u7490\u753b\u9762\uff0c\u52a0\u4e0a\u4eba\u4eba\u90fd\u80fd\u5feb\u901f\u4e0a\u624b\u7684\u56de\u5408\u5236\u6218\u6597\uff0c\u4ece\u7b2c\u4e00\u573a\u6218\u6597\u8d77\u5c31\u80fd\u8f7b\u677e\u4eab\u53d7\u3002',
    'g2.p1': '\u4ee5\u5361\u901a\u8d5b\u7490\u7490\u63cf\u7ed8\u7684\u660e\u4eae\u6e29\u6696\u6218\u573a',
    'g2.p2': '\u6bcf\u5173\u76ee\u6807\u6e05\u6670\u7684\u56de\u5408\u5236\u6218\u6597',
    'g2.p3': '\u79fb\u52a8\u3001\u653b\u51fb\u4e0e\u5f85\u673a\u7686\u53ef\u76f4\u89c2\u64cd\u4f5c\u7684 UI',
    'g2.ver': 'v0.2.2 \u00b7 \u5f00\u53d1\u4e2d',
    'g2.status': '\u5373\u5c06\u63a8\u51fa',
    'g2.c1': '\u6807\u9898\u753b\u9762',
    'g2.c2': '\u6218\u6597\u7f51\u683c',
    'g2.c3': '\u5173\u5361\u5927\u5730\u56fe',
    'g2.c4': '\u5bf9\u8bdd\u4e8b\u4ef6',
    'g2.zoomAria': '\u67e5\u770b\u300a\u98ce\u4e4b\u9a91\u58eb\u56e2\u300b\u5927\u56fe',
    'g2.thumbsAria': '\u9009\u62e9\u300a\u98ce\u4e4b\u9a91\u58eb\u56e2\u300b\u622a\u56fe',
    'g3.chip1': '\u6a2a\u7248\u52a8\u4f5c RPG \u00b7 6 \u79cd\u804c\u4e1a',
    'g3.model': '\u514d\u8d39 \u00b7 \u5e94\u7528\u5185\u8d2d\u4e70 + \u5e7f\u544a',
    'g3.title': '\u5730\u4e0b\u57ce\u70c8\u7130',
    'g3.sub': 'DUNGEON BLAZE',
    'g3.desc': '\u4ece\u5251\u58eb\u5230\u683c\u6597\u5bb6\uff0c\u516d\u79cd\u4e2a\u6027\u8fe5\u5f02\u7684\u804c\u4e1a\u5e26\u4f60\u6df1\u5165\u5730\u4e0b\u57ce\u7684\u6a2a\u7248\u52a8\u4f5c RPG\u3002\u624b\u611f\u624e\u5b9e\u7684\u8fde\u62db\u3001\u534e\u4e3d\u7684\u6280\u80fd\u6f14\u51fa\uff0c\u7a7f\u8d8a\u6816\u606f\u7740 15 \u79cd\u602a\u7269\u7684\u68ee\u6797\u3001\u6d1e\u7a9f\u3001\u96ea\u539f\u4e0e\u706b\u5c71\uff0c\u5411\u66f4\u6df1\u5904\u8fdb\u53d1\u3002',
    'g3.p1': '6 \u79cd\u804c\u4e1a\u2014\u2014\u5404\u4e0d\u76f8\u540c\u7684\u6218\u6597\u98ce\u683c',
    'g3.p2': '\u8fde\u62db\u4e0e\u6280\u80fd\u7206\u53d1\u51fa\u7684\u723d\u5feb\u6253\u51fb\u611f',
    'g3.p3': '\u7a7f\u8d8a\u68ee\u6797\u81f3\u706b\u5c71\u7684\u5730\u4e0b\u57ce\uff0c\u8fce\u6218 15 \u79cd\u602a\u7269',
    'g3.ver': 'v3.0.4',
    'g3.status': '\u5373\u5c06\u63a8\u51fa',
    'g3.c1': '\u6807\u9898\u753b\u9762',
    'g3.c2': '\u6218\u6597 \u2014 \u68ee\u6797\u5730\u4e0b\u57ce',
    'g3.c3': '\u4e16\u754c \u2014 \u5730\u4e0b\u57ce\u9009\u62e9',
    'g3.c4': '\u961f\u4f0d \u2014 \u51fa\u6218\u51c6\u5907',
    'g3.zoomAria': '\u67e5\u770b\u300a\u5730\u4e0b\u57ce\u70c8\u7130\u300b\u5927\u56fe',
    'g3.thumbsAria': '\u9009\u62e9\u300a\u5730\u4e0b\u57ce\u70c8\u7130\u300b\u622a\u56fe',
    'g4.chip1': '\u865a\u6784\u68d2\u7403\u5361\u724c\u6a21\u62df',
    'g4.model': '\u514d\u8d39 \u00b7 \u5e94\u7528\u5185\u8d2d\u4e70 + \u5e7f\u544a',
    'g4.title': '\u7403\u573a\u4e4b\u591c\u5361\u724c\u68d2\u7403',
    'g4.sub': 'STADIUM NIGHT CARD BASEBALL',
    'g4.desc': '\u5728\u591c\u95f4\u706f\u5149\u4eae\u8d77\u7684\u7403\u573a\u4e2d\uff0c\u6536\u96c6 144 \u5f20\u5404\u5177\u7279\u8272\u7684\u865a\u6784\u7403\u5458\u5361\uff0c\u7ec4\u5efa\u5c5e\u4e8e\u81ea\u5df1\u7684\u7403\u961f\u2014\u2014\u8fd9\u5c31\u662f\u5361\u724c\u68d2\u7403\u3002\u62db\u52df\u7403\u5458\u3001\u7f16\u6392\u9635\u5bb9\u3001\u8d5b\u5b63\u8054\u8d5b\u3001PvP \u4e0e\u6392\u540d\u7ade\u4e89\uff0c\u53ea\u9700\u5355\u624b\u5373\u53ef\u7545\u73a9\u6574\u4e2a\u8d5b\u5b63\u3002',
    'g4.p1': '144 \u5f20\u5404\u5177\u7279\u8272\u7684\u7403\u5458\u5361\u4e0e\u5341\u8fde\u62bd',
    'g4.p2': '\u5b89\u6392\u6253\u5e8f\u4e0e\u5b88\u5907\u4f4d\u7f6e\u7684\u9635\u5bb9\u677f',
    'g4.p3': '\u8d5b\u5b63\u8054\u8d5b \u00b7 PvP \u00b7 \u6392\u540d\u7ade\u4e89',
    'g4.ver': 'v1.1.1',
    'g4.status': '\u5373\u5c06\u63a8\u51fa',
    'g4.c1': '\u4e3b\u754c\u9762',
    'g4.c2': '\u6bd4\u8d5b\u753b\u9762',
    'g4.c3': '\u9635\u5bb9\u677f',
    'g4.c4': '\u5341\u8fde\u62bd\u7ed3\u679c',
    'g4.zoomAria': '\u67e5\u770b\u300a\u7403\u573a\u4e4b\u591c\u5361\u724c\u68d2\u7403\u300b\u5927\u56fe',
    'g4.thumbsAria': '\u9009\u62e9\u300a\u7403\u573a\u4e4b\u591c\u5361\u724c\u68d2\u7403\u300b\u622a\u56fe',
    'about.eyebrow': '\u5de5\u4f5c\u5ba4',
    'about.h2': '\u6253\u9020\u4ee4\u4eba\u96be\u5fd8\u7684\u6e38\u620f',
    'about.lead': 'Jinguni Studio \u662f\u4e00\u5bb6\u5c0f\u578b\u72ec\u7acb\u6e38\u620f\u5de5\u4f5c\u5ba4\u3002\u6bd4\u8d77\u534e\u4e3d\u7684\u8425\u9500\uff0c\u6211\u4eec\u66f4\u770b\u91cd\u73a9\u5bb6\u4eb2\u624b\u6e38\u73a9\u540e\u90a3\u4efd\u5fc3\u6ee1\u610f\u8db3\u7684\u4f53\u9a8c\u3002',
    'about.p1t': '\u6545\u4e8b',
    'about.p1d': '\u6bd4\u8d77\u4e00\u573a\u6218\u6597\uff0c\u6211\u4eec\u9996\u5148\u63cf\u7ed8\u7684\u662f\u6218\u6597\u4e4b\u540e\u4e45\u4e45\u7559\u5b58\u7684\u4e16\u754c\u4e0e\u4eba\u7269\u3002',
    'about.p2t': '\u624b\u611f',
    'about.p2d': '\u6bcf\u4e00\u6b21\u89e6\u78b0\u90fd\u80fd\u5373\u65f6\u54cd\u5e94\u7684\u6218\u6597\u3001\u6e05\u6670\u6613\u8bfb\u7684\u754c\u9762\u3001\u987a\u7545\u65e0\u6270\u7684\u4f53\u9a8c\uff0c\u6211\u4eec\u90fd\u529b\u6c42\u6253\u78e8\u5230\u6781\u81f4\u3002',
    'about.p3t': '\u8bda\u4fe1\u8fd0\u8425',
    'about.p3d': '\u4e70\u65ad\u5236\u4ed8\u8d39\u6e38\u620f\u7edd\u4e0d\u63d2\u5165\u5e7f\u544a\uff1b\u514d\u8d39\u6e38\u620f\u5219\u901a\u8fc7\u5e94\u7528\u5185\u8d2d\u4e70\u4e0e\u5e7f\u544a\u8fd0\u8425\u3002',
    'support.eyebrow': '\u5ba2\u670d\u652f\u6301',
    'support.h2': '\u9700\u8981\u5e2e\u52a9\u5417\uff1f',
    'support.desc': '\u6e38\u620f\u8fc7\u7a0b\u4e2d\u5982\u6709\u4e0d\u4fbf\u6216\u7591\u95ee\uff0c\u8bf7\u53d1\u9001\u90ae\u4ef6\u81f3\u4e0b\u65b9\u5730\u5740\u3002\u6211\u4eec\u4f1a\u5728\u786e\u8ba4\u540e\u6309\u987a\u5e8f\u56de\u590d\u3002',
    'support.copy': '\u590d\u5236\u90ae\u7bb1',
    'support.copied': '\u5df2\u590d\u5236\uff01',
    'support.note': '\u652f\u4ed8\u4e0e\u9000\u6b3e\u5c06\u4f9d\u636e Google Play \u653f\u7b56\u5904\u7406\u3002',
    'footer.tag': '\u8ba9\u6545\u4e8b\u5728\u6307\u5c16\u4e45\u4e45\u7559\u5b58\u3002',
    'footer.home': '\u9996\u9875',
    'footer.privacy': '\u9690\u79c1\u653f\u7b56',
    'g3.rates': '\u6982\u7387\u516c\u5f00 \u2014 \u4e00\u822c 20.0000% \u00b7 \u7cbe\u826f 35.0000% \u00b7 \u7a00\u6709 28.0000% \u00b7 \u82f1\u96c4 13.0000% \u00b7 \u4f20\u8bf4 4.0000%',
    'g4.rates': '\u6982\u7387\u516c\u5f00 \u2014 SSR 3.0000% \u00b7 SR 12.0000% \u00b7 R 35.0000% \u00b7 N 50.0000% \u00b7 50 \u62bd\u4fdd\u5e95',
    'footer.rates': '\u6982\u7387\u516c\u5f00',
    'footer.terms': '\u670d\u52a1\u6761\u6b3e',
    'footer.jplegal': '\u65e5\u672c\u6cd5\u5b9a\u62ab\u9732',
    'footer.support': '\u652f\u6301',
    'lb.zoom': '\u67e5\u770b\u5927\u56fe',
    'lb.dialog': '\u67e5\u770b\u5927\u56fe',
    'lb.close': '\u5173\u95ed (Esc)',
    'lb.prev': '\u4e0a\u4e00\u5f20\u622a\u56fe',
    'lb.next': '\u4e0b\u4e00\u5f20\u622a\u56fe',
    /* 법률 문서 공용 */
    'doc.skip': '\u8df3\u5230\u6b63\u6587',
    'doc.nav.label': '\u6587\u6863\u5bfc\u822a',
    'doc.nav.home': '\u9996\u9875',
    'doc.nav.privacy': '\u9690\u79c1\u653f\u7b56',
    'doc.nav.terms': '\u670d\u52a1\u6761\u6b3e',
    'doc.back': '\u2190 \u8fd4\u56de Jinguni Studio \u9996\u9875',
    'doc.toc.label': '\u76ee\u5f55',
    'doc.toc.title': '\u76ee\u5f55',
    'doc.meta.studio': 'Jinguni Studio',
    'doc.meta.applies': '4 \u6b3e Android \u6e38\u620f\u53ca\u76f8\u5173\u670d\u52a1',
    /* privacy.html */
    'privacy.metaTitle': '\u9690\u79c1\u653f\u7b56 \u2014 Jinguni Studio',
    'privacy.metaDesc': 'Jinguni Studio Android \u6e38\u620f\u9690\u79c1\u653f\u7b56\uff08\u97e9\u8bed\u3001\u82f1\u8bed\u3001\u65e5\u8bed\u3001\u7b80\u4f53\u4e2d\u6587\uff09\u3002',
    'privacy.title': '\u9690\u79c1\u653f\u7b56',
    'privacy.sub': 'Privacy Policy',
    'privacy.meta.effective': '\u751f\u6548\u65e5\u671f 2026-12-30',
    'privacy.toc1': '\u6211\u4eec\u6536\u96c6\u7684\u4fe1\u606f',
    'privacy.toc2': '\u4e70\u65ad\u5236\u4ed8\u8d39\u6e38\u620f',
    'privacy.toc3': '\u514d\u8d39\u6e38\u620f \u2014 \u5e7f\u544a\u4e0e\u652f\u4ed8',
    'privacy.toc4': '\u513f\u7ae5\u9690\u79c1',
    'privacy.toc5': '\u4fe1\u606f\u4fdd\u7559\u4e0e\u5220\u9664',
    'privacy.toc6': '\u7b2c\u4e09\u65b9\u5171\u4eab',
    'privacy.toc7': '\u672c\u653f\u7b56\u7684\u53d8\u66f4',
    'privacy.toc8': '\u8054\u7cfb\u65b9\u5f0f',
    'privacy.s1.h': '1. \u6211\u4eec\u6536\u96c6\u7684\u4fe1\u606f',
    'privacy.s2.h': '2. \u4e70\u65ad\u5236\u4ed8\u8d39\u6e38\u620f\uff1a\u65e0\u5e7f\u544a \u00b7 \u672c\u5730\u5b58\u6863',
    'privacy.s3.h': '3. \u514d\u8d39\u6e38\u620f \u2014 \u5e7f\u544a\uff08Google AdMob\uff09\u4e0e\u5e94\u7528\u5185\u8d2d\u4e70',
    'privacy.s4.h': '4. \u513f\u7ae5\u9690\u79c1',
    'privacy.s5.h': '5. \u4fe1\u606f\u4fdd\u7559\u4e0e\u5220\u9664',
    'privacy.s6.h': '6. \u7b2c\u4e09\u65b9\u5171\u4eab\u4e0e\u59d4\u6258\u5904\u7406',
    'privacy.s7.h': '7. \u672c\u653f\u7b56\u7684\u53d8\u66f4',
    'privacy.s8.h': '8. \u8054\u7cfb\u65b9\u5f0f',
    /* terms.html */
    'terms.metaTitle': '\u670d\u52a1\u6761\u6b3e \u2014 Jinguni Studio',
    'terms.metaDesc': 'Jinguni Studio Android \u6e38\u620f\u670d\u52a1\u6761\u6b3e\uff08\u97e9\u8bed\u3001\u82f1\u8bed\u3001\u65e5\u8bed\u3001\u7b80\u4f53\u4e2d\u6587\uff09\u3002',
    'terms.title': '\u670d\u52a1\u6761\u6b3e',
    'terms.sub': 'Terms of Service',
    'terms.meta.effective': '\u751f\u6548\u65e5\u671f 2026-12-30',
    'terms.toc1': '\u76ee\u7684',
    'terms.toc2': '\u5b9a\u4e49',
    'terms.toc3': '\u4f7f\u7528\u8bb8\u53ef',
    'terms.toc4': '\u4ed8\u8d39\u6e38\u620f\u4e0e\u9000\u6b3e',
    'terms.toc5': '\u5e94\u7528\u5185\u8d2d\u4e70\u4e0e\u5e7f\u544a',
    'terms.toc6': '\u7528\u6237\u4e49\u52a1',
    'terms.toc7': '\u77e5\u8bc6\u4ea7\u6743',
    'terms.toc8': '\u670d\u52a1\u53d8\u66f4\u4e0e\u4e2d\u65ad',
    'terms.toc9': '\u8d23\u4efb\u9650\u5236',
    'terms.toc10': '\u51c6\u636e\u6cd5\u4e0e\u4e89\u8bae\u89e3\u51b3',
    'terms.toc11': '\u8054\u7cfb\u65b9\u5f0f',
    'terms.toc12': '\u9644\u5219',
    'terms.s1.h': '\u7b2c1\u6761\uff08\u76ee\u7684\uff09',
    'terms.s2.h': '\u7b2c2\u6761\uff08\u5b9a\u4e49\uff09',
    'terms.s3.h': '\u7b2c3\u6761\uff08\u4f7f\u7528\u8bb8\u53ef\uff09',
    'terms.s4.h': '\u7b2c4\u6761\uff08\u4ed8\u8d39\u6e38\u620f\u7684\u8d2d\u4e70\u4e0e\u9000\u6b3e\uff09',
    'terms.s5.h': '\u7b2c5\u6761\uff08\u514d\u8d39\u6e38\u620f\u7684\u5e94\u7528\u5185\u8d2d\u4e70\u4e0e\u5e7f\u544a\uff09',
    'terms.s6.h': '\u7b2c6\u6761\uff08\u7528\u6237\u4e49\u52a1\uff09',
    'terms.s7.h': '\u7b2c7\u6761\uff08\u77e5\u8bc6\u4ea7\u6743\uff09',
    'terms.s8.h': '\u7b2c8\u6761\uff08\u670d\u52a1\u7684\u53d8\u66f4\u4e0e\u4e2d\u65ad\uff09',
    'terms.s9.h': '\u7b2c9\u6761\uff08\u8d23\u4efb\u9650\u5236\uff09',
    'terms.s10.h': '\u7b2c10\u6761\uff08\u51c6\u636e\u6cd5\u4e0e\u4e89\u8bae\u89e3\u51b3\uff09',
    'terms.s11.h': '\u7b2c11\u6761\uff08\u8054\u7cfb\u65b9\u5f0f\uff09',
    'terms.s12.h': '\u9644\u5219'
  };

  var DICTS = { en: EN, ja: JA, zh: ZH };

  var koDefaults = {};
  var i18nEls = [];
  var attrEls = { aria: [], alt: [], title: [] };
  var metaEls = [];
  var currentLang = 'ko';
  /* DOM에 없는 상태 문구용 한국어 기본값 */
  var KO_EXTRA = { 'support.copied': '복사됨!', 'support.copy': '이메일 복사' };

  function dictFor(lang) {
    return DICTS[lang] || null;
  }

  function lookup(lang, key) {
    var d = dictFor(lang);
    if (d && key in d) return d[key];
    if (key in koDefaults) return koDefaults[key];
    if (key in KO_EXTRA) return KO_EXTRA[key];
    return undefined;
  }

  function t(key) {
    var val = lookup(currentLang, key);
    return val !== undefined ? val : key;
  }

  function collectI18n() {
    i18nEls = [].slice.call(doc.querySelectorAll('[data-i18n]'));
    for (var i = 0; i < i18nEls.length; i++) {
      var el = i18nEls[i];
      var key = el.getAttribute('data-i18n');
      if (!(key in koDefaults)) koDefaults[key] = el.textContent;
    }
    ['aria', 'alt', 'title'].forEach(function (kind) {
      var attr = 'data-i18n-' + kind;
      var nodes = [].slice.call(doc.querySelectorAll('[' + attr + ']'));
      attrEls[kind] = nodes;
      for (var j = 0; j < nodes.length; j++) {
        var k = nodes[j].getAttribute(attr);
        if (!(k in koDefaults)) koDefaults[k] = nodes[j].getAttribute(kind) || '';
      }
    });
    metaEls = [].slice.call(doc.querySelectorAll('[data-i18n-meta]'));
    for (var m = 0; m < metaEls.length; m++) {
      var mk = metaEls[m].getAttribute('data-i18n-meta');
      if (!(mk in koDefaults)) koDefaults[mk] = metaEls[m].getAttribute('content') || '';
    }
  }

  function detectBrowserLang() {
    var list = [];
    try {
      if (navigator.languages && navigator.languages.length) list = [].slice.call(navigator.languages);
      else if (navigator.language) list = [navigator.language];
    } catch (e) {}
    for (var i = 0; i < list.length; i++) {
      var l = String(list[i] || '').toLowerCase();
      if (l.indexOf('ja') === 0) return 'ja';
      if (l.indexOf('zh') === 0) return 'zh';
      if (l.indexOf('ko') === 0) return 'ko';
      if (l.indexOf('en') === 0) return 'en';
    }
    return 'en';
  }

  function normalizeLang(lang) {
    return LANGS.indexOf(lang) !== -1 ? lang : null;
  }

  function applyLang(lang) {
    currentLang = normalizeLang(lang) || 'en';
    root.setAttribute('lang', currentLang);
    for (var i = 0; i < i18nEls.length; i++) {
      var el = i18nEls[i];
      var key = el.getAttribute('data-i18n');
      var val = lookup(currentLang, key);
      if (val !== undefined) el.textContent = val;
    }
    ['aria', 'alt', 'title'].forEach(function (kind) {
      var nodes = attrEls[kind];
      for (var j = 0; j < nodes.length; j++) {
        var k = nodes[j].getAttribute('data-i18n-' + kind);
        var v = lookup(currentLang, k);
        if (v !== undefined) nodes[j].setAttribute(kind === 'aria' ? 'aria-label' : kind, v);
      }
    });
    for (var m = 0; m < metaEls.length; m++) {
      var mk = metaEls[m].getAttribute('data-i18n-meta');
      var mv = lookup(currentLang, mk);
      if (mv !== undefined) metaEls[m].setAttribute('content', mv);
    }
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
    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    var initial = normalizeLang(saved) || detectBrowserLang();
    applyLang(initial);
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
    var self = this;
    if (this.main) {
      this.main.addEventListener('click', function () { openLightbox(self, self.idx, self.main); });
    }
    this.thumbs.forEach(function (thumb, i) {
      thumb.addEventListener('click', function () { self.select(i); });
    });
  }
  Gallery.prototype.nameFor = function (lang) {
    return this.root.getAttribute('data-gallery-' + lang) || this.root.getAttribute('data-gallery') || '';
  };
  Gallery.prototype.cap = function (i) {
    var th = this.thumbs[i];
    if (!th) return '';
    return th.getAttribute('data-cap-' + currentLang) || th.getAttribute('data-cap-ko') || '';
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
    if (cap) cap.textContent = g.nameFor(currentLang);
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
