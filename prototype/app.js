(() => {
  const frames = Array.from(document.querySelectorAll('.frame'));
  const dots = Array.from(document.querySelectorAll('.frame-dot'));
  const frameCounter = document.getElementById('frameCounter');
  const topBar = document.getElementById('topBar');

  const brandReplayBtn = document.getElementById('brandReplayBtn');
  const replayIntroBtn = document.getElementById('replayIntroBtn');
  const openBookBtn = document.getElementById('openBookBtn');

  const bookMirrors = Array.from(document.querySelectorAll('[data-book-mirror]'));
  const titleMirrors = Array.from(document.querySelectorAll('[data-title-mirror]'));

  const formatBtns = document.querySelectorAll('.format-btn');
  const materialBtns = document.querySelectorAll('.material-btn');
  const swatchBtns = document.querySelectorAll('.swatch-btn');
  const finishBtns = document.querySelectorAll('.finish-btn');
  const pageTypeBtns = document.querySelectorAll('.page-type-btn');
  const vellumBtns = document.querySelectorAll('.vellum-btn');

  const swatchNameEl = document.getElementById('swatchName');
  const coverTitleInput = document.getElementById('coverTitleInput');
  const titleInputWrap = document.getElementById('titleInputWrap');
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
    material: 'Льон',
    swatchName: 'Молочний',
    pageType: 'SLIMBOOK',
    vellum: 'З калькою',
  };

  let currentStep = 0;
  const totalSteps = frames.length;

  function updateSummary() {
    swatchNameEl.textContent = `${config.material} · ${config.swatchName}`;
    editorSummaryBadge.textContent = `${config.size} · ${config.pageType} · ${config.vellum}`;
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
    setTimeout(() => topBar.classList.add('is-visible'), 1500);
  });

  document.querySelectorAll('[data-next]').forEach((btn) => {
    btn.addEventListener('click', () => goToStep(currentStep + 1));
  });

  document.querySelectorAll('[data-prev]').forEach((btn) => {
    btn.addEventListener('click', () => goToStep(currentStep - 1));
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => goToStep(Number(dot.dataset.step)));
  });

  brandReplayBtn.addEventListener('click', () => goToStep(0));
  replayIntroBtn.addEventListener('click', () => goToStep(0));
  openBookBtn.addEventListener('click', () => goToStep(6));

  // Step 1: Book size
  formatBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      formatBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');

      const fmt = btn.dataset.format;
      bookMirrors.forEach((book) => {
        book.classList.remove('format-square', 'format-landscape', 'format-portrait');
        book.classList.add(`format-${fmt}`);
      });

      config.size = btn.dataset.short;
      updateSummary();
    });
  });

  // Step 2: Cover material & swatch
  materialBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      materialBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');

      const mat = btn.dataset.material;
      bookMirrors.forEach((book) => { book.dataset.material = mat; });

      config.material = btn.dataset.label;
      updateSummary();
    });
  });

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

  // Step 3: Cover finish (emboss / photo / clean)
  finishBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      finishBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');

      const finish = btn.dataset.finish;
      bookMirrors.forEach((book) => { book.dataset.finish = finish; });
      titleInputWrap.classList.toggle('is-hidden', finish !== 'emboss');
    });
  });

  coverTitleInput.addEventListener('input', (e) => {
    const val = e.target.value.trim() || 'Наша історія';
    titleMirrors.forEach((el) => { el.textContent = val; });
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
    if (e.key === 'ArrowRight') goToStep(currentStep + 1);
    if (e.key === 'ArrowLeft') goToStep(currentStep - 1);
  });
})();
