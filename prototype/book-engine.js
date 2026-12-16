/* ==========================================================================
   THIS PRINT — Audited 3D Flipbook & Visual Album Constructor Engine
   - Real-time 3D page dragging (Pointer Events, touch & mouse)
   - Web Audio synthesized paper flip sound
   - Optional translucent 3D Vellum (Калька) leaf
   - Full visual layout editor: photo upload/replace, text edit, drag,
     resize, rotate, smart center snap guides, layout presets, localStorage
   ========================================================================== */

(() => {
  const STORAGE_KEY = 'thisprint_album_layout_v4';

  function makeEditorialPhotoSVG(bgTop, bgBot, accent, title, subtitle, variant = 1) {
    const motif = variant === 1
      ? `<circle cx="300" cy="210" r="85" fill="${accent}" opacity="0.26"/><path d="M120,460 Q240,280 320,340 T480,460 Z" fill="${accent}" opacity="0.32"/>`
      : variant === 2
      ? `<rect x="115" y="100" width="370" height="330" rx="185" fill="${accent}" opacity="0.22"/><path d="M80,450 C180,310 420,310 520,450 Z" fill="${accent}" opacity="0.30"/>`
      : `<circle cx="430" cy="135" r="62" fill="#fff7e6" opacity="0.55"/><path d="M60,440 Q190,290 310,360 T540,420 L540,520 L60,520 Z" fill="${accent}" opacity="0.36"/>`;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgTop}"/>
          <stop offset="100%" stop-color="${bgBot}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#g)"/>
      ${motif}
      <rect x="34" y="34" width="532" height="532" fill="none" stroke="#ffffff" stroke-opacity="0.38" stroke-width="1.5"/>
      <text x="300" y="505" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="22" fill="#2a2623" opacity="0.72">${title}</text>
      <text x="300" y="534" text-anchor="middle" font-family="Arial, sans-serif" letter-spacing="3" font-size="11" fill="#2a2623" opacity="0.48">${subtitle}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  const SAMPLE_PHOTOS = {
    p1: makeEditorialPhotoSVG('#e9dfd1', '#cbb89d', '#9c7c54', 'Золота година', 'ВАШЕ ФОТО · 01', 1),
    p2: makeEditorialPhotoSVG('#dce2dc', '#b4c2b8', '#5e7366', 'Ніжність деталей', 'ВАШЕ ФОТО · 02', 2),
    p3: makeEditorialPhotoSVG('#ece3d7', '#d1c1ad', '#8c6d4f', 'Разом назавжди', 'ВАШЕ ФОТО · 03', 3),
    p4: makeEditorialPhotoSVG('#e3ded6', '#c2b9ac', '#6d655b', 'Наша історія', 'ВАШЕ ФОТО · 04', 1),
    p5: makeEditorialPhotoSVG('#dfd9ce', '#bcb2a2', '#7a6e5d', 'Тепле світло', 'ВАШЕ ФОТО · 05', 2),
    p6: makeEditorialPhotoSVG('#e6dfd5', '#c8bba8', '#8a7558', 'Усмішки дня', 'ВАШЕ ФОТО · 06', 3),
    p7: makeEditorialPhotoSVG('#dadfd9', '#b3bdb2', '#556658', 'Гармонія', 'ВАШЕ ФОТО · 07', 1),
    p8: makeEditorialPhotoSVG('#ebe2d5', '#cbbba4', '#8e7453', 'Фінал глави', 'ВАШЕ ФОТО · 08', 2),
  };

  const DEFAULT_ALBUM_DATA = {
    'cover-front': [
      { id: 'c1', type: 'text', x: 16, y: 40, w: 68, h: 16, rotate: 0, z: 5, text: 'Наша історія', fontFamily: 'font-serif-editorial', fontSize: 30, color: '#2a2623', align: 'center', italic: true },
      { id: 'c2', type: 'text', x: 26, y: 58, w: 48, h: 9, rotate: 0, z: 6, text: '2026', fontFamily: 'font-sans-modern', fontSize: 12, color: '#6e675e', align: 'center', italic: false },
    ],
    'cover-back': [
      { id: 'cb1', type: 'text', x: 14, y: 38, w: 72, h: 24, rotate: 0, z: 2, text: '«Найтепліші спогади зберігаються на папері, до якого хочеться торкатись знову і знову.»', fontFamily: 'font-serif-editorial', fontSize: 15, color: '#2a2623', align: 'center', italic: true },
    ],
    'vellum-front': [],
    'page-1': [
      { id: 'p1_1', type: 'photo', x: 7, y: 10, w: 50, h: 72, rotate: 0, z: 2, src: SAMPLE_PHOTOS.p1 },
      { id: 'p1_2', type: 'photo', x: 60, y: 10, w: 33, h: 34, rotate: 0, z: 3, src: SAMPLE_PHOTOS.p2 },
      { id: 'p1_3', type: 'photo', x: 60, y: 48, w: 33, h: 34, rotate: 0, z: 4, src: SAMPLE_PHOTOS.p3 },
      { id: 'p1_4', type: 'text', x: 7, y: 86, w: 86, h: 8, rotate: 0, z: 5, text: 'Глава I · Ранок, який хочеться памʼятати', fontFamily: 'font-serif-editorial', fontSize: 13, color: '#57534e', align: 'left', italic: true },
    ],
    'page-2': [
      { id: 'p2_1', type: 'photo', x: 10, y: 10, w: 80, h: 52, rotate: 0, z: 2, src: SAMPLE_PHOTOS.p4 },
      { id: 'p2_2', type: 'text', x: 10, y: 66, w: 80, h: 10, rotate: 0, z: 3, text: 'Там, де починається історія', fontFamily: 'font-serif-editorial', fontSize: 18, color: '#2a2623', align: 'left', italic: false },
      { id: 'p2_3', type: 'text', x: 10, y: 76, w: 80, h: 16, rotate: 0, z: 4, text: 'Легкий вітер, тепле світло сонця та погляди, в яких відображається ціле життя.', fontFamily: 'font-sans-modern', fontSize: 11, color: '#6e675e', align: 'left', italic: false },
    ],
    'page-3': [
      { id: 'p3_1', type: 'photo', x: 12, y: 12, w: 76, h: 64, rotate: 0, z: 2, src: SAMPLE_PHOTOS.p5 },
      { id: 'p3_2', type: 'text', x: 12, y: 80, w: 76, h: 12, rotate: 0, z: 3, text: '«У кожному дотику — тиха гармонія»', fontFamily: 'font-serif-editorial', fontSize: 15, color: '#44403c', align: 'center', italic: true },
    ],
    'page-4': [
      { id: 'p4_1', type: 'photo', x: 10, y: 8, w: 80, h: 40, rotate: 0, z: 2, src: SAMPLE_PHOTOS.p6 },
      { id: 'p4_2', type: 'photo', x: 10, y: 52, w: 80, h: 40, rotate: 0, z: 3, src: SAMPLE_PHOTOS.p7 },
    ],
    'page-5': [
      { id: 'p5_1', type: 'photo', x: 14, y: 12, w: 72, h: 46, rotate: -1.5, z: 2, src: SAMPLE_PHOTOS.p8 },
      { id: 'p5_2', type: 'text', x: 12, y: 64, w: 76, h: 12, rotate: 0, z: 3, text: 'Назавжди у памʼяті', fontFamily: 'font-script-hand', fontSize: 24, color: '#2a2623', align: 'center', italic: false },
      { id: 'p5_3', type: 'text', x: 14, y: 78, w: 72, h: 12, rotate: 0, z: 4, text: 'THIS PRINT · Ручна робота', fontFamily: 'font-sans-modern', fontSize: 10, color: '#78716c', align: 'center', italic: false },
    ],
    'endpaper-back': [
      { id: 'eb1', type: 'text', x: 20, y: 42, w: 60, h: 16, rotate: 0, z: 2, text: 'THIS PRINT\n2026', fontFamily: 'font-serif-editorial', fontSize: 16, color: '#2a2623', align: 'center', italic: true },
    ],
  };

  const stage = document.getElementById('album-stage');
  const bookWrapper = document.getElementById('book-wrapper');
  const vellumLeaf = document.getElementById('vellumLeaf');
  const toastBox = document.getElementById('toast-box');

  const modeViewBtn = document.getElementById('mode-view-btn');
  const modeEditBtn = document.getElementById('mode-edit-btn');
  const toolbar = document.getElementById('editor-toolbar');
  const hintText = document.getElementById('book-hint-text');

  const arrowPrev = document.getElementById('arrow-prev');
  const arrowNext = document.getElementById('arrow-next');
  const footerFirst = document.getElementById('footer-first-btn');
  const footerPrev = document.getElementById('footer-prev-btn');
  const footerNext = document.getElementById('footer-next-btn');
  const footerLast = document.getElementById('footer-last-btn');
  const progressTrack = document.getElementById('bookProgressTrack');
  const progressLabel = document.getElementById('progress-label');
  const progressBar = document.getElementById('progress-bar');
  const soundToggle = document.getElementById('sound-toggle');

  let albumData = loadAlbumData();
  let appMode = 'view'; // 'view' | 'edit'
  let currentLeaf = 0;
  let activePageId = 'cover-front';
  let selectedItemId = null;
  let soundEnabled = true;
  let audioCtx = null;
  let hasVellum = true;
  let pageColor = 'white';
  let currentPageCount = 20;
  let coverLocked = false;
  let resetConfirmPending = false;
  let toastTimer = null;

  function buildSpreadLeaves(pageCount) {
    const count = Math.max(10, Math.min(140, Math.round(pageCount / 2) * 2));
    currentPageCount = count;

    // Remove existing spread leaves (keep cover and vellum)
    bookWrapper.querySelectorAll('.leaf[data-leaf-role="spread"]').forEach((el) => el.remove());

    const totalInnerLeaves = count / 2;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < totalInnerLeaves; i++) {
      const frontNum = i * 2 + 1;
      const backNum = i * 2 + 2;
      const isLast = i === totalInnerLeaves - 1;

      const leaf = document.createElement('div');
      leaf.className = 'leaf';
      leaf.dataset.leafRole = 'spread';

      const frontPageId = `page-${frontNum}`;
      const backPageId = isLast ? 'endpaper-back' : `page-${backNum}`;
      const backFaceClass = isLast ? 'face back tp-cover-back' : 'face back cotton-paper';
      const backTitle = isLast ? 'Задня обкладинка' : `Сторінка ${backNum}`;
      const backDecor = isLast
        ? '<div class="cover-texture" aria-hidden="true"></div><div class="cover-spine-hinge" aria-hidden="true"></div>'
        : '';

      leaf.innerHTML = `
        <div class="face front cotton-paper">
          <div class="page-canvas" data-page-id="${frontPageId}" data-page-title="Сторінка ${frontNum}">
            <div class="snap-guide-v"></div>
            <div class="snap-guide-h"></div>
          </div>
          <div class="fold-shadow"></div>
        </div>
        <div class="${backFaceClass}">
          ${backDecor}
          <div class="page-canvas" data-page-id="${backPageId}" data-page-title="${backTitle}">
            <div class="snap-guide-v"></div>
            <div class="snap-guide-h"></div>
          </div>
          <div class="fold-shadow"></div>
        </div>
      `;

      // Bind empty-page click listener on each new canvas
      leaf.querySelectorAll('.page-canvas').forEach((canvasEl) => {
        canvasEl.addEventListener('pointerdown', (e) => {
          if (appMode !== 'edit') return;
          if (e.target === canvasEl || (e.target.classList && e.target.classList.contains('page-items-layer'))) {
            setActivePage(canvasEl.dataset.pageId);
            deselectAllItems();
          }
        });
      });

      frag.appendChild(leaf);
    }

    bookWrapper.appendChild(frag);
    renderAllPages();
  }

  function getActiveLeaves() {
    return Array.from(bookWrapper.querySelectorAll('.leaf')).filter((leaf) => !leaf.classList.contains('is-removed'));
  }

  function loadAlbumData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_ALBUM_DATA));
  }

  function saveAlbumData(silent = true) {
    scheduleStrip();
    if (typeof photoLibrary !== 'undefined' && photoLibrary.length) {
      renderPhotoTray();
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(albumData));
      if (!silent) showToast('Макет збережено');
    } catch (e) {
      showToast('Фото збережено для поточної сесії');
    }
  }

  function showToast(msg) {
    if (!toastBox) return;
    toastBox.textContent = msg;
    toastBox.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastBox.classList.remove('is-shown'), 2100);
  }

  /* ========================================================================
     Sync with THIS PRINT Configurator (Steps 1-5)
     ======================================================================== */
  const RATIO_CLASSES = ['ratio-20x20', 'ratio-20x26', 'ratio-20x30', 'ratio-30x20', 'ratio-26x26', 'ratio-30x30'];
  const FILM_COLOR_MAP = {
    gold: '#dfc078',
    silver: '#e2e5ea',
    red: '#c83737',
    blue: '#5896cf',
    orange: '#e07830',
  };
  const ENGRAVE_TONE_MAP = {
    milk: '#afa28d',
    sand: '#948169',
    taupe: '#574e44',
    sage: '#646b58',
    olive: '#273c1a',
    clay: '#784d38',
    graphite: '#1a1918',
  };

  function syncConfig(cfg) {
    if (!cfg) return;

    // 1. Ratio from chosen size
    const ratioKey = 'ratio-' + (cfg.sizeKey || '20x20').replace('size-', '');
    bookWrapper.classList.remove(...RATIO_CLASSES);
    bookWrapper.classList.add(ratioKey);
    updateGeometryVars(cfg.sizeKey);
    scheduleStrip();

    // 2. Cover type, swatch, finish, shield, page thickness, page background color
    bookWrapper.dataset.coverType = cfg.coverType || 'velour';
    bookWrapper.dataset.swatch = cfg.swatch || 'milk';
    bookWrapper.dataset.finish = cfg.finish || 'engraving';
    bookWrapper.dataset.shield = cfg.shieldColor || 'gold';
    bookWrapper.dataset.pageType = cfg.pageType || 'SLIMBOOK';
    const nextPageColor = cfg.pageColor === 'black' ? 'black' : 'white';
    bookWrapper.dataset.pageColor = nextPageColor;

    // Auto-adapt text legibility on inner pages & front endpaper when toggling White <-> Black pages
    if (nextPageColor !== pageColor) {
      pageColor = nextPageColor;
      const innerPageIds = ['cover-back', 'page-1', 'page-2', 'page-3', 'page-4', 'page-5'];
      innerPageIds.forEach((pid) => {
        (albumData[pid] || []).forEach((it) => {
          if (it.type !== 'text') return;
          if (pageColor === 'black' && ['#2a2623', '#57534e', '#44403c', '#6e675e', '#78716c', '#1d1c1a'].includes(it.color)) {
            it.color = '#f2ece2';
          } else if (pageColor === 'white' && ['#f2ece2', '#fcfaf5', '#e9e3d8'].includes(it.color)) {
            it.color = '#2a2623';
          }
        });
        renderPageItems(pid);
      });
    }

    // Adapt back cover imprint text color to the chosen cover color (dark vs light cover)
    const isTextileCover = (cfg.coverType || 'velour') === 'velour' || cfg.coverType === 'fabric';
    const isDarkBackCover = isTextileCover
      && ['sage', 'clay', 'graphite'].includes(cfg.swatch || 'milk');
    const backCoverItems = albumData['endpaper-back'] || [];
    const backImprint = backCoverItems.find((it) => it.id === 'eb1');
    if (backImprint) {
      backImprint.color = isDarkBackCover ? '#f2ece2' : '#2a2623';
      renderPageItems('endpaper-back');
    }

    // 3. Cover title synced to cover-front primary text items
    // Note: blind engraving, film lettering & photo covers stay editable; catalog, shield, photo inset & clean are locked!
    const coverItems = albumData['cover-front'] || [];
    const mainTitleItem = coverItems.find((it) => it.id === 'c1');
    const yearItem = coverItems.find((it) => it.id === 'c2');
    const isEngravePreset = isTextileCover && cfg.finish === 'engraving' && !!cfg.engravePreset;
    const hideCanvasTitle = isEngravePreset || (isTextileCover && (
      cfg.finish === 'clean' || cfg.finish === 'shield' || cfg.finish === 'photo' || cfg.finish === 'catalog'
    ));
    coverLocked = hideCanvasTitle;
    bookWrapper.classList.toggle('is-cover-locked', coverLocked);
    if (coverLocked && activePageId === 'cover-front') {
      deselectAllItems();
    }

    // 3b. Shared live-editable Engraving Template renderer (used by Step 3 preview & 3D cover)
    if (!window.ThisPrintRenderEngraveTpl) {
      window.ThisPrintRenderEngraveTpl = function renderEngraveTpl(el, cfgObj, fontScale) {
        if (!el || !cfgObj) return;
        const preset = cfgObj.engravePreset || '';
        const esc = (s) => String(s || '')
          .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const customFonts = Array.isArray(window.THISPRINT_FONTS) ? window.THISPRINT_FONTS : [];
        const userFontObj = cfgObj.coverFont ? customFonts.find((f) => f.id === cfgObj.coverFont) : null;
        const secFontObj = cfgObj.coverFontSecondary ? customFonts.find((f) => f.id === cfgObj.coverFontSecondary) : null;
        const defaultFamily = preset === 'engrave-1'
          ? "'TP-champagne-limousines', var(--font-sans), sans-serif"
          : preset === 'engrave-6'
            ? "'TP-discipuli-britannica', var(--font-script), cursive"
            : "'TP-annabelle-cyr', 'TP-allegretto-script-one-regular', var(--font-script), cursive";
        const family = userFontObj ? `'${userFontObj.family}', var(--font-serif), serif` : defaultFamily;
        const secFamily = secFontObj
          ? `'${secFontObj.family}', var(--font-sans), sans-serif`
          : "'TP-champagne-limousines', 'TP-exo-2-extra-light', var(--font-sans), sans-serif";

        const baseSize = typeof cfgObj.engraveSize === 'number' ? cfgObj.engraveSize : 27;
        const fz = Math.max(10, Math.round(baseSize * (fontScale || 1)));
        const rawText = (cfgObj.customText || 'Наша історія').replace(/\r/g, '');
        const lsEm = ((typeof cfgObj.coverLetterSpacing === 'number' ? cfgObj.coverLetterSpacing : 0) / 1000).toFixed(3);
        const lhVal = typeof cfgObj.coverLineHeight === 'number' ? cfgObj.coverLineHeight : 1.18;

        el.style.fontFamily = family;
        el.style.fontSize = `${fz}px`;
        el.style.fontWeight = cfgObj.coverBold ? '700' : '400';
        el.style.fontStyle = cfgObj.coverItalic ? 'italic' : 'normal';
        el.style.textAlign = cfgObj.coverAlign || 'center';
        el.style.letterSpacing = `${lsEm}em`;
        el.style.lineHeight = String(lhVal);
        el.style.setProperty('--tpl-ls', `${lsEm}em`);
        el.style.setProperty('--tpl-lh', String(lhVal));

        if (preset === 'engrave-1') {
          el.innerHTML = `<span class="etpl-plain" style="white-space:pre-line">${esc(rawText)}</span>`;
        } else if (preset === 'engrave-2') {
          el.innerHTML =
            `<div class="etpl-heart-wrap">` +
            `<span class="etpl-plain" style="white-space:pre-line">${esc(rawText)}</span>` +
            `<svg class="etpl-heart-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>` +
            `</div>`;
        } else if (preset === 'engrave-3') {
          const lines = rawText.split('\n');
          const l1 = lines[0] || '';
          const l2 = lines[1] || '';
          const l3 = lines.slice(2).join(' ');
          const secStyle = `font-family:${secFamily};`;
          el.innerHTML =
            `<div class="etpl-place-wrap">` +
            (l1 ? `<span class="etpl-place-top" style="${secStyle}">${esc(l1)}</span>` : '') +
            (l2 ? `<span class="etpl-place-mid">${esc(l2)}</span>` : '') +
            (l3 ? `<span class="etpl-place-bot" style="${secStyle}">${esc(l3)}</span>` : '') +
            `</div>`;
        } else if (preset === 'engrave-4') {
          el.innerHTML =
            `<div class="etpl-frame-wrap">` +
            `<span class="etpl-frame-art" aria-hidden="true"></span>` +
            `<span class="etpl-frame-text">${esc(rawText)}</span>` +
            `</div>`;
        } else if (preset === 'engrave-5') {
          el.innerHTML =
            `<div class="etpl-couple-wrap">` +
            `<span class="etpl-couple-text">${esc(rawText)}</span>` +
            `<span class="etpl-couple-art" aria-hidden="true"></span>` +
            `</div>`;
        } else if (preset === 'engrave-6') {
          el.innerHTML =
            `<div class="etpl-family-wrap">` +
            `<span class="etpl-family-heart" aria-hidden="true"></span>` +
            `<span class="etpl-family-text">${esc(rawText)}</span>` +
            `</div>`;
        }
      };
    }

    const coverFrontFace = bookWrapper.querySelector('.tp-cover-face');
    if (coverFrontFace) {
      let tpl3d = coverFrontFace.querySelector('.cover-engrave-tpl-3d');
      let art3d = coverFrontFace.querySelector('.cover-engrave-art-3d');
      if (isEngravePreset && !cfg.engraveTplEdited) {
        if (tpl3d) tpl3d.classList.add('is-hidden');
        if (!art3d) {
          art3d = document.createElement('div');
          art3d.className = 'cover-engrave-art-3d';
          art3d.setAttribute('aria-hidden', 'true');
          coverFrontFace.appendChild(art3d);
        }
        const PRESET_AR = {
          'engrave-1': 720 / 77,
          'engrave-2': 564 / 133,
          'engrave-3': 512 / 242,
          'engrave-4': 720 / 516,
          'engrave-5': 720 / 568,
          'engrave-6': 491 / 223,
        };
        const ar = PRESET_AR[cfg.engravePreset] || 2;
        const sizeVal = Math.max(12, Math.min(120, typeof cfg.engraveSize === 'number' ? cfg.engraveSize : 27));
        const wPct = sizeVal <= 27
          ? Math.round(28 + ((sizeVal - 12) / 15) * 28)
          : Math.round(56 + ((sizeVal - 27) / 93) * 36);
        art3d.classList.remove('is-hidden');
        art3d.style.left = `${typeof cfg.engraveX === 'number' ? cfg.engraveX : 50}%`;
        art3d.style.top = `${typeof cfg.engraveY === 'number' ? cfg.engraveY : 50}%`;
        art3d.style.width = `${wPct}%`;
        art3d.style.aspectRatio = String(ar.toFixed(3));
        art3d.style.backgroundColor = ENGRAVE_TONE_MAP[cfg.swatch] || '#9c8d76';
        art3d.style.webkitMaskImage = `url('engravings/${cfg.engravePreset}.png')`;
        art3d.style.maskImage = `url('engravings/${cfg.engravePreset}.png')`;
      } else if (isEngravePreset && cfg.engraveTplEdited) {
        if (art3d) art3d.classList.add('is-hidden');
        if (!tpl3d) {
          tpl3d = document.createElement('div');
          tpl3d.className = 'cover-engrave-tpl-3d';
          tpl3d.setAttribute('aria-hidden', 'true');
          coverFrontFace.appendChild(tpl3d);
        }
        const sizeVal = Math.max(12, Math.min(120, typeof cfg.engraveSize === 'number' ? cfg.engraveSize : 27));
        const isArtHeavy = cfg.engravePreset === 'engrave-4' || cfg.engravePreset === 'engrave-5';
        const autoWPct = isArtHeavy
          ? (sizeVal <= 27
              ? Math.round(36 + ((sizeVal - 12) / 15) * 28)
              : Math.round(64 + ((sizeVal - 27) / 93) * 30))
          : 94;
        const wPct = cfg.engraveBoxWidth > 0 ? cfg.engraveBoxWidth : autoWPct;
        tpl3d.classList.remove('is-hidden');
        tpl3d.style.left = `${typeof cfg.engraveX === 'number' ? cfg.engraveX : 50}%`;
        tpl3d.style.top = `${typeof cfg.engraveY === 'number' ? cfg.engraveY : 50}%`;
        tpl3d.style.width = `${wPct}%`;
        tpl3d.style.color = ENGRAVE_TONE_MAP[cfg.swatch] || '#9c8d76';
        window.ThisPrintRenderEngraveTpl(tpl3d, cfg, 1.05);
      } else {
        if (tpl3d) tpl3d.classList.add('is-hidden');
        if (art3d) art3d.classList.add('is-hidden');
      }
    }

    if (mainTitleItem) {
      mainTitleItem.text = hideCanvasTitle ? '' : (cfg.customText || 'Наша історія');
      mainTitleItem.bold = !!cfg.coverBold;
      mainTitleItem.italic = !!cfg.coverItalic;
      mainTitleItem.align = cfg.coverAlign || 'center';

      if (isTextileCover && (cfg.finish === 'engraving' || cfg.finish === 'film')) {
        // Sync position & size edited directly on Step 3 onto 3D book cover
        if (typeof cfg.engraveX === 'number' && typeof cfg.engraveY === 'number') {
          mainTitleItem.x = Math.max(0, Math.min(82, Number((cfg.engraveX - mainTitleItem.w / 2).toFixed(1))));
          mainTitleItem.y = Math.max(4, Math.min(84, Number((cfg.engraveY - mainTitleItem.h / 2).toFixed(1))));
        }
        if (typeof cfg.engraveSize === 'number') {
          mainTitleItem.fontSize = Math.round(cfg.engraveSize * 1.15);
        }
      }

      if (isTextileCover && cfg.finish === 'film' && cfg.filmColor) {
        mainTitleItem.color = FILM_COLOR_MAP[cfg.filmColor] || '#dfc078';
        mainTitleItem.fontFamily = 'font-script-hand';
      } else if (cfg.coverType === 'velour' && cfg.finish === 'engraving') {
        mainTitleItem.color = ENGRAVE_TONE_MAP[cfg.swatch] || '#9c8a72';
        mainTitleItem.fontFamily = cfg.coverFont || 'font-script-hand';
      } else {
        mainTitleItem.color = '#2a2623';
        mainTitleItem.fontFamily = 'font-serif-editorial';
      }
    }
    if (yearItem) {
      yearItem.text = hideCanvasTitle ? '' : '2026';
      yearItem.color = isTextileCover ? (ENGRAVE_TONE_MAP[cfg.swatch] || '#6e675e') : '#6e675e';
    }
    renderPageItems('cover-front');

    // 4. Dynamic page count (10–140 pages)
    const nextCount = Math.max(10, Math.min(140, Math.round((cfg.pageCount || 20) / 2) * 2));
    if (nextCount !== currentPageCount || bookWrapper.querySelectorAll('.leaf[data-leaf-role="spread"]').length !== nextCount / 2) {
      buildSpreadLeaves(nextCount);
    }

    // 5. Optional translucent Vellum leaf
    const nextVellum = cfg.hasVellum !== false;
    if (nextVellum !== hasVellum) {
      hasVellum = nextVellum;
      vellumLeaf.classList.toggle('is-removed', !hasVellum);
    }

    const maxLeaves = getActiveLeaves().length;
    if (currentLeaf > maxLeaves) currentLeaf = maxLeaves;

    syncAlbumLayout();
  }

  /* ========================================================================
     Mode Switching: View 3D / Constructor
     ======================================================================== */
  function setAppMode(mode) {
    appMode = mode;
    const isEdit = mode === 'edit';

    document.body.classList.toggle('is-editor-mode', isEdit);
    stage.classList.toggle('view-mode', !isEdit);
    modeViewBtn.classList.toggle('is-active', !isEdit);
    modeEditBtn.classList.toggle('is-active', isEdit);
    toolbar.classList.toggle('is-hidden', !isEdit);

    hintText.textContent = isEdit
      ? 'Натисніть на фото чи текст, щоб переміщувати, змінювати розмір або редагувати'
      : 'Гортайте сторінки пальцем або мишкою · Перемкніть на «Конструктор», щоб змінити макет';

    if (isEdit) {
      ensureValidActivePage();
      if (typeof syncRulersLayout === 'function') {
        requestAnimationFrame(syncRulersLayout);
      }
    } else {
      deselectAllItems();
    }
  }

  function getVisiblePageIds() {
    const activeLeaves = getActiveLeaves();
    const ids = [];
    const leftLeaf = activeLeaves[currentLeaf - 1];
    const rightLeaf = activeLeaves[currentLeaf];
    if (leftLeaf) {
      const c = leftLeaf.querySelector('.face.back .page-canvas');
      if (c && c.dataset.pageId) ids.push(c.dataset.pageId);
    }
    if (rightLeaf) {
      const c = rightLeaf.querySelector('.face.front .page-canvas');
      if (c && c.dataset.pageId) ids.push(c.dataset.pageId);
    }
    return ids.length ? ids : ['cover-front'];
  }

  function getStepTitle(leafIdx, total) {
    if (leafIdx === 0) return `Обкладинка · ${currentPageCount} стор.`;
    if (leafIdx === total) return `Задня обкладинка · ${currentPageCount} стор.`;
    if (hasVellum && leafIdx === 1) return `Калька · 1 / ${total}`;
    const spreadNum = hasVellum ? leafIdx - 1 : leafIdx;
    const totalSpreads = currentPageCount / 2;
    return `Розворот ${spreadNum} з ${totalSpreads} · ${currentPageCount} стор.`;
  }

  function ensureValidActivePage() {
    const visible = getVisiblePageIds();
    if (!visible.includes(activePageId)) {
      setActivePage(visible[visible.length - 1] || visible[0]);
    } else {
      setActivePage(activePageId);
    }
  }

  function setActivePage(pageId) {
    activePageId = pageId;
    bookWrapper.querySelectorAll('.page-canvas').forEach((el) => {
      el.classList.toggle('active-target-page', el.dataset.pageId === pageId);
    });
    const targetEl = bookWrapper.querySelector(`.page-canvas[data-page-id="${pageId}"]`);
    const badge = document.getElementById('active-page-badge');
    bookWrapper.querySelectorAll('.page-side-tag').forEach((n) => n.remove());
    let sideWord = '';
    if (targetEl) {
      const face = targetEl.closest('.face');
      if (face) sideWord = face.classList.contains('back') ? 'Ліва' : 'Права';
    }
    bookWrapper.dataset.activeSide = sideWord === 'Ліва' ? 'left' : 'right';
    if (targetEl && badge) {
      badge.textContent = sideWord && pageId !== 'endpaper-back'
        ? `${sideWord} · ${targetEl.dataset.pageTitle}`
        : targetEl.dataset.pageTitle;
    }
    updateSideButtons();
  }

  function updateSideButtons() {
    const ids = getSpreadIds();
    [['left', ids.left], ['right', ids.right]].forEach(([side, id]) => {
      const btn = document.getElementById(side === 'left' ? 'side-left-btn' : 'side-right-btn');
      if (!btn) return;
      const c = id && bookWrapper.querySelector(`.page-canvas[data-page-id="${id}"]`);
      btn.disabled = !c;
      btn.classList.toggle('is-active', !!c && id === activePageId);
      const num = c ? ` · ${c.dataset.pageTitle.replace('Сторінка ', 'стор. ')}` : '';
      btn.querySelector('.side-btn-sub').textContent = num;
    });
  }

  ['left', 'right'].forEach((side) => {
    const btn = document.getElementById(side === 'left' ? 'side-left-btn' : 'side-right-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const id = getSpreadIds()[side];
      if (!id) return;
      deselectAllItems();
      setActivePage(id);
    });
  });

  /* ========================================================================
     Page Item Rendering
     ======================================================================== */
  function renderAllPages() {
    bookWrapper.querySelectorAll('.page-canvas').forEach((canvasEl) => {
      renderPageItems(canvasEl.dataset.pageId, canvasEl);
    });
    updateSelectedControlsUI();
  }

  let textMeasurerEl = null;
  function getTextMeasurer() {
    if (!textMeasurerEl) {
      textMeasurerEl = document.createElement('div');
      textMeasurerEl.id = 'tp-text-measure';
      textMeasurerEl.setAttribute('aria-hidden', 'true');
      Object.assign(textMeasurerEl.style, {
        position: 'fixed',
        left: '-9999px',
        top: '-9999px',
        visibility: 'hidden',
        pointerEvents: 'none',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        lineHeight: '1.25',
        padding: '3px 6px',
        width: 'max-content',
        height: 'auto',
        minHeight: '0',
        boxSizing: 'border-box',
      });
      document.body.appendChild(textMeasurerEl);
    }
    return textMeasurerEl;
  }

  function fitTextItemBox(el, item, pageId) {
    if (!el || !item || item.type !== 'text') return;
    const canvasEl = el.closest('.page-canvas');
    if (!canvasEl) return;
    const canvasW = canvasEl.clientWidth;
    const canvasH = canvasEl.clientHeight;
    if (!canvasW || !canvasH) return;

    const isCover = pageId === 'cover-front' || pageId === 'endpaper-back';
    const sx = !isCover && currentDimCm ? (SAFE_CM / currentDimCm[0]) * 100 : 0;
    const sy = !isCover && currentDimCm ? (SAFE_CM / currentDimCm[1]) * 100 : 0;
    const maxWpct = 100 - 2 * sx;
    const maxHpct = 100 - 2 * sy;

    const m = getTextMeasurer();
    m.className = `text-item-box ${item.fontFamily || 'font-serif-editorial'}`;
    const lsEm = ((typeof item.letterSpacing === 'number' ? item.letterSpacing : 0) / 1000).toFixed(3);
    const lhVal = typeof item.lineHeight === 'number' ? item.lineHeight : 1.25;
    m.style.height = 'auto';
    m.style.fontSize = `${item.fontSize || 16}px`;
    m.style.fontStyle = item.italic ? 'italic' : 'normal';
    m.style.fontWeight = item.bold ? '700' : '';
    m.style.letterSpacing = `${lsEm}em`;
    m.style.lineHeight = String(lhVal);
    if (item.fixedWidth && item.w) {
      const fixedPx = Math.max(32, (canvasW * Math.min(maxWpct, item.w)) / 100);
      m.style.width = `${fixedPx}px`;
      m.style.maxWidth = `${fixedPx}px`;
    } else {
      m.style.width = 'max-content';
      m.style.maxWidth = `${Math.max(40, (canvasW * maxWpct) / 100)}px`;
    }
    const raw = (item.text || '').length ? item.text : 'Текст';
    m.textContent = raw.endsWith('\n') ? raw + ' ' : raw;

    const rect = m.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const prevW = item.w || 40;
    const prevH = item.h || 10;
    const cx = item.x + prevW / 2;
    const cy = item.y + prevH / 2;

    const nextW = item.fixedWidth && item.w
      ? Number(Math.max(8, Math.min(maxWpct, item.w)).toFixed(2))
      : Number(Math.max(6, Math.min(maxWpct, ((rect.width + 6) / canvasW) * 100)).toFixed(2));
    const nextH = Number(Math.max(4, Math.min(maxHpct, ((rect.height + 4) / canvasH) * 100)).toFixed(2));

    item.w = nextW;
    item.h = nextH;
    if (!item.fixedWidth) {
      item.x = Number((cx - nextW / 2).toFixed(2));
    }
    item.y = Number((cy - nextH / 2).toFixed(2));
    clampItemToSafe(item, pageId, 'move');

    el.style.left = `${item.x}%`;
    el.style.top = `${item.y}%`;
    el.style.width = `${item.w}%`;
    el.style.height = `${item.h}%`;
  }

  function getSpreadPartner(pageId) {
    if (!isEditablePageId(pageId)) return null;
    const leaves = getActiveLeaves();
    for (let i = 1; i < leaves.length; i++) {
      const lEl = leaves[i - 1] && leaves[i - 1].querySelector('.face.back .page-canvas');
      const rEl = leaves[i] && leaves[i].querySelector('.face.front .page-canvas');
      const lId = lEl ? lEl.dataset.pageId : null;
      const rId = rEl ? rEl.dataset.pageId : null;
      if (lId === pageId && isEditablePageId(rId)) {
        return { partnerId: rId, side: 'left', offset: -100 };
      }
      if (rId === pageId && isEditablePageId(lId)) {
        return { partnerId: lId, side: 'right', offset: 100 };
      }
    }
    return null;
  }

  function itemSpillsToPartner(item, side) {
    if (!item || item.type !== 'photo' || item.spreadHalf) return false;
    const rot = (((item.rotate || 0) % 180) + 180) % 180;
    if (rot === 0) {
      return side === 'left' ? (item.x + item.w > 100.05) : (item.x < -0.05);
    }
    const th = (item.rotate * Math.PI) / 180;
    const halfBw = (Math.abs(item.w * Math.cos(th)) + Math.abs(item.h * Math.sin(th))) / 2;
    const cx = item.x + item.w / 2;
    return side === 'left' ? (cx + halfBw > 100.05) : (cx - halfBw < -0.05);
  }

  function syncSpillMirrorsForPage(pageId) {
    const partner = getSpreadPartner(pageId);
    if (!partner) return;
    const partnerCanvas = bookWrapper.querySelector(`.page-canvas[data-page-id="${partner.partnerId}"]`);
    if (!partnerCanvas) return;
    let partnerLayer = partnerCanvas.querySelector('.page-items-layer');
    if (!partnerLayer) {
      partnerLayer = document.createElement('div');
      partnerLayer.className = 'page-items-layer';
      partnerCanvas.appendChild(partnerLayer);
    }

    const existingMirrors = new Map();
    partnerLayer.querySelectorAll(`.canvas-item.is-spill-mirror[data-mirror-from="${pageId}"]`).forEach((m) => {
      existingMirrors.set(m.dataset.mirrorItemId, m);
    });

    const items = albumData[pageId] || [];
    const activeIds = new Set();
    const resizeSvg = `<svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2.5 7H11.5M2.5 7L5 4.5M2.5 7L5 9.5M11.5 7L9 4.5M11.5 7L9 9.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const rotateSvg = `<svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M11 7A4 4 0 1 1 9.8 4.1L11.2 5.4M11.2 2.8V5.4H8.6" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

    items.forEach((item) => {
      if (!itemSpillsToPartner(item, partner.side)) return;
      activeIds.add(item.id);
      let mirror = existingMirrors.get(item.id);
      if (!mirror) {
        mirror = document.createElement('div');
        mirror.className = 'canvas-item is-spill-mirror';
        mirror.dataset.mirrorFrom = pageId;
        mirror.dataset.mirrorItemId = item.id;
        mirror.dataset.pageId = partner.partnerId;

        const frame = document.createElement('div');
        frame.className = 'photo-frame-box';
        const clip = document.createElement('div');
        clip.className = 'photo-img-clip';
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = 'Фото альбому';
        img.draggable = false;
        clip.appendChild(img);
        frame.appendChild(clip);
        mirror.appendChild(frame);

        const controls = document.createElement('div');
        controls.className = 'transform-controls';
        controls.innerHTML = `
          <div class="handle-rotate-stem"></div>
          <div class="handle-rotate" data-action="rotate" title="Потягніть, щоб повернути">${rotateSvg}</div>
          <div class="handle-resize handle-nw" data-action="resize" data-corner="nw" title="Потягніть за кут, щоб змінити розмір">${resizeSvg}</div>
          <div class="handle-resize handle-ne" data-action="resize" data-corner="ne" title="Потягніть за кут, щоб змінити розмір">${resizeSvg}</div>
          <div class="handle-resize handle-sw" data-action="resize" data-corner="sw" title="Потягніть за кут, щоб змінити розмір">${resizeSvg}</div>
          <div class="handle-resize handle-se" data-action="resize" data-corner="se" title="Потягніть за кут, щоб змінити розмір">${resizeSvg}</div>
        `;
        mirror.appendChild(controls);

        mirror.addEventListener('pointerdown', (e) => {
          if (appMode !== 'edit') return;
          const origEl = bookWrapper.querySelector(`.canvas-item[data-item-id="${item.id}"]`);
          const origItem = (albumData[pageId] || []).find((it) => it.id === item.id);
          if (origEl && origItem) {
            startItemTransform(e, pageId, origItem, origEl);
          }
        });
        frame.addEventListener('dblclick', (e) => {
          if (appMode !== 'edit') return;
          e.preventDefault();
          e.stopPropagation();
          if (window.getSelection) window.getSelection().removeAllRanges();
          setActivePage(pageId);
          selectItem(item.id);
          if (activePfbPop !== 'scale') setActivePfbPop('scale');
        });
        partnerLayer.appendChild(mirror);
      }

      mirror.classList.toggle('is-selected', item.id === selectedItemId);
      mirror.style.left = `${Number((item.x + partner.offset).toFixed(2))}%`;
      mirror.style.top = `${item.y}%`;
      mirror.style.width = `${item.w}%`;
      mirror.style.height = `${item.h}%`;
      mirror.style.zIndex = item.z || 2;
      mirror.style.transform = `rotate(${item.rotate || 0}deg)`;
      const frame = mirror.querySelector('.photo-frame-box');
      const img = frame ? frame.querySelector('img') : null;
      if (img && img.src !== item.src) img.src = item.src;
      applyPhotoVisualStyle(frame, img, item);
    });

    existingMirrors.forEach((m, id) => {
      if (!activeIds.has(id)) m.remove();
    });
  }

  function renderPageItems(pageId, canvasEl = null) {
    if (!canvasEl) {
      canvasEl = bookWrapper.querySelector(`.page-canvas[data-page-id="${pageId}"]`);
    }
    if (!canvasEl) return;

    let layer = canvasEl.querySelector('.page-items-layer');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'page-items-layer';
      canvasEl.appendChild(layer);
    }

    layer.querySelectorAll('.canvas-item:not(.is-spill-mirror)').forEach((node) => node.remove());
    const items = albumData[pageId] || [];
    items.forEach((it) => clampItemToSafe(it, pageId, 'move'));
    const hasSpread = items.some((it) => it && it.type === 'photo' && (it.spreadHalf === 'left' || it.spreadHalf === 'right'));
    canvasEl.classList.toggle('has-spread-photo', hasSpread);
    if (pageId === 'cover-front' && coverLocked) return;
    items.forEach((item) => {
      const el = createItemDOM(pageId, item);
      layer.appendChild(el);
      if (item.type === 'text') {
        fitTextItemBox(el, item, pageId);
      }
    });
    syncSpillMirrorsForPage(pageId);
    const partner = getSpreadPartner(pageId);
    if (partner) syncSpillMirrorsForPage(partner.partnerId);
  }

  function startEditingTextBox(textBox) {
    if (!textBox) return;
    textBox.contentEditable = 'true';
    textBox.focus();
    try {
      const range = document.createRange();
      range.selectNodeContents(textBox);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) {}
  }

  function createItemDOM(pageId, item) {
    const wrapper = document.createElement('div');
    wrapper.className = 'canvas-item';
    if (item.id === selectedItemId) wrapper.classList.add('is-selected');
    wrapper.dataset.itemId = item.id;
    wrapper.dataset.pageId = pageId;

    wrapper.style.left = `${item.x}%`;
    wrapper.style.top = `${item.y}%`;
    wrapper.style.width = `${item.w}%`;
    wrapper.style.height = `${item.h}%`;
    wrapper.style.zIndex = item.z || 2;
    wrapper.style.transform = `rotate(${item.rotate || 0}deg)`;

    if (item.type === 'photo') {
      const frame = document.createElement('div');
      frame.className = 'photo-frame-box';
      const clip = document.createElement('div');
      clip.className = 'photo-img-clip';
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = 'Фото альбому';
      img.draggable = false;
      clip.appendChild(img);
      frame.appendChild(clip);
      applyPhotoVisualStyle(frame, img, item);
      frame.addEventListener('dblclick', (e) => {
        if (appMode !== 'edit') return;
        e.preventDefault();
        e.stopPropagation();
        if (window.getSelection) window.getSelection().removeAllRanges();
        setActivePage(pageId);
        selectItem(item.id);
        if (activePfbPop !== 'scale') setActivePfbPop('scale');
      });
      wrapper.appendChild(frame);
    } else if (item.type === 'text') {
      const textBox = document.createElement('div');
      textBox.className = `text-item-box ${item.fontFamily || 'font-serif-editorial'}`;
      textBox.style.fontSize = `${item.fontSize || 16}px`;
      textBox.style.color = item.color || '#2a2623';
      textBox.style.textAlign = item.align || 'left';
      textBox.style.fontStyle = item.italic ? 'italic' : 'normal';
      textBox.style.fontWeight = item.bold ? '700' : '';
      textBox.style.letterSpacing = `${((typeof item.letterSpacing === 'number' ? item.letterSpacing : 0) / 1000).toFixed(3)}em`;
      textBox.style.lineHeight = String(typeof item.lineHeight === 'number' ? item.lineHeight : 1.25);
      textBox.style.whiteSpace = 'pre-line';
      textBox.textContent = item.text || '';

      textBox.addEventListener('dblclick', (e) => {
        if (appMode !== 'edit') return;
        e.stopPropagation();
        startEditingTextBox(textBox);
      });

      textBox.addEventListener('input', () => {
        item.text = textBox.innerText;
        fitTextItemBox(wrapper, item, pageId);
        positionTextFloatBar();
      });

      textBox.addEventListener('blur', () => {
        textBox.contentEditable = 'false';
        item.text = textBox.innerText;
        fitTextItemBox(wrapper, item, pageId);
        positionTextFloatBar();
        saveAlbumData(true);
      });

      textBox.addEventListener('pointerdown', (e) => {
        if (textBox.contentEditable === 'true') e.stopPropagation();
      });

      wrapper.appendChild(textBox);
    }

    const resizeSvg = `<svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2.5 7H11.5M2.5 7L5 4.5M2.5 7L5 9.5M11.5 7L9 4.5M11.5 7L9 9.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const rotateSvg = `<svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M11 7A4 4 0 1 1 9.8 4.1L11.2 5.4M11.2 2.8V5.4H8.6" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const widthHandlesHtml = item.type === 'text'
      ? `<div class="handle-width handle-w" data-action="width" data-side="w" title="Потягніть вбік, щоб змінити ширину блоку"></div>
      <div class="handle-width handle-e" data-action="width" data-side="e" title="Потягніть вбік, щоб змінити ширину блоку"></div>`
      : '';
    const controls = document.createElement('div');
    controls.className = 'transform-controls';
    controls.innerHTML = `
      <div class="handle-rotate-stem"></div>
      <div class="handle-rotate" data-action="rotate" title="Потягніть, щоб повернути">${rotateSvg}</div>
      <div class="handle-resize handle-nw" data-action="resize" data-corner="nw" title="Потягніть за кут, щоб змінити розмір">${resizeSvg}</div>
      <div class="handle-resize handle-ne" data-action="resize" data-corner="ne" title="Потягніть за кут, щоб змінити розмір">${resizeSvg}</div>
      <div class="handle-resize handle-sw" data-action="resize" data-corner="sw" title="Потягніть за кут, щоб змінити розмір">${resizeSvg}</div>
      <div class="handle-resize handle-se" data-action="resize" data-corner="se" title="Потягніть за кут, щоб змінити розмір">${resizeSvg}</div>
      ${widthHandlesHtml}
    `;
    wrapper.appendChild(controls);

    wrapper.addEventListener('pointerdown', (e) => handleItemPointerDown(e, pageId, item, wrapper));
    return wrapper;
  }

  /* ========================================================================
     Drag / Resize / Rotate + Snap Guides
     ======================================================================== */
  const itemTransform = {
    active: false, captured: false, mode: null, corner: null, pointerId: null,
    pageId: null, item: null, el: null, canvasRect: null,
    startX: 0, startY: 0, initX: 0, initY: 0, initW: 0, initH: 0,
    centerX: 0, centerY: 0, startAngle: 0, initRotate: 0,
    initPanX: 0, initPanY: 0, clipW: 1, clipH: 1, initFontSize: 16,
  };

  function handleItemPointerDown(e, pageId, item, el) {
    if (appMode !== 'edit') return;
    const textBox = el.querySelector('.text-item-box');
    if (textBox && textBox.contentEditable === 'true') return;
    e.preventDefault();
    e.stopPropagation();
    if (window.getSelection) window.getSelection().removeAllRanges();

    const wasSameSelected = selectedItemId === item.id;
    setActivePage(pageId);
    selectItem(item.id);

    const canvasEl = el.closest('.page-canvas');
    const rect = canvasEl.getBoundingClientRect();
    const actionEl = e.target.closest ? e.target.closest('[data-action]') : null;
    const action = actionEl ? actionEl.dataset.action : null;
    const clipEl = el.querySelector('.photo-img-clip');
    const clipW = clipEl ? (clipEl.clientWidth || clipEl.getBoundingClientRect().width || 1) : 1;
    const clipH = clipEl ? (clipEl.clientHeight || clipEl.getBoundingClientRect().height || 1) : 1;

    Object.assign(itemTransform, {
      active: true,
      captured: false,
      pointerId: e.pointerId,
      pageId,
      item,
      el,
      canvasRect: rect,
      startX: e.clientX,
      startY: e.clientY,
      initX: item.x,
      initY: item.y,
      initW: item.w,
      initH: item.h,
      initRotate: item.rotate || 0,
      initPanX: item.imgPanX || 0,
      initPanY: item.imgPanY || 0,
      clipW,
      clipH,
      initFontSize: item.fontSize || 16,
    });

    if (action === 'resize') {
      itemTransform.mode = 'resize';
      itemTransform.corner = actionEl.dataset.corner;
    } else if (action === 'width') {
      itemTransform.mode = 'width';
      itemTransform.corner = actionEl.dataset.side;
    } else if (action === 'rotate') {
      itemTransform.mode = 'rotate';
      const itemRect = el.getBoundingClientRect();
      itemTransform.centerX = itemRect.left + itemRect.width / 2;
      itemTransform.centerY = itemRect.top + itemRect.height / 2;
      itemTransform.startAngle = Math.atan2(e.clientY - itemTransform.centerY, e.clientX - itemTransform.centerX) * (180 / Math.PI);
    } else if (item.type === 'photo' && wasSameSelected && activePfbPop === 'scale') {
      itemTransform.mode = 'pan';
    } else {
      itemTransform.mode = 'move';
    }
  }

  window.addEventListener('pointermove', (e) => {
    if (!itemTransform.active || e.pointerId !== itemTransform.pointerId) return;

    const { mode, corner, item, el, canvasRect, startX, startY, initX, initY, initW, initH } = itemTransform;
    if (!itemTransform.captured) {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) < 3) return;
      itemTransform.captured = true;
      try { el.setPointerCapture(e.pointerId); } catch (err) {}
    }

    if (mode === 'pan') {
      const zoom = Math.max(1, Math.min(3, typeof item.imgZoom === 'number' ? item.imgZoom : 1));
      const maxPan = 50 * (zoom - 1);
      if (maxPan > 0) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const rad = -((item.rotate || 0) * Math.PI) / 180;
        const localDx = dx * Math.cos(rad) - dy * Math.sin(rad);
        const localDy = dx * Math.sin(rad) + dy * Math.cos(rad);
        const nextPanX = Math.max(-maxPan, Math.min(maxPan, itemTransform.initPanX + (localDx / itemTransform.clipW) * 100));
        const nextPanY = Math.max(-maxPan, Math.min(maxPan, itemTransform.initPanY + (localDy / itemTransform.clipH) * 100));
        item.imgPanX = Number(nextPanX.toFixed(2));
        item.imgPanY = Number(nextPanY.toFixed(2));
        const frame = el.querySelector('.photo-frame-box');
        const img = frame ? frame.querySelector('img') : null;
        applyPhotoVisualStyle(frame, img, item);
        syncSpillMirrorsForPage(itemTransform.pageId);
      }
      return;
    }

    const dxPct = ((e.clientX - startX) / canvasRect.width) * 100;
    const dyPct = ((e.clientY - startY) / canvasRect.height) * 100;
    const canvasEl = el.closest('.page-canvas');
    const guideV = canvasEl.querySelector('.snap-guide-v');
    const guideH = canvasEl.querySelector('.snap-guide-h');
    const partner = item.type === 'photo' ? getSpreadPartner(itemTransform.pageId) : null;

    if (mode === 'move') {
      const minX = item.type === 'photo' ? (partner && partner.side === 'right' ? -195 : -95) : -15;
      const maxX = item.type === 'photo' ? (partner && partner.side === 'left' ? 195 : 95) : 95;
      const minY = item.type === 'photo' ? -95 : -10;
      let nextX = Math.max(minX, Math.min(maxX, initX + dxPct));
      let nextY = Math.max(minY, Math.min(95, initY + dyPct));

      const cx = nextX + item.w / 2;
      const cy = nextY + item.h / 2;

      if (Math.abs(cx - 50) < 2.2) {
        nextX = 50 - item.w / 2;
        if (guideV) guideV.style.display = 'block';
      } else if (guideV) {
        guideV.style.display = 'none';
      }

      if (Math.abs(cy - 50) < 2.2) {
        nextY = 50 - item.h / 2;
        if (guideH) guideH.style.display = 'block';
      } else if (guideH) {
        guideH.style.display = 'none';
      }

      // Магнітне прилипання до користувацьких напрямних лінійки
      if (rulersEnabled && userGuides.length) {
        const snapTol = 1.6;
        const isOpenSpread = bookWrapper.classList.contains('state-open');
        const faceEl = canvasEl.closest('.face');
        const isLeftFace = faceEl && faceEl.classList.contains('back');
        userGuides.forEach((g) => {
          if (g.axis === 'h') {
            if (Math.abs(nextY - g.pct) < snapTol) nextY = g.pct;
            else if (Math.abs((nextY + item.h / 2) - g.pct) < snapTol) nextY = g.pct - item.h / 2;
            else if (Math.abs((nextY + item.h) - g.pct) < snapTol) nextY = g.pct - item.h;
          } else if (g.axis === 'v') {
            let pagePct = g.pct;
            if (isOpenSpread) {
              if (isLeftFace) pagePct = g.pct * 2;
              else pagePct = (g.pct - 50) * 2;
            }
            if (Math.abs(nextX - pagePct) < snapTol) nextX = pagePct;
            else if (Math.abs((nextX + item.w / 2) - pagePct) < snapTol) nextX = pagePct - item.w / 2;
            else if (Math.abs((nextX + item.w) - pagePct) < snapTol) nextX = pagePct - item.w;
          }
        });
      }

      item.x = Number(nextX.toFixed(2));
      item.y = Number(nextY.toFixed(2));
      el.style.left = `${item.x}%`;
      el.style.top = `${item.y}%`;
    } else if (mode === 'resize') {
      if (item.type === 'text') {
        // Тягнення за кут тексту масштабує сам шрифт, а рамка щільно облягає текст
        const deltaW = corner.includes('e') ? dxPct : -dxPct;
        const deltaH = corner.includes('s') ? dyPct : -dyPct;
        const scaleW = Math.max(0.35, (initW + deltaW) / Math.max(8, initW));
        const scaleH = Math.max(0.35, (initH + deltaH) / Math.max(5, initH));
        const scale = Math.abs(deltaW) >= Math.abs(deltaH) ? scaleW : scaleH;
        const nextFz = Math.max(10, Math.min(120, Math.round(itemTransform.initFontSize * scale)));
        if (nextFz !== item.fontSize) {
          item.fontSize = nextFz;
          const tb = el.querySelector('.text-item-box');
          if (tb) tb.style.fontSize = `${nextFz}px`;
          fitTextItemBox(el, item, itemTransform.pageId);
        }
      } else {
        const maxW = partner ? 220 : 140;
        const maxH = 140;
        let nextX = initX, nextY = initY, nextW = initW, nextH = initH;
        if (corner.includes('e')) nextW = Math.max(10, Math.min(maxW, initW + dxPct));
        if (corner.includes('s')) nextH = Math.max(6, Math.min(maxH, initH + dyPct));
        if (corner.includes('w') && initW - dxPct >= 10) { nextW = Math.min(maxW, initW - dxPct); nextX = initX + (initW - nextW); }
        if (corner.includes('n') && initH - dyPct >= 6) { nextH = Math.min(maxH, initH - dyPct); nextY = initY + (initH - nextH); }

        item.x = Number(nextX.toFixed(2));
        item.y = Number(nextY.toFixed(2));
        item.w = Number(nextW.toFixed(2));
        item.h = Number(nextH.toFixed(2));
        el.style.left = `${item.x}%`;
        el.style.top = `${item.y}%`;
        el.style.width = `${item.w}%`;
        el.style.height = `${item.h}%`;
      }
    } else if (mode === 'width' && item.type === 'text') {
      let nextX = initX;
      let nextW = initW;
      if (corner === 'e') {
        nextW = Math.max(10, Math.min(100 - initX, initW + dxPct));
      } else {
        nextW = Math.max(10, Math.min(initX + initW, initW - dxPct));
        nextX = initX + (initW - nextW);
      }
      item.fixedWidth = true;
      item.x = Number(nextX.toFixed(2));
      item.w = Number(nextW.toFixed(2));
      fitTextItemBox(el, item, itemTransform.pageId);
    } else if (mode === 'rotate') {
      const curAngle = Math.atan2(e.clientY - itemTransform.centerY, e.clientX - itemTransform.centerX) * (180 / Math.PI);
      let nextRotate = Math.round(itemTransform.initRotate + (curAngle - itemTransform.startAngle));
      if (Math.abs(nextRotate % 360) < 4) nextRotate = 0;
      item.rotate = nextRotate;
      el.style.transform = `rotate(${nextRotate}deg)`;
    }

    if (clampItemToSafe(item, itemTransform.pageId, mode === 'resize' ? 'fit' : 'move')) {
      el.style.left = `${item.x}%`;
      el.style.top = `${item.y}%`;
      el.style.width = `${item.w}%`;
      el.style.height = `${item.h}%`;
    }
    if (item.type === 'photo') {
      syncSpillMirrorsForPage(itemTransform.pageId);
      positionPhotoFloatBar();
      syncPhotoFloatValues(item);
    } else if (item.type === 'text') {
      positionTextFloatBar();
      syncTextFloatValues(item);
    }
  });

  function finishItemTransform(e, shouldSave) {
    if (!itemTransform.active || e.pointerId !== itemTransform.pointerId) return;
    bookWrapper.querySelectorAll('.snap-guide-v, .snap-guide-h').forEach((g) => (g.style.display = 'none'));
    const finishedItem = itemTransform.item;
    const finishedPageId = itemTransform.pageId;
    itemTransform.active = false;
    itemTransform.pointerId = null;

    // Якщо фото повністю перенесли на сусідню сторінку розвороту — передаємо його туди
    if (finishedItem && finishedItem.type === 'photo' && !finishedItem.spreadHalf) {
      const partner = getSpreadPartner(finishedPageId);
      if (partner) {
        const fullyOnPartner = partner.side === 'left'
          ? (finishedItem.x >= 99.5)
          : (finishedItem.x + finishedItem.w <= 0.5);
        if (fullyOnPartner) {
          const fromList = albumData[finishedPageId] || [];
          const idx = fromList.findIndex((it) => it.id === finishedItem.id);
          if (idx !== -1) {
            fromList.splice(idx, 1);
            finishedItem.x = Number((finishedItem.x + partner.offset).toFixed(2));
            if (!albumData[partner.partnerId]) albumData[partner.partnerId] = [];
            albumData[partner.partnerId].push(finishedItem);
            setActivePage(partner.partnerId);
            renderPageItems(finishedPageId);
            renderPageItems(partner.partnerId);
            selectItem(finishedItem.id);
          }
        } else {
          syncSpillMirrorsForPage(finishedPageId);
        }
      }
    }
    if (shouldSave) saveAlbumData(true);
  }
  window.addEventListener('pointerup', (e) => finishItemTransform(e, true));
  window.addEventListener('pointercancel', (e) => finishItemTransform(e, false));

  bookWrapper.querySelectorAll('.page-canvas').forEach((canvasEl) => {
    canvasEl.addEventListener('pointerdown', (e) => {
      if (appMode !== 'edit') return;
      if (e.target === canvasEl || (e.target.classList && e.target.classList.contains('page-items-layer'))) {
        setActivePage(canvasEl.dataset.pageId);
        deselectAllItems();
      }
    });
  });

  /* ========================================================================
     Selection & Constructor Actions
     ======================================================================== */
  function selectItem(itemId) {
    const changed = selectedItemId !== itemId;
    selectedItemId = itemId;
    if (changed && activePfbPop === 'scale') {
      activePfbPop = null;
      if (photoFloatBar) {
        photoFloatBar.querySelectorAll('.pfb-pop').forEach((p) => p.classList.add('is-hidden'));
        photoFloatBar.querySelectorAll('[data-pfb-pop]').forEach((b) => b.classList.remove('is-active'));
      }
    }
    bookWrapper.querySelectorAll('.canvas-item').forEach((el) => {
      el.classList.toggle('is-selected', el.dataset.itemId === itemId || el.dataset.mirrorItemId === itemId);
    });
    const selCtx = getSelectedItemContext();
    if (selCtx && selCtx.item.type === 'text') {
      const selEl = bookWrapper.querySelector(`.canvas-item[data-item-id="${itemId}"]`);
      if (selEl) fitTextItemBox(selEl, selCtx.item, selCtx.pageId);
    }
    updateSelectedControlsUI();
    syncCropModeClass();
  }

  function deselectAllItems() {
    selectedItemId = null;
    bookWrapper.querySelectorAll('.canvas-item').forEach((el) => {
      el.classList.remove('is-selected');
      el.classList.remove('is-crop-mode');
    });
    updateSelectedControlsUI();
  }

  function getSelectedItemContext() {
    if (!selectedItemId) return null;
    for (const [pageId, items] of Object.entries(albumData)) {
      const found = items.find((it) => it.id === selectedItemId);
      if (found) return { pageId, item: found };
    }
    return null;
  }

  function updateSelectedControlsUI() {
    const panel = document.getElementById('selected-item-controls');
    const textControls = document.getElementById('text-style-controls');
    const photoControls = document.getElementById('photo-style-controls');
    const ctx = getSelectedItemContext();

    if (!ctx || appMode !== 'edit') {
      panel.classList.add('is-hidden');
      hidePhotoFloatBar();
      hideTextFloatBar();
      return;
    }

    // Both text and photo controls live in floating toolbars directly under the selected element
    panel.classList.add('is-hidden');
    textControls.classList.add('is-hidden');
    photoControls.classList.add('is-hidden');

    if (ctx.item.type === 'text') {
      hidePhotoFloatBar();
      showTextFloatBar(ctx.item);
    } else {
      hideTextFloatBar();
      showPhotoFloatBar(ctx.item);
    }
  }

  function compressImageFile(file, maxDim = 900) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          canvas.getContext('2d').drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = () => resolve(ev.target.result);
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // Toolbar event bindings
  modeViewBtn.addEventListener('click', () => setAppMode('view'));
  modeEditBtn.addEventListener('click', () => setAppMode('edit'));

  const editTextBtn = document.getElementById('edit-text-btn');
  if (editTextBtn) {
    editTextBtn.addEventListener('click', () => {
      const ctx = getSelectedItemContext();
      if (!ctx || ctx.item.type !== 'text') return;
      const el = bookWrapper.querySelector(`.canvas-item[data-item-id="${ctx.item.id}"] .text-item-box`);
      startEditingTextBox(el);
    });
  }

  document.getElementById('add-text-btn').addEventListener('click', () => {
    ensureValidActivePage();
    if (activePageId === 'cover-front' && coverLocked) {
      showToast('Обкладинка фіксована — відкрийте сторінки книги');
      return;
    }
    const newId = 'txt_' + Date.now();
    const isDarkCover = activePageId === 'endpaper-back'
      && ['velour', 'fabric'].includes(bookWrapper.dataset.coverType)
      && ['sage', 'clay', 'graphite'].includes(bookWrapper.dataset.swatch);
    const isDarkPage = activePageId === 'endpaper-back' ? isDarkCover : pageColor === 'black';
    if (!albumData[activePageId]) albumData[activePageId] = [];
    albumData[activePageId].push({
      id: newId, type: 'text', x: 18, y: 42, w: 64, h: 14, rotate: 0, z: 20,
      text: 'Подвійний клік для тексту', fontFamily: 'font-serif-editorial', fontSize: 18,
      color: isDarkPage ? '#f2ece2' : '#2a2623', align: 'center', italic: false,
    });
    selectedItemId = newId;
    renderPageItems(activePageId);
    updateSelectedControlsUI();
    saveAlbumData(true);
    showToast('Текст додано');
  });

  document.getElementById('add-photo-input').addEventListener('change', async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    ensureValidActivePage();
    if (activePageId === 'cover-front' && coverLocked) {
      showToast('Обкладинка фіксована — відкрийте сторінки книги');
      e.target.value = '';
      return;
    }
    if (!albumData[activePageId]) albumData[activePageId] = [];
    for (let i = 0; i < files.length; i++) {
      const dataUrl = await compressImageFile(files[i]);
      const newId = 'ph_' + Date.now() + '_' + i;
      const offset = (i * 5) % 25;
      albumData[activePageId].push({
        id: newId, type: 'photo', x: 18 + offset, y: 18 + offset, w: 54, h: 48, rotate: 0, z: 15 + i, src: dataUrl,
      });
      selectedItemId = newId;
    }
    renderPageItems(activePageId);
    updateSelectedControlsUI();
    saveAlbumData(true);
    showToast(files.length > 1 ? `Додано фото: ${files.length}` : 'Фото додано');
    e.target.value = '';
  });

  document.getElementById('replace-photo-input').addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    const ctx = getSelectedItemContext();
    if (!file || !ctx || ctx.item.type !== 'photo') return;
    ctx.item.src = await compressImageFile(file);
    ctx.item.imgZoom = 1;
    ctx.item.imgPanX = 0;
    ctx.item.imgPanY = 0;
    renderPageItems(ctx.pageId);
    syncPhotoFloatValues(ctx.item);
    saveAlbumData(true);
    showToast('Фото оновлено');
    e.target.value = '';
  });

  document.getElementById('layout-preset-select').addEventListener('change', (e) => {
    const preset = e.target.value;
    e.target.value = '';
    if (!preset) return;
    ensureValidActivePage();
    if (activePageId === 'cover-front' && coverLocked) {
      showToast('Обкладинка фіксована — відкрийте сторінки книги');
      return;
    }
    const existing = albumData[activePageId] || [];
    const fallback = [SAMPLE_PHOTOS.p1, SAMPLE_PHOTOS.p2, SAMPLE_PHOTOS.p3];
    const userPhotos = existing.filter((it) => it.type === 'photo').map((it) => it.src);
    const getSrc = (i) => userPhotos[i] || fallback[i % fallback.length];
    const now = Date.now();
    let nextItems = [];

    if (preset === 'single') {
      nextItems = [{ id: `pr_${now}_1`, type: 'photo', x: 10, y: 10, w: 80, h: 80, rotate: 0, z: 2, src: getSrc(0) }];
    } else if (preset === 'two-vertical') {
      nextItems = [
        { id: `pr_${now}_1`, type: 'photo', x: 10, y: 8, w: 80, h: 40, rotate: 0, z: 2, src: getSrc(0) },
        { id: `pr_${now}_2`, type: 'photo', x: 10, y: 52, w: 80, h: 40, rotate: 0, z: 3, src: getSrc(1) },
      ];
    } else if (preset === 'collage-3') {
      nextItems = [
        { id: `pr_${now}_1`, type: 'photo', x: 7, y: 10, w: 50, h: 78, rotate: 0, z: 2, src: getSrc(0) },
        { id: `pr_${now}_2`, type: 'photo', x: 60, y: 10, w: 33, h: 37, rotate: 0, z: 3, src: getSrc(1) },
        { id: `pr_${now}_3`, type: 'photo', x: 60, y: 51, w: 33, h: 37, rotate: 0, z: 4, src: getSrc(2) },
      ];
    } else if (preset === 'photo-caption') {
      nextItems = [
        { id: `pr_${now}_1`, type: 'photo', x: 10, y: 10, w: 80, h: 56, rotate: 0, z: 2, src: getSrc(0) },
        { id: `pr_${now}_2`, type: 'text', x: 10, y: 70, w: 80, h: 10, rotate: 0, z: 3, text: 'Заголовок моменту', fontFamily: 'font-serif-editorial', fontSize: 19, color: '#2a2623', align: 'center', italic: false },
        { id: `pr_${now}_3`, type: 'text', x: 14, y: 81, w: 72, h: 11, rotate: 0, z: 4, text: 'Додайте теплу історію або дату', fontFamily: 'font-sans-modern', fontSize: 11, color: '#6e675e', align: 'center', italic: false },
      ];
    }

    albumData[activePageId] = nextItems;
    selectedItemId = null;
    renderPageItems(activePageId);
    updateSelectedControlsUI();
    saveAlbumData(true);
    showToast('Шаблон застосовано');
  });

  document.getElementById('font-family-select').addEventListener('change', (e) => {
    const ctx = getSelectedItemContext();
    if (!ctx || ctx.item.type !== 'text') return;
    ctx.item.fontFamily = e.target.value;
    renderPageItems(ctx.pageId);
    saveAlbumData(true);
  });

  document.getElementById('font-dec-btn').addEventListener('click', () => changeFontSize(-2));
  document.getElementById('font-inc-btn').addEventListener('click', () => changeFontSize(2));
  function changeFontSize(delta) {
    const ctx = getSelectedItemContext();
    if (!ctx || ctx.item.type !== 'text') return;
    ctx.item.fontSize = Math.max(10, Math.min(120, (ctx.item.fontSize || 16) + delta));
    document.getElementById('font-size-display').textContent = `${ctx.item.fontSize}px`;
    renderPageItems(ctx.pageId);
    saveAlbumData(true);
  }

  document.querySelectorAll('.tb-color-dot').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ctx = getSelectedItemContext();
      if (!ctx || ctx.item.type !== 'text') return;
      ctx.item.color = btn.dataset.color;
      renderPageItems(ctx.pageId);
      saveAlbumData(true);
    });
  });

  document.getElementById('scale-down-btn').addEventListener('click', () => scaleSelected(0.9));
  document.getElementById('scale-up-btn').addEventListener('click', () => scaleSelected(1.1));
  function scaleSelected(f) {
    const ctx = getSelectedItemContext();
    if (!ctx) return;
    ctx.item.w = Number(Math.max(12, Math.min(96, ctx.item.w * f)).toFixed(2));
    ctx.item.h = Number(Math.max(8, Math.min(96, ctx.item.h * f)).toFixed(2));
    renderPageItems(ctx.pageId);
    saveAlbumData(true);
  }

  document.getElementById('rot-left-btn').addEventListener('click', () => rotateSelected(-5));
  document.getElementById('rot-right-btn').addEventListener('click', () => rotateSelected(5));
  function rotateSelected(deg) {
    const ctx = getSelectedItemContext();
    if (!ctx) return;
    ctx.item.rotate = (ctx.item.rotate || 0) + deg;
    renderPageItems(ctx.pageId);
    saveAlbumData(true);
  }

  document.getElementById('bring-front-btn').addEventListener('click', () => {
    const ctx = getSelectedItemContext();
    if (!ctx) return;
    const maxZ = (albumData[ctx.pageId] || []).reduce((m, it) => Math.max(m, it.z || 2), 2);
    ctx.item.z = maxZ + 1;
    renderPageItems(ctx.pageId);
    saveAlbumData(true);
    showToast('Шар піднято');
  });

  document.getElementById('delete-item-btn').addEventListener('click', deleteSelectedItem);
  function deleteSelectedItem() {
    const ctx = getSelectedItemContext();
    if (!ctx) return;
    albumData[ctx.pageId] = albumData[ctx.pageId].filter((it) => it.id !== ctx.item.id);
    selectedItemId = null;
    renderPageItems(ctx.pageId);
    updateSelectedControlsUI();
    saveAlbumData(true);
    showToast('Елемент видалено');
  }

  document.getElementById('reset-layout-btn').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    if (!resetConfirmPending) {
      resetConfirmPending = true;
      btn.textContent = 'Точно скинути?';
      setTimeout(() => {
        resetConfirmPending = false;
        btn.textContent = 'Скинути';
      }, 3000);
    } else {
      resetConfirmPending = false;
      btn.textContent = 'Скинути';
      localStorage.removeItem(STORAGE_KEY);
      albumData = JSON.parse(JSON.stringify(DEFAULT_ALBUM_DATA));
      selectedItemId = null;
      renderAllPages();
      showToast('Макет скинуто');
    }
  });

  /* ========================================================================
     3D Flipping Engine + Web Audio Paper Rustle
     ======================================================================== */
  function playPaperFlipSound(intensity = 1) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const duration = 0.24;
      const bufferSize = Math.floor(audioCtx.sampleRate * duration);
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const env = Math.sin((i / bufferSize) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env * 0.34 * intensity;
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = noiseBuffer;
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1100, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(420, audioCtx.currentTime + duration);
      filter.Q.value = 1.4;

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.16, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      noise.start();
    } catch (e) {}
  }

  soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundToggle.textContent = soundEnabled ? 'Звук: Увімк' : 'Звук: Вимк';
    if (soundEnabled) playPaperFlipSound(0.6);
  });

  function syncAlbumLayout() {
    const activeLeaves = getActiveLeaves();
    const total = activeLeaves.length;

    bookWrapper.classList.remove('state-open', 'state-closed-back');
    if (currentLeaf > 0 && currentLeaf < total) {
      bookWrapper.classList.add('state-open');
    } else if (currentLeaf === total) {
      bookWrapper.classList.add('state-closed-back');
    }

    activeLeaves.forEach((leaf, idx) => {
      leaf.classList.remove('is-dragging');
      leaf.style.transform = '';
      leaf.querySelectorAll('.fold-shadow').forEach((s) => (s.style.opacity = '0'));

      const isTopLeft = idx === currentLeaf - 1;
      const isTopRight = idx === currentLeaf;
      const isNear = Math.abs(idx - currentLeaf) <= 2;
      leaf.classList.toggle('is-buried', !isTopLeft && !isTopRight);
      leaf.classList.toggle('is-far', !isNear);

      if (idx < currentLeaf) {
        leaf.classList.add('is-flipped');
        leaf.style.zIndex = idx + 1;
      } else {
        leaf.classList.remove('is-flipped');
        leaf.style.zIndex = total - idx + 2;
      }
    });

    progressLabel.textContent = getStepTitle(currentLeaf, total);
    scheduleStrip();
    progressBar.style.width = `${(currentLeaf / total) * 100}%`;

    const atStart = currentLeaf === 0;
    const atEnd = currentLeaf === total;
    arrowPrev.disabled = atStart;
    arrowNext.disabled = atEnd;
    footerPrev.disabled = atStart;
    footerNext.disabled = atEnd;
    if (footerFirst) footerFirst.disabled = atStart;
    if (footerLast) footerLast.disabled = atEnd;

    deselectAllItems();
    ensureValidActivePage();
    if (typeof syncRulersLayout === 'function') requestAnimationFrame(syncRulersLayout);
  }

  /* ---- Physical page-turn animation (rAF-driven, with lift, curl & shading) ---- */
  let flipRaf = 0;
  let flipDone = null;

  function applyLeafPose(leaf, p, dir) {
    const bend = Math.sin(p * Math.PI);
    const angle = -180 * p;
    // lift off the stack + gentle tilt, like a page held by a finger
    leaf.style.transform =
      `translateZ(${(bend * 7).toFixed(2)}px) rotateY(${angle.toFixed(2)}deg) rotateX(${(bend * dir * 1.6).toFixed(2)}deg) skewY(${(bend * dir * -0.9).toFixed(2)}deg)`;
    const shade = (bend * 0.82).toFixed(2);
    leaf.querySelectorAll('.fold-shadow').forEach((sh) => {
      sh.style.transition = 'none';
      sh.style.opacity = shade;
    });
  }

  function cancelFlipAnim() {
    if (flipRaf) cancelAnimationFrame(flipRaf);
    flipRaf = 0;
    const d = flipDone;
    flipDone = null;
    if (d) d();
  }

  function animateLeaf(leaf, from, to, duration) {
    const dir = to > from ? 1 : -1;
    const savedZ = leaf.style.zIndex;
    leaf.classList.add('is-dragging');
    leaf.style.zIndex = 60;
    applyLeafPose(leaf, from, dir);
    const t0 = performance.now();
    // soft start, long gentle landing (easeInOutSine blended with easeOutQuart)
    const ease = (t) => {
      const sine = -(Math.cos(Math.PI * t) - 1) / 2;
      const out = 1 - Math.pow(1 - t, 4);
      return sine * 0.4 + out * 0.6;
    };

    flipDone = () => {
      leaf.style.transform = '';
      leaf.style.zIndex = savedZ;
      leaf.querySelectorAll('.fold-shadow').forEach((sh) => { sh.style.opacity = '0'; sh.style.transition = ''; });
      leaf.classList.remove('is-dragging');
    };

    const step = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      applyLeafPose(leaf, from + (to - from) * ease(t), dir);
      if (t < 1) {
        flipRaf = requestAnimationFrame(step);
      } else {
        flipRaf = 0;
        cancelFlipAnim();
      }
    };
    flipRaf = requestAnimationFrame(step);
  }

  function goToLeaf(target, playSound = true, startProgress = null) {
    const total = getActiveLeaves().length;
    const clamped = Math.max(0, Math.min(total, target));
    cancelFlipAnim();

    const prev = currentLeaf;
    if (clamped !== currentLeaf) {
      currentLeaf = clamped;
      if (playSound) playPaperFlipSound(1);
      if (navigator.vibrate) {
        try { navigator.vibrate(8); } catch (e) {}
      }
    }
    syncAlbumLayout();

    if (Math.abs(clamped - prev) === 1) {
      const forward = clamped > prev;
      const leaf = getActiveLeaves()[forward ? prev : clamped];
      if (leaf) {
        const from = startProgress != null ? startProgress : (forward ? 0 : 1);
        const to = forward ? 1 : 0;
        const remaining = Math.abs(to - from);
        const duration = Math.max(420, 1050 * Math.pow(remaining, 0.8));
        animateLeaf(leaf, from, to, duration);
      }
    }
  }

  arrowPrev.addEventListener('click', () => goToLeaf(currentLeaf - 1));
  arrowNext.addEventListener('click', () => goToLeaf(currentLeaf + 1));
  footerPrev.addEventListener('click', () => goToLeaf(currentLeaf - 1));
  footerNext.addEventListener('click', () => goToLeaf(currentLeaf + 1));
  if (footerFirst) footerFirst.addEventListener('click', () => goToLeaf(0));
  if (footerLast) footerLast.addEventListener('click', () => goToLeaf(getActiveLeaves().length));
  if (progressTrack) {
    progressTrack.addEventListener('click', (e) => {
      const rect = progressTrack.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const total = getActiveLeaves().length;
      goToLeaf(Math.round(ratio * total));
    });
  }

  // Real-time drag page turning
  const dragState = {
    active: false, pointerId: null, startX: 0, startY: 0, startTime: 0,
    direction: null, targetLeafIndex: -1, progress: 0, hasMoved: false,
  };

  stage.addEventListener('touchstart', (e) => {
    if (appMode === 'view' && !e.target.closest('button') && !e.target.closest('label')) {
      e.preventDefault();
    }
  }, { passive: false });

  stage.addEventListener('touchmove', (e) => {
    if (appMode === 'view') e.preventDefault();
  }, { passive: false });

  stage.addEventListener('pointerdown', (e) => {
    if (appMode !== 'view') return;
    if (e.target.closest('button') || e.target.closest('label')) return;

    const activeLeaves = getActiveLeaves();
    const total = activeLeaves.length;
    const rect = stage.getBoundingClientRect();
    const isLeftHalf = (e.clientX - rect.left) < rect.width * 0.44;

    if (currentLeaf === 0) {
      dragState.direction = 'forward';
      dragState.targetLeafIndex = 0;
      dragState.progress = 0;
    } else if (isLeftHalf && currentLeaf > 0) {
      dragState.direction = 'backward';
      dragState.targetLeafIndex = currentLeaf - 1;
      dragState.progress = 1;
    } else if (currentLeaf < total) {
      dragState.direction = 'forward';
      dragState.targetLeafIndex = currentLeaf;
      dragState.progress = 0;
    } else if (currentLeaf === total) {
      dragState.direction = 'backward';
      dragState.targetLeafIndex = total - 1;
      dragState.progress = 1;
    } else {
      return;
    }

    dragState.active = true;
    dragState.pointerId = e.pointerId;
    dragState.startX = e.clientX;
    dragState.startY = e.clientY;
    dragState.startTime = performance.now();
    dragState.hasMoved = false;

    stage.setPointerCapture(e.pointerId);
    const leaf = activeLeaves[dragState.targetLeafIndex];
    if (leaf) {
      leaf.classList.add('is-dragging');
      leaf.style.zIndex = 60;
    }
  });

  stage.addEventListener('pointermove', (e) => {
    if (!dragState.active || e.pointerId !== dragState.pointerId) return;
    const deltaX = e.clientX - dragState.startX;
    const deltaY = e.clientY - dragState.startY;

    if (!dragState.hasMoved && Math.abs(deltaY) > Math.abs(deltaX) * 1.3 && Math.abs(deltaY) > 10) {
      cancelDrag();
      return;
    }
    if (Math.abs(deltaX) > 4) dragState.hasMoved = true;

    const pageWidth = bookWrapper.offsetWidth || 300;
    const dragSpan = pageWidth * 1.15;
    const newProgress = dragState.direction === 'forward'
      ? Math.max(0, Math.min(1, -deltaX / dragSpan))
      : Math.max(0, Math.min(1, 1 - deltaX / dragSpan));

    dragState.progress = newProgress;
    const activeLeaves = getActiveLeaves();
    const leaf = activeLeaves[dragState.targetLeafIndex];
    if (leaf) {
      applyLeafPose(leaf, newProgress, dragState.direction === 'forward' ? 1 : -1);
    }
  });

  stage.addEventListener('pointerup', (e) => {
    if (!dragState.active || e.pointerId !== dragState.pointerId) return;
    const elapsed = performance.now() - dragState.startTime;
    const deltaX = e.clientX - dragState.startX;
    const velocity = Math.abs(deltaX) / Math.max(elapsed, 1);
    const isTap = !dragState.hasMoved && elapsed < 260;
    const isQuickFlick = velocity > 0.45 && Math.abs(deltaX) > 24;

    if (isTap) {
      dragState.direction === 'forward' ? goToLeaf(currentLeaf + 1, true, 0) : goToLeaf(currentLeaf - 1, true, 1);
    } else if (dragState.direction === 'forward') {
      (dragState.progress > 0.3 || (isQuickFlick && deltaX < 0)) ? goToLeaf(currentLeaf + 1, true, dragState.progress) : syncAlbumLayout();
    } else {
      (dragState.progress < 0.7 || (isQuickFlick && deltaX > 0)) ? goToLeaf(currentLeaf - 1, true, dragState.progress) : syncAlbumLayout();
    }

    dragState.active = false;
    dragState.pointerId = null;
    dragState.hasMoved = false;
  });

  stage.addEventListener('pointercancel', (e) => {
    if (!dragState.active || e.pointerId !== dragState.pointerId) return;
    cancelDrag();
  });

  function cancelDrag() {
    syncAlbumLayout();
    dragState.active = false;
    dragState.pointerId = null;
    dragState.hasMoved = false;
  }

  // Delete key in editor mode + arrow keys only when Frame 07 is active
  document.addEventListener('keydown', (e) => {
    const editorFrame = document.getElementById('frameEditor');
    if (!editorFrame || !editorFrame.classList.contains('is-active')) return;
    if (document.activeElement && (document.activeElement.isContentEditable || document.activeElement.tagName === 'INPUT')) return;

    if (e.key === 'ArrowRight') goToLeaf(currentLeaf + 1);
    if (e.key === 'ArrowLeft') goToLeaf(currentLeaf - 1);
    if ((e.key === 'Delete' || e.key === 'Backspace') && appMode === 'edit' && selectedItemId) {
      e.preventDefault();
      deleteSelectedItem();
    }
  });

  /* Init is executed at the bottom of the IIFE after all modules are declared */

  /* ========================================================================
     Редактор розвороту: безпечні поля, бібліотека фото, шаблони розвороту,
     стрічка мініатюр розворотів
     ======================================================================== */
  var currentDimCm = null;
  var stripQueued = false;
  var photoLibrary = []; // у межах сесії (щоб не забивати localStorage)
  const BOOK_DIM_CM = {
    '20x20': [20, 20], '20x26': [20, 26], '20x30': [20, 30],
    '30x20': [30, 20], '26x26': [26, 26], '30x30': [30, 30],
  };
  const SAFE_CM = 0;

  function updateGeometryVars(sizeKey) {
    const key = (sizeKey || 'size-20x20').replace('size-', '');
    const d = BOOK_DIM_CM[key] || [20, 20];
    currentDimCm = d;
    bookWrapper.style.setProperty('--safe-x', `${(SAFE_CM / d[0]) * 100}%`);
    bookWrapper.style.setProperty('--safe-y', `${(SAFE_CM / d[1]) * 100}%`);
    const strip = document.getElementById('spread-strip');
    if (strip) strip.style.setProperty('--page-ar', `${d[0]} / ${d[1]}`);
  }

  function isEditablePageId(id) {
    return !!id && (id === 'cover-back' || /^page-\d+$/.test(id));
  }

  /* Тримає елемент у межах сторінки (без полів, SAFE_CM = 0).
     mode 'move' — зсуває (і лише за потреби зменшує); 'fit' — обрізає край, що тягнуть.
     Повертає true, якщо щось змінилось. Обкладинка не обмежується. */
  function clampItemToSafe(item, pageId, mode) {
    if (!currentDimCm || !item || pageId === 'cover-front' || pageId === 'endpaper-back') return false;
    const W = currentDimCm[0], H = currentDimCm[1];
    const sx = (SAFE_CM / W) * 100, sy = (SAFE_CM / H) * 100;
    const before = [item.x, item.y, item.w, item.h].join();
    const round = (v) => Number(v.toFixed(2));

    // Фото може вільно виходити за край сторінки — обрізається візуально по краю (.page-items-layer clip-path).
    // Тримаємо лише мінімальне перекриття, щоб фото не можна було загубити за межами сторінки.
    if (item.type === 'photo') {
      const partner = !item.spreadHalf ? getSpreadPartner(pageId) : null;
      item.w = round(Math.max(8, Math.min(partner ? 220 : 140, item.w)));
      item.h = round(Math.max(6, Math.min(140, item.h)));
      const minVis = 10;
      const leftBound = partner && partner.side === 'right' ? -100 : 0;
      const rightBound = partner && partner.side === 'left' ? 200 : 100;
      const minX = leftBound + sx + minVis - item.w;
      const maxX = rightBound - sx - minVis;
      const minY = sy + minVis - item.h;
      const maxY = (100 - sy) - minVis;
      item.x = round(Math.max(minX, Math.min(maxX, item.x)));
      item.y = round(Math.max(minY, Math.min(maxY, item.y)));
      return [item.x, item.y, item.w, item.h].join() !== before;
    }

    const rot = (((item.rotate || 0) % 180) + 180) % 180;
    if (rot === 0) {
      if (mode === 'fit') {
        const l = Math.max(item.x, sx), r = Math.min(item.x + item.w, 100 - sx);
        const t = Math.max(item.y, sy), b = Math.min(item.y + item.h, 100 - sy);
        if (r - l >= 4 && b - t >= 4) {
          item.x = round(l); item.w = round(r - l); item.y = round(t); item.h = round(b - t);
          return [item.x, item.y, item.w, item.h].join() !== before;
        }
      }
      item.w = round(Math.min(item.w, 100 - 2 * sx));
      item.h = round(Math.min(item.h, 100 - 2 * sy));
      item.x = round(Math.max(sx, Math.min(100 - sx - item.w, item.x)));
      item.y = round(Math.max(sy, Math.min(100 - sy - item.h, item.y)));
    } else {
      const th = (item.rotate * Math.PI) / 180;
      const c = Math.abs(Math.cos(th)), s = Math.abs(Math.sin(th));
      let w = (item.w / 100) * W, h = (item.h / 100) * H;
      let bw = w * c + h * s, bh = w * s + h * c;
      const k = Math.min(1, (W - 2 * SAFE_CM) / bw, (H - 2 * SAFE_CM) / bh);
      if (k < 1) { w *= k; h *= k; bw *= k; bh *= k; }
      let cx = ((item.x + item.w / 2) / 100) * W, cy = ((item.y + item.h / 2) / 100) * H;
      cx = Math.max(SAFE_CM + bw / 2, Math.min(W - SAFE_CM - bw / 2, cx));
      cy = Math.max(SAFE_CM + bh / 2, Math.min(H - SAFE_CM - bh / 2, cy));
      item.w = round((w / W) * 100); item.h = round((h / H) * 100);
      item.x = round((cx / W) * 100 - item.w / 2); item.y = round((cy / H) * 100 - item.h / 2);
    }
    return [item.x, item.y, item.w, item.h].join() !== before;
  }

  function getSpreadIds(leafState = currentLeaf) {
    const leaves = getActiveLeaves();
    const l = leaves[leafState - 1] && leaves[leafState - 1].querySelector('.face.back .page-canvas');
    const r = leaves[leafState] && leaves[leafState].querySelector('.face.front .page-canvas');
    return { left: l ? l.dataset.pageId : null, right: r ? r.dataset.pageId : null };
  }

  function scheduleStrip() {
    if (stripQueued) return;
    stripQueued = true;
    requestAnimationFrame(() => { stripQueued = false; renderSpreadStrip(); });
  }

  function miniPageHTML(pageId) {
    if (!pageId) return '<div class="mini-page is-empty"></div>';
    const items = albumData[pageId] || [];
    const inner = items.map((it) => {
      const pos = `left:${it.x}%;top:${it.y}%;width:${it.w}%;height:${it.h}%;transform:rotate(${it.rotate || 0}deg);`;
      if (it.type === 'photo') {
        const safe = String(it.src || '').replace(/"/g, '');
        return `<span class="mini-item mini-photo" style="${pos}background-image:url('${safe}')"></span>`;
      }
      return `<span class="mini-item mini-text" style="${pos}"></span>`;
    }).join('');
    return `<div class="mini-page" data-mini-page="${pageId}">${inner}</div>`;
  }

  function renderSpreadStrip() {
    const strip = document.getElementById('spread-strip');
    if (!strip) return;
    const total = getActiveLeaves().length;
    let html = '';
    for (let s = 0; s <= total; s++) {
      const ids = getSpreadIds(s);
      const label = s === 0 ? 'Обкл.' : (s === total ? 'Зад.' : String(s));
      let left = ids.left, right = ids.right;
      if (s === 0) { left = null; right = 'cover-front'; }
      if (s === total) { right = null; }
      html += `<button type="button" class="spread-thumb${s === currentLeaf ? ' is-active' : ''}" data-leaf="${s}" title="${getStepTitle(s, total)}">`
        + `<span class="spread-thumb-body">${miniPageHTML(left)}${miniPageHTML(right)}</span><em>${label}</em></button>`;
    }
    strip.innerHTML = html;
    const act = strip.querySelector('.is-active');
    if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest', inline: 'center' });

    const railSpreads = document.getElementById('rail-spread-list');
    if (railSpreads) {
      railSpreads.innerHTML = html;
    }
    const mobSpreads = document.getElementById('mob-spread-list');
    if (mobSpreads) {
      mobSpreads.innerHTML = html;
    }
  }

  (function bindSpreadStrip() {
    const strip = document.getElementById('spread-strip');
    if (strip) {
      strip.addEventListener('click', (e) => {
        const b = e.target.closest('.spread-thumb');
        if (b) goToLeaf(parseInt(b.dataset.leaf, 10));
      });
    }
    const railSpreads = document.getElementById('rail-spread-list');
    if (railSpreads) {
      railSpreads.addEventListener('click', (e) => {
        const b = e.target.closest('.spread-thumb');
        if (b) goToLeaf(parseInt(b.dataset.leaf, 10));
      });
    }
  })();

  /* ---- Бібліотека фото (відмітка використаних + сортування) ---- */
  let photoSortMode = 'name-asc'; // name-asc | name-desc | date-asc | unused-first | added
  let hideUsedPhotos = false;
  let libOrderSeq = 0;

  function getUsedPhotoCounts() {
    const counts = new Map();
    Object.values(albumData).forEach((items) => {
      if (!Array.isArray(items)) return;
      items.forEach((it) => {
        if (it && it.type === 'photo' && it.src) {
          counts.set(it.src, (counts.get(it.src) || 0) + 1);
        }
      });
    });
    return counts;
  }

  function getSortedFilteredPhotos(usedCounts) {
    let list = photoLibrary.slice();
    const cmpName = (a, b) => (a.name || '').localeCompare(b.name || '', undefined, { numeric: true, sensitivity: 'base' });
    if (photoSortMode === 'name-asc') {
      list.sort((a, b) => cmpName(a, b) || (a.addedAt - b.addedAt));
    } else if (photoSortMode === 'name-desc') {
      list.sort((a, b) => cmpName(b, a) || (b.addedAt - a.addedAt));
    } else if (photoSortMode === 'date-asc') {
      list.sort((a, b) => ((a.lastModified || 0) - (b.lastModified || 0)) || cmpName(a, b));
    } else if (photoSortMode === 'unused-first') {
      list.sort((a, b) => {
        const ua = (usedCounts.get(a.src) || 0) > 0 ? 1 : 0;
        const ub = (usedCounts.get(b.src) || 0) > 0 ? 1 : 0;
        if (ua !== ub) return ua - ub;
        return cmpName(a, b);
      });
    } else {
      list.sort((a, b) => a.addedAt - b.addedAt);
    }
    if (hideUsedPhotos) {
      list = list.filter((p) => (usedCounts.get(p.src) || 0) === 0);
    }
    return list;
  }

  function syncPhotoFilterControls(usedCounts) {
    const total = photoLibrary.length;
    const usedTotal = photoLibrary.filter((p) => (usedCounts.get(p.src) || 0) > 0).length;
    const unusedTotal = total - usedTotal;

    document.querySelectorAll('.photo-sort-select').forEach((sel) => {
      if (sel.value !== photoSortMode) sel.value = photoSortMode;
    });
    document.querySelectorAll('[data-hide-used-toggle]').forEach((btn) => {
      btn.classList.toggle('is-active', hideUsedPhotos);
      btn.setAttribute('aria-pressed', hideUsedPhotos ? 'true' : 'false');
      btn.textContent = total > 0
        ? (hideUsedPhotos ? `Нові (${unusedTotal}/${total})` : `Лише нові (${unusedTotal})`)
        : 'Лише нові';
    });
  }

  function fillPhotoListEl(list, emptyText, items, usedCounts) {
    if (!list) return;
    if (!photoLibrary.length) {
      list.innerHTML = `<span class="tray-empty">${emptyText}</span>`;
      return;
    }
    if (!items.length && hideUsedPhotos) {
      list.innerHTML = '<span class="tray-empty">Усі завантажені фото вже використані в альбомі ✓</span>';
      return;
    }
    list.innerHTML = '';
    items.forEach((p) => {
      const usedCount = usedCounts.get(p.src) || 0;
      const d = document.createElement('div');
      d.className = 'tray-photo' + (usedCount > 0 ? ' is-used' : '');
      d.draggable = true;
      d.dataset.libId = p.id;
      const nameLabel = p.name ? `${p.name} · ` : '';
      d.title = usedCount > 0
        ? `${nameLabel}Використано в макеті (${usedCount}×)`
        : `${nameLabel}Натисніть, щоб додати · або перетягніть на сторінку`;
      const img = document.createElement('img'); img.src = p.src; img.alt = p.name || ''; img.draggable = false;
      const del = document.createElement('button'); del.type = 'button'; del.className = 'tray-del'; del.textContent = '×'; del.title = 'Прибрати з бібліотеки';
      d.appendChild(img);
      if (usedCount > 0) {
        const badge = document.createElement('span');
        badge.className = 'tray-used-badge';
        badge.textContent = usedCount > 1 ? `✓ ${usedCount}` : '✓';
        badge.title = `Використано в макеті (${usedCount}×)`;
        d.appendChild(badge);
      }
      d.appendChild(del);
      list.appendChild(d);
    });
  }

  function renderPhotoTray() {
    const usedCounts = getUsedPhotoCounts();
    const items = getSortedFilteredPhotos(usedCounts);
    syncPhotoFilterControls(usedCounts);
    fillPhotoListEl(
      document.getElementById('photo-tray-list'),
      'Завантажте фото, потім перетягніть їх на сторінку або натисніть на фото, щоб додати',
      items,
      usedCounts
    );
    fillPhotoListEl(
      document.getElementById('rail-photo-list'),
      'Завантажте фото та перетягніть прямо на сторінку',
      items,
      usedCounts
    );
    fillPhotoListEl(
      document.getElementById('mob-photo-list'),
      'Завантажте фото та натисніть на нього, щоб додати на сторінку',
      items,
      usedCounts
    );
  }

  function addToLibrary(src, fileMeta = null) {
    const p = {
      id: 'lib_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      src,
      name: (fileMeta && fileMeta.name) || '',
      lastModified: (fileMeta && fileMeta.lastModified) || Date.now(),
      addedAt: ++libOrderSeq,
    };
    photoLibrary.push(p);
    return p;
  }

  document.querySelectorAll('.photo-sort-select').forEach((sel) => {
    sel.addEventListener('change', (e) => {
      photoSortMode = e.target.value || 'name-asc';
      renderPhotoTray();
    });
  });
  document.querySelectorAll('[data-hide-used-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      hideUsedPhotos = !hideUsedPhotos;
      renderPhotoTray();
    });
  });

  function pageLockedMsg(pageId) {
    if (pageId === 'cover-front' && coverLocked) { showToast('Обкладинка фіксована — відкрийте сторінки книги'); return true; }
    return false;
  }

  function placePhoto(pageId, src, at) {
    if (pageLockedMsg(pageId)) return;
    if (!albumData[pageId]) albumData[pageId] = [];
    const w = 54, h = 48;
    let x = 18, y = 18;
    if (at) { x = Math.max(0, Math.min(100 - w, at.x - w / 2)); y = Math.max(0, Math.min(100 - h, at.y - h / 2)); }
    const id = 'ph_' + Date.now();
    albumData[pageId].push({ id, type: 'photo', x, y, w, h, rotate: 0, z: 15 + albumData[pageId].length, src });
    selectedItemId = id;
    renderPageItems(pageId);
    updateSelectedControlsUI();
    saveAlbumData(true);
  }

  const trayInput = document.getElementById('tray-photo-input');
  if (trayInput) {
    trayInput.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      for (const f of files) addToLibrary(await compressImageFile(f), f);
      renderPhotoTray();
      if (files.length) showToast(`У бібліотеці: ${photoLibrary.length}`);
      e.target.value = '';
    });
  }

  const trayList = document.getElementById('photo-tray-list');
  if (trayList) {
    trayList.addEventListener('click', (e) => {
      const d = e.target.closest('.tray-photo'); if (!d) return;
      const p = photoLibrary.find((x) => x.id === d.dataset.libId); if (!p) return;
      if (e.target.closest('.tray-del')) {
        photoLibrary = photoLibrary.filter((x) => x.id !== p.id); renderPhotoTray(); return;
      }
      const sel = getSelectedItemContext();
      if (sel && sel.item.type === 'photo') {
        sel.item.src = p.src; sel.item.imgZoom = 1; sel.item.imgPanX = 0; sel.item.imgPanY = 0;
        renderPageItems(sel.pageId); syncPhotoFloatValues(sel.item); saveAlbumData(true); return;
      }
      ensureValidActivePage();
      placePhoto(activePageId, p.src);
    });
    trayList.addEventListener('dragstart', (e) => {
      const d = e.target.closest('.tray-photo'); if (!d) return;
      e.dataTransfer.setData('text/plain', 'tp-lib:' + d.dataset.libId);
      e.dataTransfer.effectAllowed = 'copy';
    });
  }

  // Також фото, додані кнопкою «+ Фото», потрапляють у бібліотеку
  const addPhotoInput = document.getElementById('add-photo-input');
  if (addPhotoInput) {
    addPhotoInput.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      for (const f of files) addToLibrary(await compressImageFile(f), f);
      renderPhotoTray();
    }, true);
  }

  stage.addEventListener('dragover', (e) => {
    if (appMode !== 'edit') return;
    if (e.target.closest && e.target.closest('.page-canvas')) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; }
  });
  stage.addEventListener('drop', (e) => {
    if (appMode !== 'edit') return;
    const data = e.dataTransfer.getData('text/plain') || '';
    if (!data.startsWith('tp-lib:')) return;
    const canvasEl = e.target.closest && e.target.closest('.page-canvas');
    if (!canvasEl) return;
    e.preventDefault();
    const p = photoLibrary.find((x) => x.id === data.slice(7)); if (!p) return;
    const pageId = canvasEl.dataset.pageId;
    const itemEl = e.target.closest('.canvas-item');
    if (itemEl) {
      const it = (albumData[pageId] || []).find((x) => x.id === itemEl.dataset.itemId);
      if (it && it.type === 'photo') {
        it.src = p.src; it.imgZoom = 1; it.imgPanX = 0; it.imgPanY = 0;
        renderPageItems(pageId); syncPhotoFloatValues(it); saveAlbumData(true); return;
      }
    }
    const r = canvasEl.getBoundingClientRect();
    setActivePage(pageId);
    placePhoto(pageId, p.src, { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  });

  /* ---- 24 колажі для сторінки (1–5 фото) ---- */
  const PAGE_COLLAGES = [
    // 1 фото (2 варіанти)
    { id: 'p1_full',  group: '1', label: 'На всю стор.', rects: [[0, 0, 100, 100]] },
    { id: 'p1_frame', group: '1', label: 'По центру',    rects: [[18, 18, 64, 64]] },

    // 2 фото (4 варіанти)
    { id: 'p2_cols',     group: '2', label: '2 верт.',     rects: [[0, 0, 49, 100], [51, 0, 49, 100]] },
    { id: 'p2_rows',     group: '2', label: '2 гориз.',    rects: [[0, 0, 100, 49], [0, 51, 100, 49]] },
    { id: 'p2_stagger',  group: '2', label: 'Зміщення',    rects: [[4, 4, 68, 44], [28, 52, 68, 44]] },
    { id: 'p2_cols_pad', group: '2', label: 'З полями',    rects: [[4, 15, 45, 70], [51, 15, 45, 70]] },

    // 3 фото (7 варіантів)
    { id: 'p3_strip',          group: '3', label: 'Смуга 3',      rects: [[0, 26, 32, 48], [34, 26, 32, 48], [68, 26, 32, 48]] },
    { id: 'p3_2top_1bot',      group: '3', label: '2 + 1 низ',    rects: [[0, 0, 49, 49], [51, 0, 49, 49], [0, 51, 100, 49]] },
    { id: 'p3_stagger',        group: '3', label: 'Каскад 3',     rects: [[3, 3, 41, 45], [56, 13, 41, 45], [14, 52, 41, 45]] },
    { id: 'p3_1top_2bot',      group: '3', label: '1 верх + 2',   rects: [[0, 0, 100, 49], [0, 51, 49, 49], [51, 51, 49, 49]] },
    { id: 'p3_1left_2right',   group: '3', label: '1 зліва + 2',  rects: [[0, 0, 49, 100], [51, 0, 49, 49], [51, 51, 49, 49]] },
    { id: 'p3_wideleft_2right',group: '3', label: 'Широке + 2',   rects: [[0, 0, 66, 100], [68, 0, 32, 32], [68, 34, 32, 66]] },
    { id: 'p3_asymtop_1bot',   group: '3', label: 'Асим. + низ',  rects: [[0, 0, 32, 66], [34, 0, 66, 66], [0, 68, 100, 32]] },

    // 4 фото (7 варіантів)
    { id: 'p4_grid',         group: '4', label: 'Сітка 2×2',    rects: [[0, 0, 49, 49], [51, 0, 49, 49], [0, 51, 49, 49], [51, 51, 49, 49]] },
    { id: 'p4_1top_3bot',    group: '4', label: '1 верх + 3',   rects: [[0, 0, 100, 66], [0, 68, 32, 32], [34, 68, 32, 32], [68, 68, 32, 32]] },
    { id: 'p4_1left_3right', group: '4', label: '1 зліва + 3',  rects: [[0, 0, 66, 100], [68, 0, 32, 32], [68, 34, 32, 32], [68, 68, 32, 32]] },
    { id: 'p4_asym_2x2',     group: '4', label: 'Асим. 2×2',    rects: [[0, 0, 66, 49], [68, 0, 32, 49], [0, 51, 66, 49], [68, 51, 32, 49]] },
    { id: 'p4_grid_pad',     group: '4', label: '2×2 з полями', rects: [[0, 16, 49, 33], [51, 16, 49, 33], [0, 51, 49, 33], [51, 51, 49, 33]] },
    { id: 'p4_banner_split', group: '4', label: 'Банер + 3',    rects: [[0, 0, 100, 41], [0, 43, 49, 57], [51, 43, 49, 27.5], [51, 72.5, 49, 27.5]] },
    { id: 'p4_checker_pad',  group: '4', label: 'Шахматка',     rects: [[6, 6, 36, 43], [44, 6, 50, 43], [6, 51, 50, 43], [58, 51, 36, 43]] },

    // 5 фото (4 варіанти)
    { id: 'p5_1left_4right',  group: '5', label: '1 зліва + 4',   rects: [[0, 0, 32, 100], [34, 0, 32, 49], [68, 0, 32, 49], [34, 51, 32, 49], [68, 51, 32, 49]] },
    { id: 'p5_1left_4strips', group: '5', label: '1 + 4 смужки',  rects: [[0, 0, 49, 100], [51, 0, 49, 23.5], [51, 25.5, 49, 23.5], [51, 51, 49, 23.5], [51, 76.5, 49, 23.5]] },
    { id: 'p5_1top_4bot',     group: '5', label: '1 верх + 4',    rects: [[0, 0, 100, 32], [0, 34, 49, 32], [51, 34, 49, 32], [0, 68, 49, 32], [51, 68, 49, 32]] },
    { id: 'p5_2top_3bot',     group: '5', label: '2 верх + 3',    rects: [[0, 0, 49, 49], [51, 0, 49, 49], [0, 51, 32, 49], [34, 51, 32, 49], [68, 51, 32, 49]] },
  ];

  function applyPageCollage(collageId) {
    const col = PAGE_COLLAGES.find((c) => c.id === collageId);
    if (!col) return false;
    ensureValidActivePage();
    if (pageLockedMsg(activePageId)) return true;

    const isCover = activePageId === 'cover-front' || activePageId === 'endpaper-back';
    const sx = !isCover && currentDimCm ? (SAFE_CM / currentDimCm[0]) * 100 : 0;
    const sy = !isCover && currentDimCm ? (SAFE_CM / currentDimCm[1]) * 100 : 0;
    const usableW = 100 - 2 * sx;
    const usableH = 100 - 2 * sy;

    const existing = albumData[activePageId] || [];
    const fallback = [SAMPLE_PHOTOS.p1, SAMPLE_PHOTOS.p2, SAMPLE_PHOTOS.p3];
    const userPhotos = existing.filter((it) => it.type === 'photo').map((it) => it.src);
    const getSrc = (i) => userPhotos[i] || fallback[i % fallback.length];
    const now = Date.now();

    albumData[activePageId] = col.rects.map(([rx, ry, rw, rh], i) => ({
      id: `col_${now}_${i}`,
      type: 'photo',
      x: Number((sx + (rx / 100) * usableW).toFixed(2)),
      y: Number((sy + (ry / 100) * usableH).toFixed(2)),
      w: Number(((rw / 100) * usableW).toFixed(2)),
      h: Number(((rh / 100) * usableH).toFixed(2)),
      rotate: 0,
      z: 2 + i,
      borderWidth: 0,
      borderRadius: 0,
      src: getSrc(i),
    }));

    deselectAllItems();
    renderPageItems(activePageId);
    updateSelectedControlsUI();
    saveAlbumData(true);
    showToast(`Колаж «${col.label}» застосовано`);
    return true;
  }

  function collageThumbSVG(rects) {
    const boxes = rects
      .map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#cfc3b0"/>`)
      .join('');
    return `<svg class="tpl-svg" viewBox="0 0 100 100" aria-hidden="true">${boxes}</svg>`;
  }

  function spreadThumbSVG(tpl) {
    const drawSide = (rects, ox, isText) => {
      if (isText) {
        return `<rect x="${ox + 16}" y="38" width="68" height="7" rx="2" fill="#8b7f70"/><rect x="${ox + 26}" y="53" width="48" height="5" rx="2" fill="#b4a796"/>`;
      }
      return (rects || [])
        .map(([x, y, w, h]) => `<rect x="${ox + x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#cfc3b0"/>`)
        .join('');
    };
    return `<svg class="tpl-svg tpl-svg-spread" viewBox="0 0 206 100" aria-hidden="true">`
      + `<rect x="0" y="0" width="100" height="100" fill="#ffffff"/>`
      + `<rect x="106" y="0" width="100" height="100" fill="#ffffff"/>`
      + `<line x1="103" y1="4" x2="103" y2="96" stroke="#c8bead" stroke-width="2"/>`
      + drawSide(tpl.l, 0, false)
      + drawSide(tpl.r, 106, !!tpl.text)
      + `</svg>`;
  }

  /* ---- Шаблони на весь розворот ---- */
  const SPREAD_TEMPLATES = {
    'sp-pano': { l: [[0, 0, 100, 100]], r: [[0, 0, 100, 100]], pano: true },
    'sp-2': { l: [[8, 8, 84, 84]], r: [[8, 8, 84, 84]] },
    'sp-3': { l: [[8, 8, 84, 84]], r: [[8, 8, 84, 40], [8, 52, 84, 40]] },
    'sp-4': { l: [[8, 8, 84, 40], [8, 52, 84, 40]], r: [[8, 8, 84, 40], [8, 52, 84, 40]] },
    'sp-5': { l: [[8, 8, 84, 40], [8, 52, 84, 40]], r: [[8, 8, 84, 50], [8, 62, 40, 30], [52, 62, 40, 30]] },
    'sp-6': { l: [[8, 8, 84, 38], [8, 50, 40, 42], [52, 50, 40, 42]], r: [[8, 8, 84, 38], [8, 50, 40, 42], [52, 50, 40, 42]] },
    'sp-text': { l: [[8, 8, 84, 84]], r: [], text: true },
  };

  function applySpreadTemplate(key) {
    const tpl = SPREAD_TEMPLATES[key]; if (!tpl) return false;
    const ids = getSpreadIds();
    const sides = [];
    if (isEditablePageId(ids.left)) sides.push({ id: ids.left, rects: tpl.l });
    if (isEditablePageId(ids.right)) sides.push({ id: ids.right, rects: tpl.r });
    if (!sides.length) { showToast('Відкрийте розворот зі сторінками'); return true; }

    const used = [];
    sides.forEach((s) => (albumData[s.id] || []).forEach((it) => { if (it.type === 'photo') used.push(it.src); }));
    const pool = used.slice();
    photoLibrary.forEach((p) => { if (!pool.includes(p.src)) pool.push(p.src); });
    const fallback = [SAMPLE_PHOTOS.p1, SAMPLE_PHOTOS.p2, SAMPLE_PHOTOS.p3];

    if (tpl.pano) {
      if (!isEditablePageId(ids.left) || !isEditablePageId(ids.right)) {
        showToast('Відкрийте розворот із двома сторінками');
        return true;
      }
      const sx = currentDimCm ? Number(((SAFE_CM / currentDimCm[0]) * 100).toFixed(2)) : 0;
      const sy = currentDimCm ? Number(((SAFE_CM / currentDimCm[1]) * 100).toFixed(2)) : 0;
      const src = pool[0] || fallback[0];
      const now = Date.now();
      albumData[ids.left] = [{
        id: `sp_${now}_pl`, type: 'photo', x: sx, y: sy,
        w: Number((100 - sx).toFixed(2)), h: Number((100 - 2 * sy).toFixed(2)),
        rotate: 0, z: 2, borderWidth: 0, borderRadius: 0, spreadHalf: 'left', src,
      }];
      albumData[ids.right] = [{
        id: `sp_${now}_pr`, type: 'photo', x: 0, y: sy,
        w: Number((100 - sx).toFixed(2)), h: Number((100 - 2 * sy).toFixed(2)),
        rotate: 0, z: 2, borderWidth: 0, borderRadius: 0, spreadHalf: 'right', src,
      }];
      deselectAllItems();
      renderPageItems(ids.left);
      renderPageItems(ids.right);
      updateSelectedControlsUI();
      saveAlbumData(true);
      showToast('Панорамний розворот (1 фото на 2 сторінки)');
      return true;
    }
    let k = 0, n = 0;
    const now = Date.now();
    const dark = pageColor === 'black';
    sides.forEach((s) => {
      const items = s.rects.map((r) => {
        const src = pool[k] || fallback[k % fallback.length] || '';
        k++;
        return { id: `sp_${now}_${n++}`, type: 'photo', x: r[0], y: r[1], w: r[2], h: r[3], rotate: 0, z: 2 + n, src };
      });
      if (tpl.text && s.id === ids.right) {
        items.push(
          { id: `sp_${now}_t1`, type: 'text', x: 10, y: 36, w: 80, h: 12, rotate: 0, z: 5, text: 'Заголовок історії', fontFamily: 'font-script-hand', fontSize: 26, color: dark ? '#f2ece2' : '#2a2623', align: 'center', italic: false },
          { id: `sp_${now}_t2`, type: 'text', x: 14, y: 52, w: 72, h: 16, rotate: 0, z: 6, text: 'Додайте теплу історію або дату', fontFamily: 'font-sans-modern', fontSize: 12, color: dark ? '#cfc7ba' : '#6e675e', align: 'center', italic: false }
        );
      }
      albumData[s.id] = items;
      renderPageItems(s.id);
    });
    if (tpl.text && !isEditablePageId(ids.right)) { /* немає правої сторінки */ }
    selectedItemId = null;
    updateSelectedControlsUI();
    saveAlbumData(true);
    showToast('Шаблон розвороту застосовано');
    return true;
  }
  // Права сторінка для sp-text отримує лише текст (rects порожні)
  const presetSelect = document.getElementById('layout-preset-select');
  if (presetSelect) {
    presetSelect.addEventListener('change', (e) => {
      if (!String(e.target.value).startsWith('sp-')) return;
      const key = e.target.value;
      e.target.value = '';
      e.stopImmediatePropagation();
      applySpreadTemplate(key);
    }, true);
  }

  renderPhotoTray();
  /* ========================================================================
     Floating Photo Action Bar (under selected photo, rendered above 3D scene)
     ======================================================================== */
  const photoFloatBar = document.getElementById('photo-float-bar');
  const pfbScaleRange = document.getElementById('pfb-scale-range');
  const pfbScaleVal = document.getElementById('pfb-scale-val');
  const pfbRotateRange = document.getElementById('pfb-rotate-range');
  const pfbRotateVal = document.getElementById('pfb-rotate-val');
  const pfbOpacityRange = document.getElementById('pfb-opacity-range');
  const pfbOpacityVal = document.getElementById('pfb-opacity-val');
  const pfbBorderWidth = document.getElementById('pfb-border-width');
  const pfbBorderWidthVal = document.getElementById('pfb-border-width-val');
  const pfbBorderRadius = document.getElementById('pfb-border-radius');
  const pfbBorderRadiusVal = document.getElementById('pfb-border-radius-val');
  const pfbBorderColor = document.getElementById('pfb-border-color');
  let activePfbPop = null;

  function applyPhotoVisualStyle(frame, img, item) {
    if (!frame || !item) return;
    const opacity = typeof item.opacity === 'number' ? item.opacity : 100;
    const bw = typeof item.borderWidth === 'number' ? item.borderWidth : 0;
    const br = typeof item.borderRadius === 'number' ? item.borderRadius : 0;
    const bc = item.borderColor || '#ffffff';
    const zoom = Math.max(1, Math.min(3, typeof item.imgZoom === 'number' ? item.imgZoom : 1));
    const maxPan = 50 * (zoom - 1);
    const panX = Math.max(-maxPan, Math.min(maxPan, typeof item.imgPanX === 'number' ? item.imgPanX : 0));
    const panY = Math.max(-maxPan, Math.min(maxPan, typeof item.imgPanY === 'number' ? item.imgPanY : 0));
    const innerBr = Math.max(0, br - Math.min(bw, 2));

    frame.style.opacity = String(Math.max(0.1, Math.min(1, opacity / 100)));
    frame.style.padding = `${bw}px`;
    frame.style.background = bw > 0 ? bc : 'transparent';
    frame.style.borderRadius = `${br}px`;
    frame.style.boxShadow = bw > 0 ? '0 3px 10px rgba(0, 0, 0, 0.09)' : 'none';
    const clip = frame.querySelector('.photo-img-clip');
    if (clip) {
      clip.style.borderRadius = `${innerBr}px`;
    }
    if (img) {
      img.style.borderRadius = clip ? '0px' : `${innerBr}px`;
      if (item.spreadHalf === 'left') {
        img.style.width = '200%';
        img.style.maxWidth = 'none';
        img.style.position = 'relative';
        img.style.left = '0%';
      } else if (item.spreadHalf === 'right') {
        img.style.width = '200%';
        img.style.maxWidth = 'none';
        img.style.position = 'relative';
        img.style.left = '-100%';
      } else {
        img.style.width = '100%';
        img.style.maxWidth = '';
        img.style.position = '';
        img.style.left = '';
      }
      img.style.transform = zoom > 1
        ? `translate(${panX}%, ${panY}%) scale(${zoom})`
        : 'translate(0%, 0%) scale(1)';
    }
  }

  function syncCropModeClass() {
    const isCrop = appMode === 'edit' && activePfbPop === 'scale' && !!selectedItemId;
    bookWrapper.querySelectorAll('.canvas-item').forEach((el) => {
      const matches = el.dataset.itemId === selectedItemId || el.dataset.mirrorItemId === selectedItemId;
      el.classList.toggle('is-crop-mode', isCrop && matches && !!el.querySelector('.photo-frame-box'));
    });
  }

  function setActivePfbPop(popName) {
    activePfbPop = activePfbPop === popName ? null : popName;
    if (!photoFloatBar) return;
    photoFloatBar.querySelectorAll('.pfb-pop').forEach((p) => {
      p.classList.toggle('is-hidden', p.dataset.pop !== activePfbPop);
    });
    photoFloatBar.querySelectorAll('[data-pfb-pop]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.pfbPop === activePfbPop);
    });
    syncCropModeClass();
    positionPhotoFloatBar();
  }

  function syncPhotoFloatValues(item) {
    if (!item || !photoFloatBar) return;
    const zoomPct = Math.round(Math.max(1, Math.min(3, typeof item.imgZoom === 'number' ? item.imgZoom : 1)) * 100);
    if (pfbScaleRange) pfbScaleRange.value = String(zoomPct);
    if (pfbScaleVal) pfbScaleVal.textContent = `${zoomPct}%`;

    const rot = Math.round(item.rotate || 0);
    const normRot = ((rot + 180) % 360 + 360) % 360 - 180;
    if (pfbRotateRange) pfbRotateRange.value = String(normRot);
    if (pfbRotateVal) pfbRotateVal.textContent = `${normRot}°`;

    const op = typeof item.opacity === 'number' ? item.opacity : 100;
    if (pfbOpacityRange) pfbOpacityRange.value = String(op);
    if (pfbOpacityVal) pfbOpacityVal.textContent = `${op}%`;

    const bw = typeof item.borderWidth === 'number' ? item.borderWidth : 0;
    if (pfbBorderWidth) pfbBorderWidth.value = String(bw);
    if (pfbBorderWidthVal) pfbBorderWidthVal.textContent = `${bw}px`;

    const br = typeof item.borderRadius === 'number' ? item.borderRadius : 0;
    if (pfbBorderRadius) pfbBorderRadius.value = String(br);
    if (pfbBorderRadiusVal) pfbBorderRadiusVal.textContent = `${br}px`;

    const bc = (item.borderColor || '#ffffff').toLowerCase();
    if (pfbBorderColor) pfbBorderColor.value = bc;
    photoFloatBar.querySelectorAll('.pfb-color-dot').forEach((d) => {
      d.classList.toggle('is-active', (d.dataset.pfbColor || '').toLowerCase() === bc);
    });
  }

  function positionPhotoFloatBar() {
    if (!photoFloatBar || photoFloatBar.classList.contains('is-hidden')) return;
    const el = bookWrapper.querySelector('.canvas-item.is-selected');
    if (!el) {
      hidePhotoFloatBar();
      return;
    }
    const rect = el.getBoundingClientRect();
    if (!rect.width && !rect.height) return;

    const barRect = photoFloatBar.getBoundingClientRect();
    const barW = barRect.width || 440;
    const barH = barRect.height || 56;
    const pad = 10;

    let left = rect.left + rect.width / 2;
    left = Math.max(barW / 2 + pad, Math.min(window.innerWidth - barW / 2 - pad, left));

    let top = rect.bottom + 12;
    if (top + barH > window.innerHeight - pad) {
      top = Math.max(pad, rect.top - barH - 12);
    }

    photoFloatBar.style.left = `${Math.round(left)}px`;
    photoFloatBar.style.top = `${Math.round(top)}px`;
  }

  function showPhotoFloatBar(item) {
    if (!photoFloatBar) return;
    closeMobSheet();
    photoFloatBar.classList.remove('is-hidden');
    syncPhotoFloatValues(item);
    syncCropModeClass();
    requestAnimationFrame(() => positionPhotoFloatBar());
  }

  function hidePhotoFloatBar() {
    if (!photoFloatBar) return;
    photoFloatBar.classList.add('is-hidden');
    activePfbPop = null;
    photoFloatBar.querySelectorAll('.pfb-pop').forEach((p) => p.classList.add('is-hidden'));
    photoFloatBar.querySelectorAll('[data-pfb-pop]').forEach((b) => b.classList.remove('is-active'));
    syncCropModeClass();
  }

  function getSelectedPhotoDOM() {
    const ctx = getSelectedItemContext();
    if (!ctx || ctx.item.type !== 'photo') return null;
    const el = bookWrapper.querySelector(`.canvas-item[data-item-id="${ctx.item.id}"]`);
    const frame = el ? el.querySelector('.photo-frame-box') : null;
    const img = frame ? frame.querySelector('img') : null;
    return { ctx, el, frame, img };
  }

  function applyPhotoZoom(zoomPct, resetPan = false) {
    const info = getSelectedPhotoDOM();
    if (!info) return;
    const { ctx, frame, img } = info;
    const item = ctx.item;
    const zoom = Number(Math.max(1, Math.min(3, Number(zoomPct) / 100)).toFixed(2));
    item.imgZoom = zoom;
    const maxPan = 50 * (zoom - 1);
    if (resetPan || maxPan <= 0) {
      item.imgPanX = 0;
      item.imgPanY = 0;
    } else {
      item.imgPanX = Number(Math.max(-maxPan, Math.min(maxPan, item.imgPanX || 0)).toFixed(2));
      item.imgPanY = Number(Math.max(-maxPan, Math.min(maxPan, item.imgPanY || 0)).toFixed(2));
    }
    applyPhotoVisualStyle(frame, img, item);
    syncSpillMirrorsForPage(ctx.pageId);
    syncPhotoFloatValues(item);
  }

  function applyPhotoRotation(deg) {
    const info = getSelectedPhotoDOM();
    if (!info) return;
    const { ctx, el } = info;
    const item = ctx.item;
    item.rotate = Math.round(deg);
    clampItemToSafe(item, ctx.pageId, 'move');
    if (el) {
      el.style.left = `${item.x}%`;
      el.style.top = `${item.y}%`;
      el.style.width = `${item.w}%`;
      el.style.height = `${item.h}%`;
      el.style.transform = `rotate(${item.rotate}deg)`;
    }
    syncSpillMirrorsForPage(ctx.pageId);
    syncPhotoFloatValues(item);
    positionPhotoFloatBar();
  }

  function reorderSelectedLayer(dir) {
    const ctx = getSelectedItemContext();
    if (!ctx) return;
    const list = albumData[ctx.pageId] || [];
    if (list.length < 2) {
      showToast('На сторінці лише один елемент');
      return;
    }
    const sorted = list.slice().sort((a, b) => (a.z || 2) - (b.z || 2));
    sorted.forEach((it, idx) => { it.z = idx + 2; });
    const idx = sorted.findIndex((it) => it.id === ctx.item.id);
    if (idx === -1) return;

    if (dir === 'up' && idx < sorted.length - 1) {
      const tmp = sorted[idx].z;
      sorted[idx].z = sorted[idx + 1].z;
      sorted[idx + 1].z = tmp;
      showToast('Шар переміщено вперед');
    } else if (dir === 'down' && idx > 0) {
      const tmp = sorted[idx].z;
      sorted[idx].z = sorted[idx - 1].z;
      sorted[idx - 1].z = tmp;
      showToast('Шар переміщено назад');
    } else if (dir === 'top') {
      sorted[idx].z = sorted[sorted.length - 1].z + 1;
      showToast('Фото поверх усіх шарів');
    } else if (dir === 'bottom') {
      sorted.forEach((it) => { it.z = (it.z || 2) + 1; });
      sorted[idx].z = 2;
      showToast('Фото позаду всіх шарів');
    }
    renderPageItems(ctx.pageId);
    saveAlbumData(true);
    positionPhotoFloatBar();
  }

  if (photoFloatBar) {
    photoFloatBar.addEventListener('pointerdown', (e) => e.stopPropagation());

    photoFloatBar.querySelectorAll('[data-pfb-pop]').forEach((btn) => {
      btn.addEventListener('click', () => setActivePfbPop(btn.dataset.pfbPop));
    });

    photoFloatBar.querySelectorAll('[data-pfb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.pfb;
        const ctx = getSelectedItemContext();
        if (!ctx || ctx.item.type !== 'photo') return;

        if (action === 'delete') {
          deleteSelectedItem();
        } else if (action === 'copy') {
          const list = albumData[ctx.pageId] || [];
          const maxZ = list.reduce((m, it) => Math.max(m, it.z || 2), 2);
          const copy = JSON.parse(JSON.stringify(ctx.item));
          copy.id = 'ph_' + Date.now() + '_cp';
          copy.x = Number((copy.x + 3).toFixed(2));
          copy.y = Number((copy.y + 3).toFixed(2));
          copy.z = maxZ + 1;
          clampItemToSafe(copy, ctx.pageId, 'move');
          list.push(copy);
          selectedItemId = copy.id;
          renderPageItems(ctx.pageId);
          updateSelectedControlsUI();
          saveAlbumData(true);
          showToast('Фото скопійовано');
        } else if (action === 'fit') {
          const isCover = ctx.pageId === 'cover-front' || ctx.pageId === 'endpaper-back';
          const sx = !isCover && currentDimCm ? Number(((SAFE_CM / currentDimCm[0]) * 100).toFixed(2)) : 0;
          const sy = !isCover && currentDimCm ? Number(((SAFE_CM / currentDimCm[1]) * 100).toFixed(2)) : 0;
          ctx.item.x = sx;
          ctx.item.y = sy;
          ctx.item.w = Number((100 - 2 * sx).toFixed(2));
          ctx.item.h = Number((100 - 2 * sy).toFixed(2));
          ctx.item.rotate = 0;
          delete ctx.item.spreadHalf;
          renderPageItems(ctx.pageId);
          syncPhotoFloatValues(ctx.item);
          positionPhotoFloatBar();
          saveAlbumData(true);
          showToast('Розміщено на всю сторінку');
        } else if (action === 'fit-spread') {
          const ids = getSpreadIds();
          if (!isEditablePageId(ids.left) || !isEditablePageId(ids.right)) {
            showToast('Відкрийте розворот із двома сторінками');
            return;
          }
          const sx = currentDimCm ? Number(((SAFE_CM / currentDimCm[0]) * 100).toFixed(2)) : 0;
          const sy = currentDimCm ? Number(((SAFE_CM / currentDimCm[1]) * 100).toFixed(2)) : 0;
          const src = ctx.item.src;
          const now = Date.now();
          const keepText = (pid) => (albumData[pid] || []).filter((it) => it.type === 'text');

          const leftPhoto = {
            id: `ph_${now}_sl`,
            type: 'photo',
            x: sx,
            y: sy,
            w: Number((100 - sx).toFixed(2)),
            h: Number((100 - 2 * sy).toFixed(2)),
            rotate: 0,
            z: 2,
            borderWidth: 0,
            borderRadius: 0,
            spreadHalf: 'left',
            src,
          };
          const rightPhoto = {
            id: `ph_${now}_sr`,
            type: 'photo',
            x: 0,
            y: sy,
            w: Number((100 - sx).toFixed(2)),
            h: Number((100 - 2 * sy).toFixed(2)),
            rotate: 0,
            z: 2,
            borderWidth: 0,
            borderRadius: 0,
            spreadHalf: 'right',
            src,
          };
          albumData[ids.left] = [leftPhoto, ...keepText(ids.left)];
          albumData[ids.right] = [rightPhoto, ...keepText(ids.right)];
          selectedItemId = rightPhoto.id;
          renderPageItems(ids.left);
          renderPageItems(ids.right);
          updateSelectedControlsUI();
          saveAlbumData(true);
          showToast('Фото розтягнуто на весь розворот (2 сторінки)');
        } else if (action === 'scale-down') {
          const curPct = Math.round((typeof ctx.item.imgZoom === 'number' ? ctx.item.imgZoom : 1) * 100);
          applyPhotoZoom(curPct - 15);
          saveAlbumData(true);
        } else if (action === 'scale-up') {
          const curPct = Math.round((typeof ctx.item.imgZoom === 'number' ? ctx.item.imgZoom : 1) * 100);
          applyPhotoZoom(curPct + 15);
          saveAlbumData(true);
        } else if (action === 'scale-reset') {
          applyPhotoZoom(100, true);
          saveAlbumData(true);
        } else if (action === 'rot-m90') {
          applyPhotoRotation((ctx.item.rotate || 0) - 90);
          saveAlbumData(true);
        } else if (action === 'rot-p90') {
          applyPhotoRotation((ctx.item.rotate || 0) + 90);
          saveAlbumData(true);
        } else if (action === 'rot-m5') {
          applyPhotoRotation((ctx.item.rotate || 0) - 5);
          saveAlbumData(true);
        } else if (action === 'rot-p5') {
          applyPhotoRotation((ctx.item.rotate || 0) + 5);
          saveAlbumData(true);
        } else if (action === 'rot-reset') {
          applyPhotoRotation(0);
          saveAlbumData(true);
        } else if (action === 'layer-up') {
          reorderSelectedLayer('up');
        } else if (action === 'layer-down') {
          reorderSelectedLayer('down');
        } else if (action === 'layer-top') {
          reorderSelectedLayer('top');
        } else if (action === 'layer-bottom') {
          reorderSelectedLayer('bottom');
        }
      });
    });

    if (pfbScaleRange) {
      pfbScaleRange.addEventListener('input', (e) => applyPhotoZoom(e.target.value));
      pfbScaleRange.addEventListener('change', () => saveAlbumData(true));
    }
    if (pfbRotateRange) {
      pfbRotateRange.addEventListener('input', (e) => applyPhotoRotation(Number(e.target.value)));
      pfbRotateRange.addEventListener('change', () => saveAlbumData(true));
    }
    if (pfbOpacityRange) {
      pfbOpacityRange.addEventListener('input', (e) => {
        const info = getSelectedPhotoDOM();
        if (!info) return;
        info.ctx.item.opacity = Number(e.target.value);
        applyPhotoVisualStyle(info.frame, info.img, info.ctx.item);
        syncSpillMirrorsForPage(info.ctx.pageId);
        if (pfbOpacityVal) pfbOpacityVal.textContent = `${info.ctx.item.opacity}%`;
      });
      pfbOpacityRange.addEventListener('change', () => saveAlbumData(true));
    }
    if (pfbBorderWidth) {
      pfbBorderWidth.addEventListener('input', (e) => {
        const info = getSelectedPhotoDOM();
        if (!info) return;
        info.ctx.item.borderWidth = Number(e.target.value);
        applyPhotoVisualStyle(info.frame, info.img, info.ctx.item);
        syncSpillMirrorsForPage(info.ctx.pageId);
        if (pfbBorderWidthVal) pfbBorderWidthVal.textContent = `${info.ctx.item.borderWidth}px`;
      });
      pfbBorderWidth.addEventListener('change', () => saveAlbumData(true));
    }
    if (pfbBorderRadius) {
      pfbBorderRadius.addEventListener('input', (e) => {
        const info = getSelectedPhotoDOM();
        if (!info) return;
        info.ctx.item.borderRadius = Number(e.target.value);
        applyPhotoVisualStyle(info.frame, info.img, info.ctx.item);
        syncSpillMirrorsForPage(info.ctx.pageId);
        if (pfbBorderRadiusVal) pfbBorderRadiusVal.textContent = `${info.ctx.item.borderRadius}px`;
      });
      pfbBorderRadius.addEventListener('change', () => saveAlbumData(true));
    }
    const setBorderColor = (hex) => {
      const info = getSelectedPhotoDOM();
      if (!info) return;
      info.ctx.item.borderColor = hex;
      if ((info.ctx.item.borderWidth ?? 0) === 0) info.ctx.item.borderWidth = 4;
      applyPhotoVisualStyle(info.frame, info.img, info.ctx.item);
      syncSpillMirrorsForPage(info.ctx.pageId);
      syncPhotoFloatValues(info.ctx.item);
      saveAlbumData(true);
    };
    if (pfbBorderColor) {
      pfbBorderColor.addEventListener('input', (e) => setBorderColor(e.target.value));
    }
    photoFloatBar.querySelectorAll('.pfb-color-dot').forEach((dot) => {
      dot.addEventListener('click', () => setBorderColor(dot.dataset.pfbColor));
    });

    window.addEventListener('resize', () => { positionPhotoFloatBar(); positionTextFloatBar(); });
    window.addEventListener('scroll', () => { positionPhotoFloatBar(); positionTextFloatBar(); }, true);
  }

  /* ========================================================================
     Floating Text Action Bar (directly under selected text)
     ======================================================================== */
  const textFloatBar = document.getElementById('text-float-bar');
  const tfbSizeRange = document.getElementById('tfb-size-range');
  const tfbSizeVal = document.getElementById('tfb-size-val');
  const tfbLsRange = document.getElementById('tfb-ls-range');
  const tfbLsVal = document.getElementById('tfb-ls-val');
  const tfbLhRange = document.getElementById('tfb-lh-range');
  const tfbLhVal = document.getElementById('tfb-lh-val');
  const tfbColorPicker = document.getElementById('tfb-color-picker');
  const tfbRotateRange = document.getElementById('tfb-rotate-range');
  const tfbRotateVal = document.getElementById('tfb-rotate-val');
  const tfbItalicBtn = document.getElementById('tfb-italic-btn');
  let activeTfbPop = null;

  function setActiveTfbPop(popName) {
    activeTfbPop = activeTfbPop === popName ? null : popName;
    if (!textFloatBar) return;
    textFloatBar.querySelectorAll('[data-tfb-panel]').forEach((p) => {
      p.classList.toggle('is-hidden', p.dataset.tfbPanel !== activeTfbPop);
    });
    textFloatBar.querySelectorAll('[data-tfb-pop]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.tfbPop === activeTfbPop);
    });
    positionTextFloatBar();
  }

  function syncTextFloatValues(item) {
    if (!item || !textFloatBar) return;
    const fz = Math.round(item.fontSize || 16);
    if (tfbSizeRange) tfbSizeRange.value = String(Math.max(10, Math.min(120, fz)));
    if (tfbSizeVal) tfbSizeVal.textContent = `${fz}px`;

    const ls = Math.round(typeof item.letterSpacing === 'number' ? item.letterSpacing : 0);
    if (tfbLsRange) tfbLsRange.value = String(Math.max(-50, Math.min(450, ls)));
    if (tfbLsVal) tfbLsVal.textContent = String(ls);

    const lh = typeof item.lineHeight === 'number' ? item.lineHeight : 1.25;
    if (tfbLhRange) tfbLhRange.value = String(Math.max(0.55, Math.min(2.2, lh)));
    if (tfbLhVal) tfbLhVal.textContent = lh.toFixed(2);

    const rot = Math.round(item.rotate || 0);
    const normRot = ((rot + 180) % 360 + 360) % 360 - 180;
    if (tfbRotateRange) tfbRotateRange.value = String(normRot);
    if (tfbRotateVal) tfbRotateVal.textContent = `${normRot}°`;

    const ff = item.fontFamily || 'font-serif-editorial';
    textFloatBar.querySelectorAll('[data-tfb-font]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.tfbFont === ff);
    });

    const al = item.align || 'left';
    textFloatBar.querySelectorAll('[data-tfb-align]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.tfbAlign === al);
    });

    if (tfbItalicBtn) tfbItalicBtn.classList.toggle('is-active', !!item.italic);

    const col = (item.color || '#2a2623').toLowerCase();
    if (tfbColorPicker) tfbColorPicker.value = col;
    textFloatBar.querySelectorAll('[data-tfb-color]').forEach((d) => {
      d.classList.toggle('is-active', (d.dataset.tfbColor || '').toLowerCase() === col);
    });
  }

  function positionTextFloatBar() {
    if (!textFloatBar || textFloatBar.classList.contains('is-hidden')) return;
    const el = bookWrapper.querySelector('.canvas-item.is-selected');
    if (!el) {
      hideTextFloatBar();
      return;
    }
    const rect = el.getBoundingClientRect();
    if (!rect.width && !rect.height) return;

    const barRect = textFloatBar.getBoundingClientRect();
    const barW = barRect.width || 400;
    const barH = barRect.height || 56;
    const pad = 10;

    let left = rect.left + rect.width / 2;
    left = Math.max(barW / 2 + pad, Math.min(window.innerWidth - barW / 2 - pad, left));

    let top = rect.bottom + 12;
    if (top + barH > window.innerHeight - pad) {
      top = Math.max(pad, rect.top - barH - 12);
    }

    textFloatBar.style.left = `${Math.round(left)}px`;
    textFloatBar.style.top = `${Math.round(top)}px`;
  }

  function showTextFloatBar(item) {
    if (!textFloatBar) return;
    closeMobSheet();
    textFloatBar.classList.remove('is-hidden');
    syncTextFloatValues(item);
    requestAnimationFrame(() => positionTextFloatBar());
  }

  function hideTextFloatBar() {
    if (!textFloatBar) return;
    textFloatBar.classList.add('is-hidden');
    activeTfbPop = null;
    textFloatBar.querySelectorAll('[data-tfb-panel]').forEach((p) => p.classList.add('is-hidden'));
    textFloatBar.querySelectorAll('[data-tfb-pop]').forEach((b) => b.classList.remove('is-active'));
  }

  function getSelectedTextDOM() {
    const ctx = getSelectedItemContext();
    if (!ctx || ctx.item.type !== 'text') return null;
    const el = bookWrapper.querySelector(`.canvas-item[data-item-id="${ctx.item.id}"]`);
    const textBox = el ? el.querySelector('.text-item-box') : null;
    return { ctx, el, textBox };
  }

  function applyTextSize(px) {
    const info = getSelectedTextDOM();
    if (!info) return;
    const next = Math.max(10, Math.min(120, Math.round(Number(px))));
    info.ctx.item.fontSize = next;
    if (info.textBox) info.textBox.style.fontSize = `${next}px`;
    fitTextItemBox(info.el, info.ctx.item, info.ctx.pageId);
    syncTextFloatValues(info.ctx.item);
    positionTextFloatBar();
  }

  function applyTextColor(color) {
    const info = getSelectedTextDOM();
    if (!info) return;
    info.ctx.item.color = color;
    if (info.textBox) info.textBox.style.color = color;
    syncTextFloatValues(info.ctx.item);
  }

  function applyTextRotation(deg) {
    const info = getSelectedTextDOM();
    if (!info) return;
    info.ctx.item.rotate = Math.round(deg);
    clampItemToSafe(info.ctx.item, info.ctx.pageId, 'move');
    if (info.el) {
      info.el.style.left = `${info.ctx.item.x}%`;
      info.el.style.top = `${info.ctx.item.y}%`;
      info.el.style.transform = `rotate(${info.ctx.item.rotate}deg)`;
    }
    syncTextFloatValues(info.ctx.item);
    positionTextFloatBar();
  }

  if (textFloatBar) {
    textFloatBar.addEventListener('pointerdown', (e) => e.stopPropagation());

    textFloatBar.querySelectorAll('[data-tfb-pop]').forEach((btn) => {
      btn.addEventListener('click', () => setActiveTfbPop(btn.dataset.tfbPop));
    });

    // Populate all 54 custom fonts into floating text bar & fallback select
    const tfbFontList = document.getElementById('tfb-custom-font-list');
    const legacyFontSel = document.getElementById('font-family-select');
    if (Array.isArray(window.THISPRINT_FONTS) && window.THISPRINT_FONTS.length) {
      if (tfbFontList) {
        window.THISPRINT_FONTS.forEach((f) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `tfb-font-opt ${f.id}`;
          btn.dataset.tfbFont = f.id;
          btn.textContent = f.label;
          tfbFontList.appendChild(btn);
        });
      }
      if (legacyFontSel) {
        const og = document.createElement('optgroup');
        og.label = 'Авторські шрифти';
        window.THISPRINT_FONTS.forEach((f) => {
          const opt = document.createElement('option');
          opt.value = f.id;
          opt.textContent = f.label;
          og.appendChild(opt);
        });
        legacyFontSel.appendChild(og);
      }
    }

    textFloatBar.addEventListener('click', (e) => {
      const fontBtn = e.target.closest('[data-tfb-font]');
      if (!fontBtn) return;
      const info = getSelectedTextDOM();
      if (!info) return;
      info.ctx.item.fontFamily = fontBtn.dataset.tfbFont;
      if (info.textBox) info.textBox.className = `text-item-box ${info.ctx.item.fontFamily}`;
      fitTextItemBox(info.el, info.ctx.item, info.ctx.pageId);
      syncTextFloatValues(info.ctx.item);
      positionTextFloatBar();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          fitTextItemBox(info.el, info.ctx.item, info.ctx.pageId);
          positionTextFloatBar();
        });
      }
      saveAlbumData(true);
    });

    textFloatBar.querySelectorAll('[data-tfb-align]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const info = getSelectedTextDOM();
        if (!info) return;
        info.ctx.item.align = btn.dataset.tfbAlign;
        if (info.textBox) info.textBox.style.textAlign = info.ctx.item.align;
        syncTextFloatValues(info.ctx.item);
        saveAlbumData(true);
      });
    });

    textFloatBar.querySelectorAll('[data-tfb-color]').forEach((dot) => {
      dot.addEventListener('click', () => {
        applyTextColor(dot.dataset.tfbColor);
        saveAlbumData(true);
      });
    });

    if (tfbColorPicker) {
      tfbColorPicker.addEventListener('input', (e) => applyTextColor(e.target.value));
      tfbColorPicker.addEventListener('change', () => saveAlbumData(true));
    }

    if (tfbSizeRange) {
      tfbSizeRange.addEventListener('input', (e) => applyTextSize(e.target.value));
      tfbSizeRange.addEventListener('change', () => saveAlbumData(true));
    }

    if (tfbLsRange) {
      tfbLsRange.addEventListener('input', (e) => {
        const info = getSelectedTextDOM();
        if (!info) return;
        const val = Math.max(-50, Math.min(450, Math.round(Number(e.target.value) || 0)));
        info.ctx.item.letterSpacing = val;
        if (info.textBox) info.textBox.style.letterSpacing = `${(val / 1000).toFixed(3)}em`;
        fitTextItemBox(info.el, info.ctx.item, info.ctx.pageId);
        syncTextFloatValues(info.ctx.item);
        positionTextFloatBar();
      });
      tfbLsRange.addEventListener('change', () => saveAlbumData(true));
    }

    if (tfbLhRange) {
      tfbLhRange.addEventListener('input', (e) => {
        const info = getSelectedTextDOM();
        if (!info) return;
        const val = Math.max(0.55, Math.min(2.2, Number(e.target.value) || 1.25));
        info.ctx.item.lineHeight = Number(val.toFixed(2));
        if (info.textBox) info.textBox.style.lineHeight = String(info.ctx.item.lineHeight);
        fitTextItemBox(info.el, info.ctx.item, info.ctx.pageId);
        syncTextFloatValues(info.ctx.item);
        positionTextFloatBar();
      });
      tfbLhRange.addEventListener('change', () => saveAlbumData(true));
    }

    if (tfbRotateRange) {
      tfbRotateRange.addEventListener('input', (e) => applyTextRotation(Number(e.target.value)));
      tfbRotateRange.addEventListener('change', () => saveAlbumData(true));
    }

    textFloatBar.querySelectorAll('[data-tfb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.tfb;
        const info = getSelectedTextDOM();
        if (!info) return;
        const { ctx, textBox } = info;

        if (action === 'edit') {
          if (textBox) startEditingTextBox(textBox);
        } else if (action === 'spacing-reset') {
          ctx.item.letterSpacing = 0;
          ctx.item.lineHeight = 1.25;
          ctx.item.fixedWidth = false;
          if (textBox) {
            textBox.style.letterSpacing = '0em';
            textBox.style.lineHeight = '1.25';
          }
          fitTextItemBox(info.el, ctx.item, ctx.pageId);
          syncTextFloatValues(ctx.item);
          positionTextFloatBar();
          saveAlbumData(true);
        } else if (action === 'italic') {
          ctx.item.italic = !ctx.item.italic;
          if (textBox) textBox.style.fontStyle = ctx.item.italic ? 'italic' : 'normal';
          fitTextItemBox(info.el, ctx.item, ctx.pageId);
          syncTextFloatValues(ctx.item);
          positionTextFloatBar();
          saveAlbumData(true);
        } else if (action === 'size-down') {
          applyTextSize((ctx.item.fontSize || 16) - 2);
          saveAlbumData(true);
        } else if (action === 'size-up') {
          applyTextSize((ctx.item.fontSize || 16) + 2);
          saveAlbumData(true);
        } else if (action === 'rot-m90') {
          applyTextRotation((ctx.item.rotate || 0) - 90);
          saveAlbumData(true);
        } else if (action === 'rot-p90') {
          applyTextRotation((ctx.item.rotate || 0) + 90);
          saveAlbumData(true);
        } else if (action === 'rot-m5') {
          applyTextRotation((ctx.item.rotate || 0) - 5);
          saveAlbumData(true);
        } else if (action === 'rot-p5') {
          applyTextRotation((ctx.item.rotate || 0) + 5);
          saveAlbumData(true);
        } else if (action === 'rot-reset') {
          applyTextRotation(0);
          saveAlbumData(true);
        } else if (action === 'layer-up') {
          reorderSelectedLayer('up');
          positionTextFloatBar();
        } else if (action === 'layer-down') {
          reorderSelectedLayer('down');
          positionTextFloatBar();
        } else if (action === 'layer-top') {
          reorderSelectedLayer('top');
          positionTextFloatBar();
        } else if (action === 'layer-bottom') {
          reorderSelectedLayer('bottom');
          positionTextFloatBar();
        } else if (action === 'copy') {
          const list = albumData[ctx.pageId] || [];
          const maxZ = list.reduce((m, it) => Math.max(m, it.z || 2), 2);
          const copy = JSON.parse(JSON.stringify(ctx.item));
          copy.id = 'tx_' + Date.now() + '_cp';
          copy.x = Number((copy.x + 3).toFixed(2));
          copy.y = Number((copy.y + 4).toFixed(2));
          copy.z = maxZ + 1;
          clampItemToSafe(copy, ctx.pageId, 'move');
          list.push(copy);
          selectedItemId = copy.id;
          renderPageItems(ctx.pageId);
          updateSelectedControlsUI();
          saveAlbumData(true);
          showToast('Текст скопійовано');
        } else if (action === 'delete') {
          deleteSelectedItem();
        }
      });
    });
  }

  // Collapsible drawers for Photo Library & Spread Strip so the album fills the whole screen
  const toggleTrayBtn = document.getElementById('toggle-tray-btn');
  const toggleStripBtn = document.getElementById('toggle-strip-btn');
  const photoTrayBox = document.getElementById('photo-tray-box');
  const spreadStripBox = document.getElementById('spread-strip');
  if (toggleTrayBtn && photoTrayBox) {
    toggleTrayBtn.addEventListener('click', () => {
      const open = photoTrayBox.classList.toggle('is-open');
      toggleTrayBtn.classList.toggle('is-active', open);
      if (open && spreadStripBox) {
        spreadStripBox.classList.remove('is-open');
        if (toggleStripBtn) toggleStripBtn.classList.remove('is-active');
      }
      setTimeout(() => positionPhotoFloatBar(), 60);
    });
  }
  if (toggleStripBtn && spreadStripBox) {
    toggleStripBtn.addEventListener('click', () => {
      const open = spreadStripBox.classList.toggle('is-open');
      toggleStripBtn.classList.toggle('is-active', open);
      if (open && photoTrayBox) {
        photoTrayBox.classList.remove('is-open');
        if (toggleTrayBtn) toggleTrayBtn.classList.remove('is-active');
      }
      if (open) renderSpreadStrip();
      setTimeout(() => positionPhotoFloatBar(), 60);
    });
  }

  // Left Templates Rail & Right Workshop Rail (Desktop Конструктор)
  const leftRail = document.getElementById('editor-left-rail');
  const rightRail = document.getElementById('editor-right-rail');

  document.querySelectorAll('[data-rail-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const side = btn.dataset.railToggle;
      const rail = side === 'left' ? leftRail : rightRail;
      if (!rail) return;
      rail.classList.toggle('is-collapsed');
      setTimeout(() => positionPhotoFloatBar(), 220);
    });
  });

  const SPREAD_LIST = [
    { id: 'sp-pano', label: 'Панорама 1' },
    { id: 'sp-2',    label: '2 фото' },
    { id: 'sp-3',    label: '3 фото' },
    { id: 'sp-4',    label: '4 фото' },
    { id: 'sp-5',    label: '5 фото' },
    { id: 'sp-6',    label: '6 фото' },
    { id: 'sp-text', label: 'Фото + текст' },
  ];

  function mountTemplatesCatalog(container, onApplied) {
    if (!container) return;
    let activeFilter = 'all';

    const filters = [
      { id: 'all', label: 'Всі' },
      { id: '1', label: '1' },
      { id: '2', label: '2' },
      { id: '3', label: '3' },
      { id: '4', label: '4' },
      { id: '5', label: '5' },
      { id: 'spread', label: 'Розворот' },
    ];

    function render() {
      const chipsHtml = `<div class="tpl-filter-bar" role="tablist" aria-label="Фільтр за кількістю фото">`
        + filters.map((f) => `<button type="button" class="tpl-chip${activeFilter === f.id ? ' is-active' : ''}" data-tpl-filter="${f.id}">${f.label}</button>`).join('')
        + `</div>`;

      let sectionsHtml = '';
      const pageGroups = [
        { key: '1', title: '1 фото' },
        { key: '2', title: '2 фото' },
        { key: '3', title: '3 фото' },
        { key: '4', title: '4 фото' },
        { key: '5', title: '5 фото' },
      ];

      pageGroups.forEach((g) => {
        if (activeFilter !== 'all' && activeFilter !== g.key) return;
        const items = PAGE_COLLAGES.filter((c) => c.group === g.key);
        if (!items.length) return;
        sectionsHtml += `<div class="rail-section-label">${g.title}</div>`
          + `<div class="tpl-grid">`
          + items.map((c) => (
              `<button type="button" class="tpl-card" data-collage-id="${c.id}" title="${c.label}">`
              + `<span class="tpl-svg-wrap">${collageThumbSVG(c.rects)}</span>`
              + `<em>${c.label}</em>`
              + `</button>`
            )).join('')
          + `</div>`;
      });

      if (activeFilter === 'all' || activeFilter === 'spread') {
        sectionsHtml += `<div class="rail-section-label">Весь розворот</div>`
          + `<div class="tpl-grid">`
          + SPREAD_LIST.map((sp) => (
              `<button type="button" class="tpl-card" data-spread-id="${sp.id}" title="Розворот · ${sp.label}">`
              + `<span class="tpl-svg-wrap tpl-svg-wrap-spread">${spreadThumbSVG(SPREAD_TEMPLATES[sp.id])}</span>`
              + `<em>${sp.label}</em>`
              + `</button>`
            )).join('')
          + `</div>`;
      }

      container.innerHTML = chipsHtml + sectionsHtml;
    }

    render();

    container.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-tpl-filter]');
      if (chip) {
        activeFilter = chip.dataset.tplFilter;
        render();
        return;
      }
      const colCard = e.target.closest('[data-collage-id]');
      if (colCard) {
        applyPageCollage(colCard.dataset.collageId);
        container.querySelectorAll('.tpl-card').forEach((c) => c.classList.toggle('is-active', c === colCard));
        if (onApplied) onApplied();
        return;
      }
      const spCard = e.target.closest('[data-spread-id]');
      if (spCard) {
        applySpreadTemplate(spCard.dataset.spreadId);
        container.querySelectorAll('.tpl-card').forEach((c) => c.classList.toggle('is-active', c === spCard));
        if (onApplied) onApplied();
      }
    });
  }

  if (leftRail) {
    mountTemplatesCatalog(leftRail.querySelector('.rail-scroll'));
  }

  if (rightRail) {
    rightRail.querySelectorAll('[data-rail-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const tab = tabBtn.dataset.railTab;
        rightRail.querySelectorAll('[data-rail-tab]').forEach((b) => {
          const active = b.dataset.railTab === tab;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        rightRail.querySelectorAll('[data-rail-pane]').forEach((pane) => {
          pane.classList.toggle('is-active', pane.dataset.railPane === tab);
        });
        if (tab === 'spreads') renderSpreadStrip();
      });
    });

    const railPhotoList = document.getElementById('rail-photo-list');
    if (railPhotoList) {
      railPhotoList.addEventListener('click', (e) => {
        const d = e.target.closest('.tray-photo');
        if (!d) return;
        const p = photoLibrary.find((x) => x.id === d.dataset.libId);
        if (!p) return;
        if (e.target.closest('.tray-del')) {
          photoLibrary = photoLibrary.filter((x) => x.id !== p.id);
          renderPhotoTray();
          return;
        }
        const sel = getSelectedItemContext();
        if (sel && sel.item.type === 'photo') {
          sel.item.src = p.src;
          sel.item.imgZoom = 1;
          sel.item.imgPanX = 0;
          sel.item.imgPanY = 0;
          renderPageItems(sel.pageId);
          syncPhotoFloatValues(sel.item);
          saveAlbumData(true);
          return;
        }
        ensureValidActivePage();
        placePhoto(activePageId, p.src);
      });
      railPhotoList.addEventListener('dragstart', (e) => {
        const d = e.target.closest('.tray-photo');
        if (!d) return;
        e.dataTransfer.setData('text/plain', 'tp-lib:' + d.dataset.libId);
        e.dataTransfer.effectAllowed = 'copy';
      });
    }

    const CAPTION_PRESETS = {
      chapter: { text: 'Глава І · Наш день', fontFamily: 'font-serif-editorial', fontSize: 22, italic: false, align: 'center', x: 14, y: 12, w: 72, h: 12 },
      date:    { text: '15 ЧЕРВНЯ 2026 · КИЇВ', fontFamily: 'font-sans-modern', fontSize: 12, italic: false, align: 'center', x: 16, y: 80, w: 68, h: 9 },
      quote:   { text: 'Моменти, які хочеться берегти', fontFamily: 'font-script-hand', fontSize: 21, italic: false, align: 'center', x: 12, y: 44, w: 76, h: 14 },
      note:    { text: 'Теплий вечір удвох', fontFamily: 'font-serif-editorial', fontSize: 14, italic: true, align: 'center', x: 18, y: 82, w: 64, h: 10 },
    };

    rightRail.querySelectorAll('[data-caption-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.captionPreset;
        if (key === 'custom') {
          const addTextBtn = document.getElementById('add-text-btn');
          if (addTextBtn) addTextBtn.click();
          return;
        }
        const preset = CAPTION_PRESETS[key];
        if (!preset) return;
        ensureValidActivePage();
        if (pageLockedMsg(activePageId)) return;
        if (!albumData[activePageId]) albumData[activePageId] = [];
        const isDark = pageColor === 'black' && activePageId !== 'cover-front' && activePageId !== 'endpaper-back';
        const newItem = {
          id: 'tx_' + Date.now(),
          type: 'text',
          x: preset.x,
          y: preset.y,
          w: preset.w,
          h: preset.h,
          rotate: 0,
          z: 20 + albumData[activePageId].length,
          text: preset.text,
          fontSize: preset.fontSize,
          fontFamily: preset.fontFamily,
          color: isDark ? '#f3efe6' : '#2a2623',
          align: preset.align,
          italic: preset.italic,
        };
        clampItemToSafe(newItem, activePageId, 'move');
        albumData[activePageId].push(newItem);
        selectedItemId = newItem.id;
        renderPageItems(activePageId);
        updateSelectedControlsUI();
        saveAlbumData(true);
        showToast('Підпис додано · двічі клікніть, щоб змінити');
      });
    });
  }

  // Mobile Bottom Dock & Slide-Up Bottom Sheet (<768px Конструктор)
  const mobDock = document.getElementById('mobile-editor-dock');
  const mobSheet = document.getElementById('mobile-bottom-sheet');
  const mobSheetTitle = document.getElementById('mob-sheet-title');
  const mobSheetClose = document.getElementById('mob-sheet-close');
  const mobTplContainer = document.getElementById('mob-tpl-container');
  const mobCapContainer = document.getElementById('mob-captions-container');
  let activeMobSheet = null;

  const MOB_SHEET_TITLES = {
    templates: 'Шаблони',
    photos: 'Мої фото',
    captions: 'Підписи',
    spreads: 'Розвороти',
  };

  function closeMobSheet() {
    activeMobSheet = null;
    if (mobSheet) {
      mobSheet.classList.add('is-hidden');
      mobSheet.setAttribute('aria-hidden', 'true');
    }
    if (mobDock) {
      mobDock.querySelectorAll('[data-mob-sheet]').forEach((b) => b.classList.remove('is-active'));
    }
  }

  function openMobSheet(name) {
    if (!mobSheet) return;
    if (activeMobSheet === name) {
      closeMobSheet();
      return;
    }
    activeMobSheet = name;
    if (mobSheetTitle) mobSheetTitle.textContent = MOB_SHEET_TITLES[name] || '';
    mobSheet.classList.remove('is-hidden');
    mobSheet.setAttribute('aria-hidden', 'false');
    mobSheet.querySelectorAll('[data-mob-pane]').forEach((p) => {
      p.classList.toggle('is-active', p.dataset.mobPane === name);
    });
    if (mobDock) {
      mobDock.querySelectorAll('[data-mob-sheet]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.mobSheet === name);
      });
    }
    if (name === 'spreads') renderSpreadStrip();
    if (name === 'photos') renderPhotoTray();
  }

  // Mount 24-collage + spread catalog into mobile bottom sheet
  if (mobTplContainer) {
    mountTemplatesCatalog(mobTplContainer, closeMobSheet);
  }

  if (mobCapContainer && rightRail) {
    const capPane = rightRail.querySelector('[data-rail-pane="captions"]');
    if (capPane) {
      mobCapContainer.innerHTML = capPane.innerHTML;
      mobCapContainer.querySelectorAll('[data-caption-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.captionPreset;
          const orig = rightRail.querySelector(`[data-caption-preset="${key}"]`);
          if (orig) orig.click();
          closeMobSheet();
        });
      });
    }
  }

  const mobPhotoList = document.getElementById('mob-photo-list');
  if (mobPhotoList) {
    mobPhotoList.addEventListener('click', (e) => {
      const d = e.target.closest('.tray-photo');
      if (!d) return;
      const p = photoLibrary.find((x) => x.id === d.dataset.libId);
      if (!p) return;
      if (e.target.closest('.tray-del')) {
        photoLibrary = photoLibrary.filter((x) => x.id !== p.id);
        renderPhotoTray();
        return;
      }
      const sel = getSelectedItemContext();
      if (sel && sel.item.type === 'photo') {
        sel.item.src = p.src;
        sel.item.imgZoom = 1;
        sel.item.imgPanX = 0;
        sel.item.imgPanY = 0;
        renderPageItems(sel.pageId);
        syncPhotoFloatValues(sel.item);
        saveAlbumData(true);
        closeMobSheet();
        return;
      }
      ensureValidActivePage();
      placePhoto(activePageId, p.src);
      closeMobSheet();
    });
  }

  const mobSpreadList = document.getElementById('mob-spread-list');
  if (mobSpreadList) {
    mobSpreadList.addEventListener('click', (e) => {
      const b = e.target.closest('.spread-thumb');
      if (!b) return;
      goToLeaf(parseInt(b.dataset.leaf, 10));
      closeMobSheet();
    });
  }

  if (mobSheetClose) mobSheetClose.addEventListener('click', closeMobSheet);
  if (mobSheet) mobSheet.addEventListener('pointerdown', (e) => e.stopPropagation());
  if (mobDock) {
    mobDock.addEventListener('pointerdown', (e) => e.stopPropagation());
    mobDock.querySelectorAll('[data-mob-sheet]').forEach((btn) => {
      btn.addEventListener('click', () => openMobSheet(btn.dataset.mobSheet));
    });
    mobDock.querySelectorAll('[data-mob-action="add-text"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeMobSheet();
        const addTextBtn = document.getElementById('add-text-btn');
        if (addTextBtn) addTextBtn.click();
      });
    });
  }

  /* ========================================================================
     Interactive CM Rulers & Draggable Guide Lines (Лінійка та напрямні)
     ======================================================================== */
  var rulersEnabled = false;
  var userGuides = [];
  const toggleRulersBtn = document.getElementById('toggle-rulers-btn');
  const rulersOverlay = document.getElementById('editor-rulers-overlay');
  const rulerTopEl = document.getElementById('ruler-top');
  const rulerLeftEl = document.getElementById('ruler-left');
  const guidesLayerEl = document.getElementById('guides-layer');
  const rulerAddHBtn = document.getElementById('ruler-add-h');
  const rulerAddVBtn = document.getElementById('ruler-add-v');
  const rulerClearBtn = document.getElementById('ruler-clear-all');

  function getSpreadRectInStage() {
    const stageRect = stage.getBoundingClientRect();
    const bw = bookWrapper.offsetWidth || 300;
    const bh = bookWrapper.offsetHeight || 300;
    const isOpen = bookWrapper.classList.contains('state-open');
    const spreadW = isOpen ? bw * 2 : bw;
    const left = (stageRect.width - spreadW) / 2;
    const top = (stageRect.height - bh) / 2;
    return { left, top, width: spreadW, height: bh, pageW: bw, isOpen };
  }

  function renderRulerTicks() {
    if (!rulerTopEl || !rulerLeftEl) return;
    const dim = currentDimCm || [20, 20];
    const W = dim[0];
    const H = dim[1];
    const isOpen = bookWrapper.classList.contains('state-open');
    const totalWcm = isOpen ? W * 2 : W;

    let topHtml = '';
    for (let cm = 0; cm <= totalWcm; cm++) {
      const pct = (cm / totalWcm) * 100;
      const major = cm % 5 === 0 || (isOpen && cm === W);
      const disp = isOpen && cm > W ? cm - W : cm;
      topHtml += `<span class="r-tick r-tick-h${major ? ' is-major' : ''}" style="left:${pct.toFixed(3)}%">`
        + (major && cm < totalWcm ? `<i>${disp}</i>` : '')
        + `</span>`;
    }
    rulerTopEl.innerHTML = topHtml;

    let leftHtml = '';
    for (let cm = 0; cm <= H; cm++) {
      const pct = (cm / H) * 100;
      const major = cm % 5 === 0;
      leftHtml += `<span class="r-tick r-tick-v${major ? ' is-major' : ''}" style="top:${pct.toFixed(3)}%">`
        + (major && cm < H ? `<i>${cm}</i>` : '')
        + `</span>`;
    }
    rulerLeftEl.innerHTML = leftHtml;
  }

  function formatGuideCm(g) {
    const dim = currentDimCm || [20, 20];
    const isOpen = bookWrapper.classList.contains('state-open');
    if (g.axis === 'h') {
      return `${((g.pct / 100) * dim[1]).toFixed(1)} см`;
    }
    const totalW = isOpen ? dim[0] * 2 : dim[0];
    let cm = (g.pct / 100) * totalW;
    if (isOpen && cm > dim[0]) cm -= dim[0];
    return `${cm.toFixed(1)} см`;
  }

  function renderUserGuides() {
    if (!guidesLayerEl) return;
    guidesLayerEl.innerHTML = '';
    userGuides.forEach((g) => {
      const line = document.createElement('div');
      line.className = `user-guide-line user-guide-${g.axis}`;
      line.dataset.guideId = g.id;
      line.title = 'Перетягуйте напрямну · подвійний клік — видалити';
      if (g.axis === 'h') {
        line.style.top = `${g.pct}%`;
      } else {
        line.style.left = `${g.pct}%`;
      }
      const tag = document.createElement('span');
      tag.className = 'user-guide-tag';
      tag.textContent = formatGuideCm(g);
      line.appendChild(tag);
      guidesLayerEl.appendChild(line);
    });
  }

  function syncRulersLayout() {
    if (!rulersOverlay) return;
    const show = rulersEnabled && appMode === 'edit';
    document.body.classList.toggle('is-rulers-on', show);
    rulersOverlay.classList.toggle('is-hidden', !show);
    rulersOverlay.setAttribute('aria-hidden', show ? 'false' : 'true');
    if (!show) return;

    const r = getSpreadRectInStage();
    const rulerSize = 22;
    rulersOverlay.style.left = `${Math.round(r.left - rulerSize)}px`;
    rulersOverlay.style.top = `${Math.round(r.top - rulerSize)}px`;
    rulersOverlay.style.width = `${Math.round(r.width + rulerSize)}px`;
    rulersOverlay.style.height = `${Math.round(r.height + rulerSize)}px`;
    renderRulerTicks();
    renderUserGuides();
  }

  let activeGuideDrag = null;
  function startGuideDrag(guide, e) {
    e.preventDefault();
    e.stopPropagation();
    activeGuideDrag = { guide, pointerId: e.pointerId };
    document.body.classList.add('is-dragging-guide');
  }

  window.addEventListener('pointermove', (e) => {
    if (!activeGuideDrag || e.pointerId !== activeGuideDrag.pointerId) return;
    if (!guidesLayerEl) return;
    const rect = guidesLayerEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const g = activeGuideDrag.guide;
    if (g.axis === 'h') {
      g.pct = Number((((e.clientY - rect.top) / rect.height) * 100).toFixed(2));
    } else {
      g.pct = Number((((e.clientX - rect.left) / rect.width) * 100).toFixed(2));
    }
    const line = guidesLayerEl.querySelector(`.user-guide-line[data-guide-id="${g.id}"]`);
    if (line) {
      if (g.axis === 'h') line.style.top = `${Math.max(-2, Math.min(102, g.pct))}%`;
      else line.style.left = `${Math.max(-2, Math.min(102, g.pct))}%`;
      const tag = line.querySelector('.user-guide-tag');
      if (tag) tag.textContent = formatGuideCm(g);
      line.classList.toggle('is-removing', g.pct < 0 || g.pct > 100);
    }
  });

  window.addEventListener('pointerup', (e) => {
    if (!activeGuideDrag || e.pointerId !== activeGuideDrag.pointerId) return;
    const g = activeGuideDrag.guide;
    activeGuideDrag = null;
    document.body.classList.remove('is-dragging-guide');
    if (g.pct < 0 || g.pct > 100) {
      userGuides = userGuides.filter((x) => x.id !== g.id);
      renderUserGuides();
      showToast('Напрямну видалено');
    } else {
      g.pct = Number(Math.max(0, Math.min(100, g.pct)).toFixed(2));
      renderUserGuides();
    }
  });

  if (rulerTopEl) {
    rulerTopEl.addEventListener('pointerdown', (e) => {
      if (!rulersEnabled || appMode !== 'edit') return;
      const g = { id: 'g_' + Date.now() + '_h', axis: 'h', pct: 2 };
      userGuides.push(g);
      renderUserGuides();
      startGuideDrag(g, e);
    });
  }
  if (rulerLeftEl) {
    rulerLeftEl.addEventListener('pointerdown', (e) => {
      if (!rulersEnabled || appMode !== 'edit') return;
      const g = { id: 'g_' + Date.now() + '_v', axis: 'v', pct: 2 };
      userGuides.push(g);
      renderUserGuides();
      startGuideDrag(g, e);
    });
  }
  if (guidesLayerEl) {
    guidesLayerEl.addEventListener('pointerdown', (e) => {
      const line = e.target.closest('.user-guide-line');
      if (!line) return;
      const g = userGuides.find((x) => x.id === line.dataset.guideId);
      if (g) startGuideDrag(g, e);
    });
    guidesLayerEl.addEventListener('dblclick', (e) => {
      const line = e.target.closest('.user-guide-line');
      if (!line) return;
      e.stopPropagation();
      userGuides = userGuides.filter((x) => x.id !== line.dataset.guideId);
      renderUserGuides();
      showToast('Напрямну видалено');
    });
  }
  if (rulerAddHBtn) {
    rulerAddHBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const count = userGuides.filter((x) => x.axis === 'h').length;
      const pct = Math.min(85, 25 + (count % 5) * 14);
      userGuides.push({ id: 'g_' + Date.now() + '_h', axis: 'h', pct });
      renderUserGuides();
      showToast('Горизонтальну напрямну додано · тягніть її або двічі клікніть, щоб видалити');
    });
  }
  if (rulerAddVBtn) {
    rulerAddVBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const count = userGuides.filter((x) => x.axis === 'v').length;
      const pct = Math.min(88, 25 + (count % 5) * 14);
      userGuides.push({ id: 'g_' + Date.now() + '_v', axis: 'v', pct });
      renderUserGuides();
      showToast('Вертикальну напрямну додано · тягніть її або двічі клікніть, щоб видалити');
    });
  }
  if (rulerClearBtn) {
    rulerClearBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      userGuides = [];
      renderUserGuides();
      showToast('Усі напрямні очищено');
    });
  }
  if (toggleRulersBtn) {
    toggleRulersBtn.addEventListener('click', () => {
      rulersEnabled = !rulersEnabled;
      toggleRulersBtn.classList.toggle('is-active', rulersEnabled);
      toggleRulersBtn.setAttribute('aria-pressed', rulersEnabled ? 'true' : 'false');
      if (rulersEnabled && userGuides.length === 0) {
        // Додаємо 2 стартові напрямні (по центру), щоб одразу було видно, як з ними працювати
        userGuides.push({ id: 'g_init_h', axis: 'h', pct: 50 });
        userGuides.push({ id: 'g_init_v', axis: 'v', pct: 25 });
      }
      document.body.classList.toggle('is-rulers-on', rulersEnabled);
      requestAnimationFrame(syncRulersLayout);
      if (rulersEnabled) {
        showToast('Лінійка увімкнена · тягніть напрямні з лінійки або по макету');
      }
    });
  }
  window.addEventListener('resize', () => { if (rulersEnabled) syncRulersLayout(); });

  // Run initial render & layout AFTER all helpers and DOM refs are initialized
  buildSpreadLeaves(currentPageCount);
  syncAlbumLayout();

  window.ThisPrintBook = {
    syncConfig,
    openFirstSpread: () => goToLeaf(0, false),
  };
})();
