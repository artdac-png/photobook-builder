(() => {
  const frames = Array.from(document.querySelectorAll('.frame'));
  const dots = Array.from(document.querySelectorAll('.frame-dot'));
  const frameCounter = document.getElementById('frameCounter');
  const topBar = document.getElementById('topBar');

  const brandReplayBtn = document.getElementById('brandReplayBtn');
  const openBookBtn = document.getElementById('openBookBtn');
  const afterCoverNextBtn = document.getElementById('afterCoverNextBtn');
  const afterCoverNextText = document.getElementById('afterCoverNextText');
  const backFromPagesBtn = document.getElementById('backFromPagesBtn');

  const bookMirrors = Array.from(document.querySelectorAll('[data-book-mirror]'));
  const titleMirrors = Array.from(document.querySelectorAll('[data-title-mirror]'));
  const photoCoverLabels = Array.from(document.querySelectorAll('[data-photocover-label]'));
  const windowImgs = Array.from(document.querySelectorAll('[data-window-img]'));
  const windowBoxes = Array.from(document.querySelectorAll('[data-window-box]'));
  const shieldBoxes = Array.from(document.querySelectorAll('[data-shield-box]'));
  const clicheMirrors = Array.from(document.querySelectorAll('[data-cliche-mirror]'));

  const formatBtns = document.querySelectorAll('.format-btn');
  const coverTypeBtns = document.querySelectorAll('.cover-type-btn');
  const swatchBtns = document.querySelectorAll('.swatch-btn');
  const finishBtns = document.querySelectorAll('.finish-btn');
  const shieldDots = document.querySelectorAll('.shield-dot');
  const shieldSizeBtns = document.querySelectorAll('.shield-size-btn');
  const filmDots = document.querySelectorAll('.film-dot');
  const windowSizeBtns = document.querySelectorAll('.window-size-btn');
  const windowPosBtns = document.querySelectorAll('.window-pos-btn');
  const clicheFoilBtns = document.querySelectorAll('.cliche-foil-btn');
  const clichePosBtns = document.querySelectorAll('.cliche-pos-btn');
  const presetChips = document.querySelectorAll('.preset-chip');
  const pageTypeBtns = document.querySelectorAll('.page-type-btn');
  const vellumBtns = document.querySelectorAll('.vellum-btn');
  const pageColorBtns = document.querySelectorAll('.page-color-btn');
  const pageCountSlider = document.getElementById('pageCountSlider');
  const pageCountNumber = document.getElementById('pageCountNumber');
  const pageCountSpreads = document.getElementById('pageCountSpreads');
  const pageCountDecBtn = document.getElementById('pageCountDecBtn');
  const pageCountIncBtn = document.getElementById('pageCountIncBtn');
  const thicknessPagesBar = document.getElementById('thicknessPagesBar');
  const countPresetBtns = document.querySelectorAll('.count-preset-btn');

  const swatchNameEl = document.getElementById('swatchName');
  const velourSwatchesWrap = document.getElementById('velourSwatchesWrap');
  const photoCoverNote = document.getElementById('photoCoverNote');
  const finishEyebrow = document.getElementById('finishEyebrow');
  const finishMetaHint = document.getElementById('finishMetaHint');
  const packagingBtns = document.querySelectorAll('.packaging-btn');
  const boxConfigPanel = document.getElementById('boxConfigPanel');
  const boxPriceBadge = document.getElementById('boxPriceBadge');
  const boxPriceNote = document.getElementById('boxPriceNote');
  const boxSwatchNameEl = document.getElementById('boxSwatchName');
  const boxCoverBtns = document.querySelectorAll('.box-cover-btn');
  const boxSwatchBtns = document.querySelectorAll('.box-swatch-btn');
  const boxFinishBtns = document.querySelectorAll('.box-finish-btn');
  const finalOrderSummary = document.getElementById('finalOrderSummary');
  const orderConfirmNote = document.getElementById('orderConfirmNote');
  const finishOrderBtn = document.getElementById('finishOrderBtn');
  const coverTitleInput = document.getElementById('coverTitleInput');
  const customTextPanel = document.getElementById('customTextPanel');
  const engraveAdjustRow = document.getElementById('engraveAdjustRow');
  const engraveSizeSlider = document.getElementById('engraveSizeSlider');
  const engraveResetPosBtn = document.getElementById('engraveResetPosBtn');
  const coverFontPickerRow = document.getElementById('coverFontPickerRow');
  const coverFontMainLabel = document.getElementById('coverFontMainLabel');
  const coverFontSelect = document.getElementById('coverFontSelect');
  const coverFontSecondaryRow = document.getElementById('coverFontSecondaryRow');
  const coverFontSecondarySelect = document.getElementById('coverFontSecondarySelect');
  const engravePresetsRail = document.getElementById('engravePresetsRail');
  const catalogClichesRail = document.getElementById('catalogClichesRail');
  const engravePresetCards = document.querySelectorAll('.engrave-preset-card');
  const coverBoldBtn = document.getElementById('coverBoldBtn');
  const coverItalicBtn = document.getElementById('coverItalicBtn');
  const coverAlignBtns = document.querySelectorAll('[data-cover-align]');
  const engraveSizeVal = document.getElementById('engraveSizeVal');
  const coverLetterSpacingSlider = document.getElementById('coverLetterSpacingSlider');
  const coverLetterSpacingVal = document.getElementById('coverLetterSpacingVal');
  const coverLineHeightSlider = document.getElementById('coverLineHeightSlider');
  const coverLineHeightVal = document.getElementById('coverLineHeightVal');
  const finishCoverFace = document.getElementById('finishCoverFace');
  const finishDraggableEmboss = document.getElementById('finishDraggableEmboss');
  const allEmbossDisplays = Array.from(document.querySelectorAll('[data-finish-display]'));
  const shieldColorPicker = document.getElementById('shieldColorPicker');
  const filmColorPicker = document.getElementById('filmColorPicker');
  const photoWindowPanel = document.getElementById('photoWindowPanel');
  const coverPhotoWindowInput = document.getElementById('coverPhotoWindowInput');
  const catalogPresetsPanel = document.getElementById('catalogPresetsPanel');
  const vellumPreview = document.getElementById('vellumPreview');
  const editorSummaryBadge = document.getElementById('editorSummaryBadge');

  // Exact book dimensions in cm
  const BOOK_CM = {
    'size-20x20': { w: 20, h: 20 },
    'size-20x26': { w: 20, h: 26 },
    'size-20x30': { w: 20, h: 30 },
    'size-30x20': { w: 30, h: 20 },
    'size-26x26': { w: 26, h: 26 },
    'size-30x30': { w: 30, h: 30 },
  };

  // Exact THIS PRINT catalog clichés with real cm dimensions & vector artwork
  const CLICHES = {
    teplo: {
      label: 'Тепло між рядками', wCm: 11.5, hCm: 1.2,
      svg: `<svg class="cliche-svg" viewBox="0 0 230 24"><text x="115" y="18" text-anchor="middle" fill="currentColor" font-family="Manrope,sans-serif" font-size="17" font-weight="300" letter-spacing="0.5">Тепло між рядками</text></svg>`,
    },
    dytynstvo: {
      label: 'Дитинство', wCm: 11.5, hCm: 1.8,
      svg: `<svg class="cliche-svg" viewBox="0 0 230 36"><text x="115" y="18" text-anchor="middle" fill="currentColor" font-family="Manrope,sans-serif" font-size="18" font-weight="600" letter-spacing="1.5">ДИТИНСТВО</text><text x="115" y="31" text-anchor="middle" fill="currentColor" font-family="Manrope,sans-serif" font-size="8.5" letter-spacing="2.8">загорнуте в обійми</text></svg>`,
    },
    onelove: {
      label: 'ONE LOVE', wCm: 11, hCm: 1.5,
      svg: `<svg class="cliche-svg" viewBox="0 0 220 30"><text x="110" y="23" text-anchor="middle" fill="currentColor" font-family="Manrope,sans-serif" font-size="24" font-weight="700" letter-spacing="2">ONE LOVE</text></svg>`,
    },
    moments: {
      label: 'moments', wCm: 12, hCm: 1.7,
      svg: `<svg class="cliche-svg" viewBox="0 0 240 34"><text x="120" y="25" text-anchor="middle" fill="currentColor" font-family="Cormorant Garamond,Georgia,serif" font-size="30" font-weight="300" letter-spacing="2">moments</text></svg>`,
    },
    'wedding-script': {
      label: 'Wedding day', wCm: 13, hCm: 3.8,
      svg: `<svg class="cliche-svg" viewBox="0 0 260 76"><text x="130" y="52" text-anchor="middle" fill="currentColor" font-family="Marck Script,cursive" font-size="44">Wedding day</text></svg>`,
    },
    'wedding-serif': {
      label: 'Wedding day', wCm: 12, hCm: 1.6,
      svg: `<svg class="cliche-svg" viewBox="0 0 240 32"><text x="120" y="24" text-anchor="middle" fill="currentColor" font-family="Cormorant Garamond,Georgia,serif" font-size="27" font-weight="400" letter-spacing="1">Wedding day</text></svg>`,
    },
    bound: {
      label: 'BOUND BY LOVE', wCm: 12, hCm: 1.0,
      svg: `<svg class="cliche-svg" viewBox="0 0 240 20"><text x="120" y="16" text-anchor="middle" fill="currentColor" font-family="Manrope,sans-serif" font-size="16" font-weight="600" letter-spacing="2.2">BOUND BY LOVE</text></svg>`,
    },
    hands: {
      label: 'Руки з серцем', wCm: 11.8, hCm: 6.1,
      svg: `<svg class="cliche-svg" viewBox="0 0 236 122" fill="none"><path d="M118 22 C113 13, 102 15, 105 24 C107 30, 118 36, 118 36 C118 36, 129 30, 131 24 C134 15, 123 13, 118 22 Z" fill="currentColor"/><path d="M22 68 C46 66, 70 54, 92 52 C102 51, 110 56, 104 62 C96 68, 84 68, 76 74 M22 86 C48 84, 72 88, 92 84 C102 82, 108 76, 102 72" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M214 78 C186 72, 162 56, 134 54 C118 53, 106 58, 106 64 C106 70, 120 72, 136 74 M142 74 C128 80, 118 86, 122 92 C128 97, 148 92, 166 96 C182 100, 198 104, 214 106" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    },
  };

  const config = {
    sizeKey: 'size-20x20',
    size: '20 × 20 см',
    coverType: 'velour',
    coverLabel: 'Велюр',
    swatch: 'milk',
    swatchName: 'Молочний',
    finish: 'engraving',
    finishLabel: 'Гравіювання',
    shieldColor: 'gold',
    shieldWcm: 7,
    shieldHcm: 9,
    filmColor: 'gold',
    windowWcm: 9,
    windowHcm: 11,
    windowPos: 'center',
    clicheId: 'teplo',
    clicheFoil: 'gold',
    clichePos: '2',
    customText: 'Наша історія',
    engravePreset: '',
    engraveTplEdited: false,
    engraveX: 50,
    engraveY: 50,
    engraveSize: 27,
    engraveBoxWidth: 0,
    coverFont: '',
    coverFontSecondary: '',
    coverBold: false,
    coverItalic: false,
    coverAlign: 'center',
    coverLetterSpacing: 0,
    coverLineHeight: 1.18,
    pageType: 'SLIMBOOK',
    hasVellum: true,
    vellum: 'З калькою',
    pageColor: 'white',
    pageColorLabel: 'Білі стор.',
    pageCount: 20,
    packaging: 'box',
    packagingLabel: 'Короб',
    boxCover: 'velour',
    boxCoverLabel: 'Велюр',
    boxSwatch: 'milk',
    boxSwatchName: 'Молочний',
    boxFinish: 'engraving',
    boxFinishLabel: 'Сліпе гравіювання',
  };

  // Aspect ratios of original 1:1 engraving artwork PNG masks (shown until user edits text/font/style)
  const ENGRAVE_PRESET_AR = {
    'engrave-1': 720 / 77,
    'engrave-2': 564 / 133,
    'engrave-3': 512 / 242,
    'engrave-4': 720 / 516,
    'engrave-5': 720 / 568,
    'engrave-6': 491 / 223,
  };

  // Default text & font for each of the 6 editable engraving templates
  const ENGRAVE_TEMPLATE_DEFAULTS = {
    'engrave-1': { text: 'найтепліші моменти життя', font: 'tp-font-champagne-limousines', size: 24 },
    'engrave-2': { text: 'Ти моє серденько', font: 'tp-font-annabelle-cyr', size: 30 },
    'engrave-3': { text: 'МІСЦЕ\nщасливих\nСПОГАДІВ', font: 'tp-font-annabelle-cyr', secFont: 'tp-font-champagne-limousines', size: 26 },
    'engrave-4': { text: 'Ти моє серденько', font: 'tp-font-annabelle-cyr', size: 24 },
    'engrave-5': { text: 'Ти моє серденько', font: 'tp-font-annabelle-cyr', size: 26 },
    'engrave-6': { text: 'Berezovsky\nfamily', font: 'tp-font-discipuli-britannica', size: 32 },
  };

  // Exact THIS PRINT box pricing by book size
  const BOX_PRICES = {
    'size-20x20': 1050,
    'size-20x26': 1299,
    'size-26x26': 1299,
    'size-20x30': 1390,
    'size-30x20': 1390,
    'size-30x30': 1550,
  };

  function getBoxPrice() {
    return BOX_PRICES[config.sizeKey] || 1050;
  }

  function isTextileCover() {
    return config.coverType === 'velour' || config.coverType === 'fabric';
  }

  function syncPhysicalOverlays() {
    const bookDim = BOOK_CM[config.sizeKey] || { w: 20, h: 20 };

    // 1. Exact cm scale & position for Фотовставка
    const winWpct = Math.min(82, (config.windowWcm / bookDim.w) * 100);
    const winHpct = Math.min(82, (config.windowHcm / bookDim.h) * 100);
    windowBoxes.forEach((box) => {
      box.style.width = `${winWpct.toFixed(1)}%`;
      box.style.height = `${winHpct.toFixed(1)}%`;
      box.dataset.wpos = config.windowPos;
    });

    // 1b. Exact cm scale for Шильд (7×9 or 9×11 cm, always centered)
    const shWpct = Math.min(72, (config.shieldWcm / bookDim.w) * 100);
    const shHpct = Math.min(72, (config.shieldHcm / bookDim.h) * 100);
    shieldBoxes.forEach((box) => {
      box.style.width = `${shWpct.toFixed(1)}%`;
      box.style.height = `${shHpct.toFixed(1)}%`;
    });

    // 2. Exact cm scale, artwork, foil color & 4 positions for Тиснення з каталогу
    const cliche = CLICHES[config.clicheId] || CLICHES.teplo;
    const clWpct = Math.min(84, (cliche.wCm / bookDim.w) * 100);
    const clHpct = Math.min(60, (cliche.hCm / bookDim.h) * 100);
    clicheMirrors.forEach((el) => {
      el.innerHTML = cliche.svg;
      el.style.width = `${clWpct.toFixed(1)}%`;
      el.style.height = `${Math.max(clHpct, 7).toFixed(1)}%`;
      el.dataset.cfoil = config.clicheFoil;
      el.dataset.cpos = config.clichePos;
    });

    // 3. Direct Step-3 position, size, hybrid template (1:1 PNG until edited -> live editable) & text formatting
    const customFonts = Array.isArray(window.THISPRINT_FONTS) ? window.THISPRINT_FONTS : [];
    const activeFontObj = config.coverFont ? customFonts.find((f) => f.id === config.coverFont) : null;
    const resolvedFontFamily = activeFontObj ? `'${activeFontObj.family}', var(--font-serif), serif` : '';
    const hasPreset = config.finish === 'engraving' && !!config.engravePreset;
    const useOriginalArt = hasPreset && !config.engraveTplEdited;
    const useEditableTpl = hasPreset && !!config.engraveTplEdited;
    const isTwoFontTpl = config.finish === 'engraving' && config.engravePreset === 'engrave-3';

    if (coverFontSecondaryRow) {
      coverFontSecondaryRow.classList.toggle('is-hidden', !isTwoFontTpl);
    }
    if (coverFontMainLabel) {
      coverFontMainLabel.textContent = isTwoFontTpl ? 'Шрифт (середина)' : 'Шрифт';
    }

    const calcEngraveArtWidthPct = (size) => {
      const s = Math.max(12, Math.min(120, Number(size) || 27));
      if (s <= 27) return Math.round(28 + ((s - 12) / 15) * 28);
      return Math.round(56 + ((s - 27) / 93) * 36);
    };
    const calcEngraveTplWidthPct = (size, artHeavy) => {
      if (!artHeavy) return 94;
      const s = Math.max(12, Math.min(120, Number(size) || 27));
      if (s <= 27) return Math.round(36 + ((s - 12) / 15) * 28);
      return Math.round(64 + ((s - 27) / 93) * 30);
    };

    const presetAr = useOriginalArt ? (ENGRAVE_PRESET_AR[config.engravePreset] || 2) : 2;
    const artWidthPct = calcEngraveArtWidthPct(config.engraveSize);
    const isArtHeavy = config.engravePreset === 'engrave-4' || config.engravePreset === 'engrave-5';
    const tplWidthPct = calcEngraveTplWidthPct(config.engraveSize, isArtHeavy);

    if (engraveSizeVal) {
      engraveSizeVal.textContent = useOriginalArt
        ? `${Math.round((config.engraveSize / 27) * 100)}%`
        : `${config.engraveSize}px`;
    }

    allEmbossDisplays.forEach((box) => {
      box.style.left = `${config.engraveX}%`;
      box.style.top = `${config.engraveY}%`;
      const isHeroCover = box.id === 'finishDraggableEmboss';
      const titleEl = box.querySelector('.book-emboss-title');
      let artEl = box.querySelector('[data-engrave-art]');
      if (!artEl) {
        artEl = document.createElement('span');
        artEl.className = 'book-emboss-art is-hidden';
        artEl.setAttribute('data-engrave-art', '');
        artEl.setAttribute('aria-hidden', 'true');
        box.appendChild(artEl);
      }

      let tplEl = box.querySelector('[data-engrave-tpl]');
      if (!tplEl) {
        tplEl = document.createElement('div');
        tplEl.className = 'book-emboss-tpl is-hidden';
        tplEl.setAttribute('data-engrave-tpl', '');
        box.appendChild(tplEl);
      }

      const lsEm = `${((config.coverLetterSpacing || 0) / 1000).toFixed(3)}em`;
      const lhVal = String(config.coverLineHeight || 1.18);

      if (useOriginalArt) {
        box.classList.add('is-art-mode');
        box.style.width = `${artWidthPct}%`;
        if (titleEl) titleEl.classList.add('is-hidden');
        tplEl.classList.add('is-hidden');
        artEl.classList.remove('is-hidden');
        artEl.style.setProperty('--mask', `url('engravings/${config.engravePreset}.png')`);
        artEl.style.width = '100%';
        artEl.style.aspectRatio = String(presetAr.toFixed(3));
      } else if (useEditableTpl && typeof window.ThisPrintRenderEngraveTpl === 'function') {
        box.classList.add('is-art-mode');
        box.style.width = `${config.engraveBoxWidth > 0 ? config.engraveBoxWidth : tplWidthPct}%`;
        if (titleEl) titleEl.classList.add('is-hidden');
        artEl.classList.add('is-hidden');
        tplEl.classList.remove('is-hidden');
        const fontScale = isHeroCover && window.innerWidth >= 980 ? 1.4 : 0.72;
        window.ThisPrintRenderEngraveTpl(tplEl, config, fontScale);
      } else {
        box.classList.remove('is-art-mode');
        box.style.width = config.engraveBoxWidth > 0 ? `${config.engraveBoxWidth}%` : '';
        artEl.classList.add('is-hidden');
        tplEl.classList.add('is-hidden');
        if (titleEl) {
          titleEl.classList.remove('is-hidden');
          const fontScale = isHeroCover && window.innerWidth >= 980 ? 1.55 : 1;
          titleEl.style.fontSize = `${Math.round(config.engraveSize * fontScale)}px`;
          titleEl.style.fontFamily = config.finish === 'engraving' ? resolvedFontFamily : '';
          titleEl.style.fontWeight = config.coverBold ? '700' : '';
          titleEl.style.fontStyle = config.coverItalic ? 'italic' : 'normal';
          titleEl.style.textAlign = config.coverAlign || 'center';
          titleEl.style.letterSpacing = lsEm;
          titleEl.style.lineHeight = lhVal;
          titleEl.style.whiteSpace = 'pre-line';
        }
      }
    });

    const shieldLsEm = `${((config.coverLetterSpacing || 0) / 1000).toFixed(3)}em`;
    const shieldLhVal = String(config.coverLineHeight || 1.18);
    document.querySelectorAll('.shield-title').forEach((el) => {
      el.style.fontFamily = config.finish === 'shield' ? resolvedFontFamily : '';
      el.style.fontWeight = config.coverBold ? '700' : '';
      el.style.fontStyle = config.coverItalic ? 'italic' : 'normal';
      el.style.textAlign = config.coverAlign || 'center';
      el.style.letterSpacing = shieldLsEm;
      el.style.lineHeight = shieldLhVal;
      el.style.whiteSpace = 'pre-line';
    });
  }

  let currentStep = 0;
  const totalSteps = frames.length;

  function sync3DBook() {
    if (window.ThisPrintBook && typeof window.ThisPrintBook.syncConfig === 'function') {
      window.ThisPrintBook.syncConfig(config);
    }
  }

  function syncBookText() {
    const text = config.customText || 'Наша історія';
    titleMirrors.forEach((el) => { el.textContent = text; });
    syncPhysicalOverlays();
    sync3DBook();
  }

  function updateSummary() {
    const isTextile = isTextileCover();
    const isFabric = config.coverType === 'fabric';

    swatchNameEl.textContent = isTextile
      ? `${config.coverLabel} · ${config.swatchName}`
      : config.coverLabel;

    velourSwatchesWrap.classList.toggle('is-hidden', !isTextile);
    photoCoverNote.classList.toggle('is-hidden', isTextile);

    if (finishEyebrow) {
      finishEyebrow.textContent = isFabric
        ? 'КРОК 03 · ОЗДОБЛЕННЯ ТКАНИНИ'
        : 'КРОК 03 · ОЗДОБЛЕННЯ ВЕЛЮРУ';
    }

    // For Тканина: Шильд, Фотовставка, Тиснення, Плівка, Без оздоблення (Гравіювання недоступне)
    const engraveBtn = document.querySelector('.finish-btn[data-finish="engraving"]');
    if (engraveBtn) {
      engraveBtn.classList.toggle('is-hidden', isFabric);
    }
    if (isFabric && config.finish === 'engraving') {
      const fallbackBtn = document.querySelector('.finish-btn[data-finish="shield"]');
      if (fallbackBtn) {
        fallbackBtn.click();
        return;
      }
    }

    afterCoverNextText.textContent = isTextile ? 'Далі · Оздоблення' : 'Далі · Прошарок';
    backFromPagesBtn.textContent = isTextile ? '← Оздоблення' : '← Покриття';

    const coverShort = isTextile ? `${config.coverLabel} (${config.finishLabel})` : config.coverLabel;
    const dimMatch = String(config.size || '').match(/(\d+)\s*[×x]\s*(\d+)/);
    const spreadDimStr = dimMatch ? `Розворот ${Number(dimMatch[1]) * 2} × ${dimMatch[2]} см` : config.size;
    editorSummaryBadge.textContent = `${config.size} (${spreadDimStr}) · ${coverShort} · ${config.pageType} · ${config.pageCount} стор.`;

    const boxPrice = getBoxPrice();
    if (boxPriceBadge) boxPriceBadge.textContent = `${boxPrice} грн`;
    if (boxPriceNote) {
      boxPriceNote.innerHTML = `Ціна короба під ваш формат ${config.size} — <strong>${boxPrice} грн</strong>`;
    }
    if (boxConfigPanel) {
      boxConfigPanel.classList.toggle('is-hidden', config.packaging !== 'box');
    }
    if (boxSwatchNameEl) {
      boxSwatchNameEl.textContent = config.boxSwatchName;
    }

    if (finalOrderSummary) {
      const coverFull = isTextile
        ? `${config.coverLabel} (${config.swatchName}) · ${config.finishLabel}`
        : config.coverLabel;
      const packagingFull = config.packaging === 'box'
        ? `Короб (${config.boxCoverLabel} · ${config.boxSwatchName} · ${config.boxFinishLabel}, ${boxPrice} грн)`
        : config.packagingLabel;
      finalOrderSummary.innerHTML = `
        <div class="summary-pill"><span>Розмір</span><strong>${config.size}</strong></div>
        <div class="summary-pill"><span>Обкладинка</span><strong>${coverFull}</strong></div>
        <div class="summary-pill"><span>Сторінки</span><strong>${config.pageType} · ${config.pageColorLabel} · ${config.pageCount} стор.</strong></div>
        <div class="summary-pill"><span>Калька</span><strong>${config.vellum}</strong></div>
        <div class="summary-pill"><span>Пакування</span><strong>${packagingFull}</strong></div>
      `;
    }

    syncPhysicalOverlays();
    sync3DBook();
  }

  function playIntroAnimation() {
    const intro = frames[0];
    intro.classList.remove('is-playing');
    void intro.offsetWidth;
    intro.classList.add('is-playing');
  }

  function goToStep(stepIndex) {
    if (stepIndex < 0 || stepIndex >= totalSteps) return;
    currentStep = stepIndex;

    frames.forEach((frame, idx) => {
      frame.classList.toggle('is-active', idx === currentStep);
      frame.classList.toggle('is-past', idx < currentStep);
    });

    dots.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === currentStep);
    });

    const pad = (n) => String(n).padStart(2, '0');
    frameCounter.textContent = `${pad(currentStep + 1)} / ${pad(totalSteps)}`;

    document.body.classList.toggle('is-step-finish', currentStep === 3);
    document.body.classList.toggle('is-step-editor', currentStep === 8);

    if (currentStep === 0) {
      playIntroAnimation();
    }

    if (currentStep === 8) {
      sync3DBook();
    }
  }

  function initApp() {
    playIntroAnimation();
    updateSummary();
    syncBookText();
    setTimeout(() => topBar.classList.add('is-visible'), 1500);
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

  document.querySelectorAll('[data-next]').forEach((btn) => {
    btn.addEventListener('click', () => goToStep(currentStep + 1));
  });

  document.querySelectorAll('[data-prev]').forEach((btn) => {
    btn.addEventListener('click', () => goToStep(currentStep - 1));
  });

  afterCoverNextBtn.addEventListener('click', () => {
    goToStep(isTextileCover() ? 3 : 4);
  });

  backFromPagesBtn.addEventListener('click', () => {
    goToStep(isTextileCover() ? 3 : 2);
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const target = Number(dot.dataset.step);
      if (target === 3 && !isTextileCover()) {
        goToStep(4);
        return;
      }
      goToStep(target);
    });
  });

  brandReplayBtn.addEventListener('click', () => goToStep(0));
  openBookBtn.addEventListener('click', () => goToStep(8));

  // Step 1: Book size (6 real THIS PRINT sizes)
  const sizeClasses = ['format-square', 'size-20x20', 'size-20x26', 'size-20x30', 'size-30x20', 'size-26x26', 'size-30x30'];
  formatBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      formatBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');

      const sizeClass = btn.dataset.format;
      bookMirrors.forEach((book) => {
        book.classList.remove(...sizeClasses);
        book.classList.add(sizeClass);
      });

      config.sizeKey = sizeClass;
      config.size = btn.dataset.short;
      updateSummary();
    });
  });

  // Step 2: Cover type (Matte / Glossy / Velour)
  coverTypeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      coverTypeBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');

      const type = btn.dataset.coverType;
      config.coverType = type;
      config.coverLabel = btn.dataset.label;

      bookMirrors.forEach((book) => { book.dataset.coverType = type; });
      photoCoverLabels.forEach((el) => {
        el.textContent = type === 'gloss' ? 'ГЛЯНЦЕВА ФОТООБКЛАДИНКА' : 'МАТОВА ФОТООБКЛАДИНКА';
      });

      updateSummary();
    });
  });

  // Velour swatch
  swatchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      swatchBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');

      const swatch = btn.dataset.swatch;
      bookMirrors.forEach((book) => { book.dataset.swatch = swatch; });
      document.body.dataset.mood = swatch;

      config.swatch = swatch;
      config.swatchName = btn.dataset.name;
      updateSummary();
    });
  });

  // Step 3: Velour finish (Engraving, Shield, Photo Inset, Film, Catalog, Clean)
  finishBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      finishBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');

      const finish = btn.dataset.finish;
      config.finish = finish;
      config.finishLabel = btn.dataset.label;

      bookMirrors.forEach((book) => { book.dataset.finish = finish; });
      if (finishMetaHint && btn.dataset.hint) {
        finishMetaHint.textContent = btn.dataset.hint;
      }

      const showCustomText = finish === 'engraving' || finish === 'shield' || finish === 'film';
      customTextPanel.classList.toggle('is-hidden', !showCustomText);
      if (engravePresetsRail) {
        engravePresetsRail.classList.toggle('is-hidden', finish !== 'engraving');
      }
      if (catalogClichesRail) {
        catalogClichesRail.classList.toggle('is-hidden', finish !== 'catalog');
      }
      if (engraveAdjustRow) {
        engraveAdjustRow.classList.toggle('is-hidden', finish !== 'engraving' && finish !== 'film');
      }
      if (coverFontPickerRow) {
        coverFontPickerRow.classList.toggle('is-hidden', finish !== 'engraving' && finish !== 'shield');
      }
      shieldColorPicker.classList.toggle('is-hidden', finish !== 'shield');
      filmColorPicker.classList.toggle('is-hidden', finish !== 'film');
      photoWindowPanel.classList.toggle('is-hidden', finish !== 'photo');
      catalogPresetsPanel.classList.toggle('is-hidden', finish !== 'catalog');

      syncBookText();
      updateSummary();
    });
  });

  // Helper to switch hybrid engraving template (1:1 original until user edits text/font/style)
  function setEngravePreset(presetId) {
    config.engravePreset = presetId || '';
    config.engraveTplEdited = false;
    config.coverBold = false;
    config.coverItalic = false;
    config.engraveBoxWidth = 0;
    config.coverLetterSpacing = 0;
    config.coverLineHeight = 1.18;
    if (coverBoldBtn) { coverBoldBtn.classList.remove('is-active'); coverBoldBtn.setAttribute('aria-pressed', 'false'); }
    if (coverItalicBtn) { coverItalicBtn.classList.remove('is-active'); coverItalicBtn.setAttribute('aria-pressed', 'false'); }
    if (coverLetterSpacingSlider) coverLetterSpacingSlider.value = '0';
    if (coverLetterSpacingVal) coverLetterSpacingVal.textContent = '0';
    if (coverLineHeightSlider) coverLineHeightSlider.value = '1.18';
    if (coverLineHeightVal) coverLineHeightVal.textContent = '1.18';

    engravePresetCards.forEach((c) => {
      c.classList.toggle('is-selected', (c.dataset.engravePreset || '') === config.engravePreset);
    });
    const def = ENGRAVE_TEMPLATE_DEFAULTS[config.engravePreset];
    if (def) {
      config.customText = def.text;
      if (coverTitleInput) coverTitleInput.value = def.text;
      if (def.font && coverFontSelect) {
        config.coverFont = def.font;
        coverFontSelect.value = def.font;
        const fObj = Array.isArray(window.THISPRINT_FONTS) ? window.THISPRINT_FONTS.find((f) => f.id === def.font) : null;
        coverFontSelect.style.fontFamily = fObj ? `'${fObj.family}', serif` : '';
      }
      if (coverFontSecondarySelect) {
        config.coverFontSecondary = def.secFont || '';
        coverFontSecondarySelect.value = config.coverFontSecondary;
        const sObj = Array.isArray(window.THISPRINT_FONTS) ? window.THISPRINT_FONTS.find((f) => f.id === config.coverFontSecondary) : null;
        coverFontSecondarySelect.style.fontFamily = sObj ? `'${sObj.family}', sans-serif` : '';
      }
      if (def.size) {
        config.engraveSize = def.size;
        if (engraveSizeSlider) engraveSizeSlider.value = String(def.size);
      }
    }
    syncBookText();
  }

  engravePresetCards.forEach((card) => {
    card.addEventListener('click', () => {
      setEngravePreset(card.dataset.engravePreset || '');
    });
  });

  // Populate custom font dropdowns for Cover Engraving & Shield (excluded for Film & Catalog)
  if (coverFontSelect && Array.isArray(window.THISPRINT_FONTS)) {
    window.THISPRINT_FONTS.forEach((f) => {
      const opt = document.createElement('option');
      opt.value = f.id;
      opt.textContent = f.label;
      opt.style.fontFamily = `'${f.family}', serif`;
      coverFontSelect.appendChild(opt);
      if (coverFontSecondarySelect) {
        coverFontSecondarySelect.appendChild(opt.cloneNode(true));
      }
    });
    coverFontSelect.addEventListener('change', (e) => {
      config.coverFont = e.target.value || '';
      if (config.engravePreset) config.engraveTplEdited = true;
      const activeObj = window.THISPRINT_FONTS.find((f) => f.id === config.coverFont);
      coverFontSelect.style.fontFamily = activeObj ? `'${activeObj.family}', serif` : '';
      syncBookText();
    });
    if (coverFontSecondarySelect) {
      coverFontSecondarySelect.addEventListener('change', (e) => {
        config.coverFontSecondary = e.target.value || '';
        if (config.engravePreset) config.engraveTplEdited = true;
        const activeObj = window.THISPRINT_FONTS.find((f) => f.id === config.coverFontSecondary);
        coverFontSecondarySelect.style.fontFamily = activeObj ? `'${activeObj.family}', sans-serif` : '';
        syncBookText();
      });
    }
  }

  if (coverBoldBtn) {
    coverBoldBtn.addEventListener('click', () => {
      config.coverBold = !config.coverBold;
      if (config.engravePreset) config.engraveTplEdited = true;
      coverBoldBtn.classList.toggle('is-active', config.coverBold);
      coverBoldBtn.setAttribute('aria-pressed', config.coverBold ? 'true' : 'false');
      syncBookText();
    });
  }

  if (coverItalicBtn) {
    coverItalicBtn.addEventListener('click', () => {
      config.coverItalic = !config.coverItalic;
      if (config.engravePreset) config.engraveTplEdited = true;
      coverItalicBtn.classList.toggle('is-active', config.coverItalic);
      coverItalicBtn.setAttribute('aria-pressed', config.coverItalic ? 'true' : 'false');
      syncBookText();
    });
  }

  coverAlignBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      config.coverAlign = btn.dataset.coverAlign || 'center';
      if (config.engravePreset) config.engraveTplEdited = true;
      coverAlignBtns.forEach((b) => {
        const active = b.dataset.coverAlign === config.coverAlign;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      syncBookText();
    });
  });

  coverTitleInput.addEventListener('input', (e) => {
    config.customText = e.target.value.replace(/\r/g, '') || 'Наша історія';
    if (config.engravePreset) config.engraveTplEdited = true;
    syncBookText();
  });

  // Step 3 direct size, spacing & drag-to-position on closeup cover (Engraving & Film)
  if (engraveSizeSlider) {
    engraveSizeSlider.addEventListener('input', (e) => {
      config.engraveSize = Number(e.target.value);
      syncPhysicalOverlays();
      sync3DBook();
    });
  }

  if (coverLetterSpacingSlider) {
    coverLetterSpacingSlider.addEventListener('input', (e) => {
      config.coverLetterSpacing = Number(e.target.value) || 0;
      if (config.engravePreset) config.engraveTplEdited = true;
      if (coverLetterSpacingVal) coverLetterSpacingVal.textContent = String(config.coverLetterSpacing);
      syncBookText();
    });
  }

  if (coverLineHeightSlider) {
    coverLineHeightSlider.addEventListener('input', (e) => {
      config.coverLineHeight = Number(e.target.value) || 1.18;
      if (config.engravePreset) config.engraveTplEdited = true;
      if (coverLineHeightVal) coverLineHeightVal.textContent = config.coverLineHeight.toFixed(2);
      syncBookText();
    });
  }

  if (engraveResetPosBtn) {
    engraveResetPosBtn.addEventListener('click', () => {
      config.engraveX = 50;
      config.engraveY = 50;
      config.engraveSize = 27;
      config.engraveBoxWidth = 0;
      config.coverLetterSpacing = 0;
      config.coverLineHeight = 1.18;
      if (engraveSizeSlider) engraveSizeSlider.value = '27';
      if (coverLetterSpacingSlider) coverLetterSpacingSlider.value = '0';
      if (coverLetterSpacingVal) coverLetterSpacingVal.textContent = '0';
      if (coverLineHeightSlider) coverLineHeightSlider.value = '1.18';
      if (coverLineHeightVal) coverLineHeightVal.textContent = '1.18';
      syncPhysicalOverlays();
      sync3DBook();
    });
  }

  if (finishDraggableEmboss && finishCoverFace) {
    let dragging = false;
    let dragMode = 'move';
    let pointerId = null;
    let startClientX = 0;
    let startClientY = 0;
    let initX = 50;
    let initY = 50;
    let initSize = 27;
    let centerX = 0;
    let centerY = 0;
    let startDist = 40;
    let coverRect = null;

    finishCoverFace.addEventListener('pointerdown', (e) => {
      if (!e.target.closest('#finishDraggableEmboss')) {
        finishDraggableEmboss.classList.remove('is-selected-cover');
      }
    });

    finishDraggableEmboss.addEventListener('pointerdown', (e) => {
      if (config.finish !== 'engraving' && config.finish !== 'film') return;
      e.preventDefault();
      e.stopPropagation();
      dragging = true;
      pointerId = e.pointerId;
      startClientX = e.clientX;
      startClientY = e.clientY;
      initX = config.engraveX;
      initY = config.engraveY;
      initSize = config.engraveSize || 27;
      coverRect = finishCoverFace.getBoundingClientRect();

      const handleEl = e.target.closest('.cover-resize-handle');
      const widthHandleEl = e.target.closest('.cover-width-handle');
      if (handleEl) {
        dragMode = 'resize';
        const boxRect = finishDraggableEmboss.getBoundingClientRect();
        centerX = boxRect.left + boxRect.width / 2;
        centerY = boxRect.top + boxRect.height / 2;
        startDist = Math.max(18, Math.hypot(e.clientX - centerX, e.clientY - centerY));
      } else if (widthHandleEl) {
        dragMode = 'width';
        const boxRect = finishDraggableEmboss.getBoundingClientRect();
        centerX = boxRect.left + boxRect.width / 2;
        centerY = boxRect.top + boxRect.height / 2;
        if (config.engravePreset && !config.engraveTplEdited) {
          config.engraveTplEdited = true;
          syncPhysicalOverlays();
        }
      } else {
        dragMode = 'move';
      }

      finishDraggableEmboss.classList.add('is-dragging', 'is-selected-cover');
      finishDraggableEmboss.setPointerCapture(e.pointerId);
    });

    finishDraggableEmboss.addEventListener('pointermove', (e) => {
      if (!dragging || e.pointerId !== pointerId || !coverRect) return;

      if (dragMode === 'width') {
        const halfW = Math.abs(e.clientX - centerX);
        const nextW = Math.max(20, Math.min(94, Math.round(((halfW * 2) / coverRect.width) * 100)));
        if (nextW !== config.engraveBoxWidth) {
          config.engraveBoxWidth = nextW;
          syncPhysicalOverlays();
        }
        return;
      }

      if (dragMode === 'resize') {
        const curDist = Math.max(10, Math.hypot(e.clientX - centerX, e.clientY - centerY));
        const scale = curDist / startDist;
        const hasPreset = config.finish === 'engraving' && !!config.engravePreset;
        const isArtHeavy = config.engravePreset === 'engrave-4' || config.engravePreset === 'engrave-5';
        let nextSize;
        if (hasPreset && !config.engraveTplEdited) {
          const initW = initSize <= 27
            ? 28 + ((initSize - 12) / 15) * 28
            : 56 + ((initSize - 27) / 93) * 36;
          const targetW = Math.max(28, Math.min(92, initW * scale));
          nextSize = targetW <= 56
            ? Math.round(12 + ((targetW - 28) / 28) * 15)
            : Math.round(27 + ((targetW - 56) / 36) * 93);
        } else if (hasPreset && config.engraveTplEdited && isArtHeavy) {
          const initW = initSize <= 27
            ? 36 + ((initSize - 12) / 15) * 28
            : 64 + ((initSize - 27) / 93) * 30;
          const targetW = Math.max(36, Math.min(94, initW * scale));
          nextSize = targetW <= 64
            ? Math.round(12 + ((targetW - 36) / 28) * 15)
            : Math.round(27 + ((targetW - 64) / 30) * 93);
        } else {
          nextSize = Math.round(initSize * scale);
        }
        nextSize = Math.max(12, Math.min(120, nextSize));
        if (nextSize !== config.engraveSize) {
          config.engraveSize = nextSize;
          if (engraveSizeSlider) engraveSizeSlider.value = String(nextSize);
          syncPhysicalOverlays();
        }
        return;
      }

      const dxPct = ((e.clientX - startClientX) / coverRect.width) * 100;
      const dyPct = ((e.clientY - startClientY) / coverRect.height) * 100;

      let x = initX + dxPct;
      let y = initY + dyPct;

      // Soft snap to visual center
      if (Math.abs(x - 50) < 2.5) x = 50;
      if (Math.abs(y - 50) < 2.5) y = 50;

      config.engraveX = Math.max(14, Math.min(86, Number(x.toFixed(1))));
      config.engraveY = Math.max(12, Math.min(88, Number(y.toFixed(1))));
      syncPhysicalOverlays();
    });

    const endDrag = (e) => {
      if (!dragging || e.pointerId !== pointerId) return;
      dragging = false;
      dragMode = 'move';
      pointerId = null;
      coverRect = null;
      finishDraggableEmboss.classList.remove('is-dragging');
      sync3DBook();
    };

    finishDraggableEmboss.addEventListener('pointerup', endDrag);
    finishDraggableEmboss.addEventListener('pointercancel', endDrag);
  }

  shieldDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      shieldDots.forEach((d) => d.classList.remove('is-selected'));
      dot.classList.add('is-selected');
      config.shieldColor = dot.dataset.shield;
      bookMirrors.forEach((book) => { book.dataset.shield = dot.dataset.shield; });
      sync3DBook();
    });
  });

  shieldSizeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      shieldSizeBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      config.shieldWcm = Number(btn.dataset.swcm);
      config.shieldHcm = Number(btn.dataset.shcm);
      syncPhysicalOverlays();
    });
  });

  filmDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      filmDots.forEach((d) => d.classList.remove('is-selected'));
      dot.classList.add('is-selected');
      config.filmColor = dot.dataset.film;
      bookMirrors.forEach((book) => { book.dataset.film = dot.dataset.film; });
      sync3DBook();
    });
  });

  if (coverPhotoWindowInput) {
    coverPhotoWindowInput.addEventListener('change', () => {
      const file = coverPhotoWindowInput.files && coverPhotoWindowInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        windowImgs.forEach((img) => {
          img.src = ev.target.result;
          if (img.parentElement) img.parentElement.classList.add('has-img');
        });
      };
      reader.readAsDataURL(file);
    });
  }

  // Photo inset size & placement
  windowSizeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      windowSizeBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      config.windowWcm = Number(btn.dataset.wcm);
      config.windowHcm = Number(btn.dataset.hcm);
      syncPhysicalOverlays();
    });
  });

  windowPosBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      windowPosBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      config.windowPos = btn.dataset.wpos;
      syncPhysicalOverlays();
    });
  });

  // Catalog clichés: exact cliché, foil color (gold/silver), 4 positions
  clicheFoilBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      clicheFoilBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      config.clicheFoil = btn.dataset.cfoil;
      syncPhysicalOverlays();
    });
  });

  clichePosBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      clichePosBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      config.clichePos = btn.dataset.cpos;
      syncPhysicalOverlays();
    });
  });

  presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      presetChips.forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      config.clicheId = chip.dataset.cliche;
      syncPhysicalOverlays();
    });
  });

  // Step 4: Page core (SLIMBOOK vs PREMIUM)
  pageTypeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      pageTypeBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      config.pageType = btn.dataset.pageType;
      updateSummary();
    });
  });

  // Step 5: Vellum (Калька)
  vellumBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      vellumBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');

      const hasVellum = btn.dataset.vellum === 'yes';
      vellumPreview.classList.toggle('is-with-vellum', hasVellum);
      config.hasVellum = hasVellum;
      config.vellum = hasVellum ? 'З калькою' : 'Без кальки';
      updateSummary();
    });
  });

  // Step 6: Page color (White vs Black)
  pageColorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      pageColorBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      config.pageColor = btn.dataset.pageColor;
      config.pageColorLabel = btn.dataset.label;
      updateSummary();
    });
  });

  // Step 7: Page count (10–140, even steps of 2)
  function setPageCount(val) {
    let clamped = Math.max(10, Math.min(140, Math.round(Number(val) / 2) * 2));
    if (Number.isNaN(clamped)) clamped = 20;
    config.pageCount = clamped;

    if (pageCountSlider) pageCountSlider.value = String(clamped);
    if (pageCountNumber) pageCountNumber.textContent = String(clamped);
    if (pageCountSpreads) {
      const spreads = clamped / 2;
      pageCountSpreads.textContent = `сторінок · ${spreads} розворотів`;
    }
    if (thicknessPagesBar) {
      const factor = config.pageType === 'PREMIUM' ? 1.25 : 1;
      const px = Math.round((8 + ((clamped - 10) / 130) * 44) * factor);
      thicknessPagesBar.style.height = `${px}px`;
    }
    countPresetBtns.forEach((b) => {
      b.classList.toggle('is-selected', Number(b.dataset.pages) === clamped);
    });
    updateSummary();
  }

  if (pageCountSlider) {
    pageCountSlider.addEventListener('input', (e) => setPageCount(e.target.value));
  }
  if (pageCountDecBtn) {
    pageCountDecBtn.addEventListener('click', () => setPageCount(config.pageCount - 2));
  }
  if (pageCountIncBtn) {
    pageCountIncBtn.addEventListener('click', () => setPageCount(config.pageCount + 2));
  }
  countPresetBtns.forEach((btn) => {
    btn.addEventListener('click', () => setPageCount(btn.dataset.pages));
  });

  // Step 9: Packaging (Короб / Мішечок / Без пакування) + Box Configurator
  packagingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      packagingBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      config.packaging = btn.dataset.packaging;
      config.packagingLabel = btn.dataset.label;
      if (orderConfirmNote) orderConfirmNote.classList.add('is-hidden');
      updateSummary();
    });
  });

  function syncBoxFinishOptions() {
    let activeStillVisible = false;
    boxFinishBtns.forEach((btn) => {
      const allowed = btn.dataset.allowed;
      const ok = allowed === 'both' || allowed === config.boxCover;
      btn.classList.toggle('is-hidden', !ok);
      if (ok && btn.dataset.boxFinish === config.boxFinish) {
        activeStillVisible = true;
      }
    });
    if (!activeStillVisible) {
      const firstAllowed = Array.from(boxFinishBtns).find((b) => !b.classList.contains('is-hidden'));
      if (firstAllowed) {
        boxFinishBtns.forEach((b) => b.classList.remove('is-selected'));
        firstAllowed.classList.add('is-selected');
        config.boxFinish = firstAllowed.dataset.boxFinish;
        config.boxFinishLabel = firstAllowed.dataset.label;
      }
    }
  }

  boxCoverBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      boxCoverBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      config.boxCover = btn.dataset.boxCover;
      config.boxCoverLabel = btn.dataset.label;
      syncBoxFinishOptions();
      if (orderConfirmNote) orderConfirmNote.classList.add('is-hidden');
      updateSummary();
    });
  });

  boxSwatchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      boxSwatchBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      config.boxSwatch = btn.dataset.boxSwatch;
      config.boxSwatchName = btn.dataset.name;
      if (orderConfirmNote) orderConfirmNote.classList.add('is-hidden');
      updateSummary();
    });
  });

  boxFinishBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      boxFinishBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      config.boxFinish = btn.dataset.boxFinish;
      config.boxFinishLabel = btn.dataset.label;
      if (orderConfirmNote) orderConfirmNote.classList.add('is-hidden');
      updateSummary();
    });
  });

  if (finishOrderBtn && orderConfirmNote) {
    finishOrderBtn.addEventListener('click', () => {
      orderConfirmNote.classList.remove('is-hidden');
      try {
        localStorage.setItem('thisprint_order_config_v1', JSON.stringify(config));
      } catch (e) {}
    });
  }

  // Keyboard arrows step frames on non-3D frames (Frame 09 / step 8 handles its own 3D page turning)
  window.addEventListener('keydown', (e) => {
    if (currentStep === 8) return;
    const tag = document.activeElement && document.activeElement.tagName;
    const isEditing = tag === 'INPUT' || (document.activeElement && document.activeElement.isContentEditable);
    if (isEditing) return;
    if (e.key === 'ArrowRight') {
      if (currentStep === 2 && !isTextileCover()) goToStep(4);
      else goToStep(currentStep + 1);
    }
    if (e.key === 'ArrowLeft') {
      if (currentStep === 4 && !isTextileCover()) goToStep(2);
      else goToStep(currentStep - 1);
    }
  });
})();
