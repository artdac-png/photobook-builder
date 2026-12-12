(() => {
  const frames = Array.from(document.querySelectorAll('.frame'));
  const dots = Array.from(document.querySelectorAll('.frame-dot'));
  const frameCounter = document.getElementById('frameCounter');
  const topBar = document.getElementById('topBar');

  const brandReplayBtn = document.getElementById('brandReplayBtn');
  const replayIntroBtn = document.getElementById('replayIntroBtn');
  const openBookBtn = document.getElementById('openBookBtn');
  const afterCoverNextBtn = document.getElementById('afterCoverNextBtn');
  const afterCoverNextText = document.getElementById('afterCoverNextText');
  const backFromPagesBtn = document.getElementById('backFromPagesBtn');

  const bookMirrors = Array.from(document.querySelectorAll('[data-book-mirror]'));
  const titleMirrors = Array.from(document.querySelectorAll('[data-title-mirror]'));
  const finishTags = Array.from(document.querySelectorAll('[data-finish-tag]'));
  const photoCoverLabels = Array.from(document.querySelectorAll('[data-photocover-label]'));

  const formatBtns = document.querySelectorAll('.format-btn');
  const coverTypeBtns = document.querySelectorAll('.cover-type-btn');
  const swatchBtns = document.querySelectorAll('.swatch-btn');
  const finishBtns = document.querySelectorAll('.finish-btn');
  const filmDots = document.querySelectorAll('.film-dot');
  const presetChips = document.querySelectorAll('.preset-chip');
  const pageTypeBtns = document.querySelectorAll('.page-type-btn');
  const vellumBtns = document.querySelectorAll('.vellum-btn');

  const swatchNameEl = document.getElementById('swatchName');
  const velourSwatchesWrap = document.getElementById('velourSwatchesWrap');
  const photoCoverNote = document.getElementById('photoCoverNote');
  const coverTitleInput = document.getElementById('coverTitleInput');
  const customTextPanel = document.getElementById('customTextPanel');
  const filmColorPicker = document.getElementById('filmColorPicker');
  const catalogPresetsPanel = document.getElementById('catalogPresetsPanel');
  const vellumPreview = document.getElementById('vellumPreview');
  const editorSummaryBadge = document.getElementById('editorSummaryBadge');

  const rightPageGrid = document.getElementById('rightPageGrid');
  const layoutChips = document.querySelectorAll('.tool-chip');
  const photoSlots = document.querySelectorAll('.photo-slot');

  const fontBtns = document.querySelectorAll('.proto-btn[data-font]');
  const btnStyleBtns = document.querySelectorAll('.proto-btn[data-btn-style]');
  const heroStartBtn = document.getElementById('heroStartBtn');

  const config = {
    size: '20 × 20 см',
    coverType: 'velour',
    coverLabel: 'Велюр',
    swatchName: 'Молочний',
    finish: 'engraving',
    finishLabel: 'Гравіювання',
    customText: 'Наша історія',
    catalogPreset: 'Our Story',
    pageType: 'SLIMBOOK',
    vellum: 'З калькою',
  };

  let currentStep = 0;
  const totalSteps = frames.length;

  function syncBookText() {
    const text = config.finish === 'catalog' ? config.catalogPreset : (config.customText || 'Наша історія');
    titleMirrors.forEach((el) => { el.textContent = text; });
  }

  function updateSummary() {
    const isVelour = config.coverType === 'velour';

    swatchNameEl.textContent = isVelour
      ? `Велюр · ${config.swatchName}`
      : config.coverLabel;

    velourSwatchesWrap.classList.toggle('is-hidden', !isVelour);
    photoCoverNote.classList.toggle('is-hidden', isVelour);

    afterCoverNextText.textContent = isVelour ? 'Далі · Оздоблення' : 'Далі · Прошарок';
    backFromPagesBtn.textContent = isVelour ? '← Оздоблення' : '← Покриття';

    const coverShort = isVelour ? `Велюр (${config.finishLabel})` : config.coverLabel;
    editorSummaryBadge.textContent = `${config.size} · ${coverShort} · ${config.pageType} · ${config.vellum}`;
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

    frameCounter.textContent = `0${currentStep + 1} / 0${totalSteps}`;

    if (currentStep === 0) {
      playIntroAnimation();
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    playIntroAnimation();
    updateSummary();
    syncBookText();
    setTimeout(() => topBar.classList.add('is-visible'), 1500);
  });

  document.querySelectorAll('[data-next]').forEach((btn) => {
    btn.addEventListener('click', () => goToStep(currentStep + 1));
  });

  document.querySelectorAll('[data-prev]').forEach((btn) => {
    btn.addEventListener('click', () => goToStep(currentStep - 1));
  });

  // Conditional navigation: skip Velour Finish (step 3) if Matte or Glossy photo cover
  afterCoverNextBtn.addEventListener('click', () => {
    goToStep(config.coverType === 'velour' ? 3 : 4);
  });

  backFromPagesBtn.addEventListener('click', () => {
    goToStep(config.coverType === 'velour' ? 3 : 2);
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const target = Number(dot.dataset.step);
      if (target === 3 && config.coverType !== 'velour') {
        goToStep(4);
        return;
      }
      goToStep(target);
    });
  });

  brandReplayBtn.addEventListener('click', () => goToStep(0));
  replayIntroBtn.addEventListener('click', () => goToStep(0));
  openBookBtn.addEventListener('click', () => goToStep(6));

  // Step 1: Book size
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

      config.swatchName = btn.dataset.name;
      updateSummary();
    });
  });

  // Step 3: Velour finish (4 real options + clean)
  const finishTagLabels = {
    engraving: 'ГРАВІЮВАННЯ',
    film: 'НАПИС ПЛІВКОЮ',
    catalog: 'ТИСНЕННЯ',
  };

  finishBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      finishBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');

      const finish = btn.dataset.finish;
      config.finish = finish;
      config.finishLabel = btn.dataset.label;

      bookMirrors.forEach((book) => { book.dataset.finish = finish; });
      finishTags.forEach((el) => {
        el.textContent = finishTagLabels[finish] || '';
      });

      const showCustomText = finish === 'engraving' || finish === 'film';
      customTextPanel.classList.toggle('is-hidden', !showCustomText);
      filmColorPicker.classList.toggle('is-hidden', finish !== 'film');
      catalogPresetsPanel.classList.toggle('is-hidden', finish !== 'catalog');

      syncBookText();
      updateSummary();
    });
  });

  coverTitleInput.addEventListener('input', (e) => {
    config.customText = e.target.value.trim() || 'Наша історія';
    syncBookText();
  });

  filmDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      filmDots.forEach((d) => d.classList.remove('is-selected'));
      dot.classList.add('is-selected');
      bookMirrors.forEach((book) => { book.dataset.film = dot.dataset.film; });
    });
  });

  presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      presetChips.forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      config.catalogPreset = chip.dataset.preset;
      syncBookText();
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
      config.vellum = hasVellum ? 'З калькою' : 'Без кальки';
      updateSummary();
    });
  });

  // Step 6: Spread layout & local photo preview
  layoutChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      layoutChips.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      rightPageGrid.classList.remove('layout-editorial', 'layout-duo', 'layout-single');
      rightPageGrid.classList.add(`layout-${chip.dataset.layout}`);
    });
  });

  photoSlots.forEach((slot) => {
    const input = slot.querySelector('.slot-input');
    const img = slot.querySelector('.slot-preview');
    input.addEventListener('change', () => {
      const file = input.files && input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        img.src = ev.target.result;
        slot.classList.add('has-photo');
      };
      reader.readAsDataURL(file);
    });
  });

  // Prototype controls
  fontBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      fontBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      document.body.classList.remove('font-marck', 'font-caveat', 'font-bad');
      document.body.classList.add(btn.dataset.font);
      if (currentStep === 0) playIntroAnimation();
    });
  });

  btnStyleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btnStyleBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      heroStartBtn.classList.remove('style-viewfinder', 'style-hairline', 'style-chamfer');
      heroStartBtn.classList.add(btn.dataset.btnStyle);
      if (currentStep !== 0) goToStep(0);
    });
  });

  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement && document.activeElement.tagName;
    const isEditing = tag === 'INPUT' || (document.activeElement && document.activeElement.isContentEditable);
    if (isEditing) return;
    if (e.key === 'ArrowRight') {
      if (currentStep === 2 && config.coverType !== 'velour') goToStep(4);
      else goToStep(currentStep + 1);
    }
    if (e.key === 'ArrowLeft') {
      if (currentStep === 4 && config.coverType !== 'velour') goToStep(2);
      else goToStep(currentStep - 1);
    }
  });
})();
