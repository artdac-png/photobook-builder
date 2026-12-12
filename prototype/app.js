(() => {
  const frames = Array.from(document.querySelectorAll('.frame'));
  const dots = Array.from(document.querySelectorAll('.frame-dot'));
  const frameCounter = document.getElementById('frameCounter');
  const topBar = document.getElementById('topBar');

  const brandReplayBtn = document.getElementById('brandReplayBtn');
  const replayIntroBtn = document.getElementById('replayIntroBtn');
  const openBookBtn = document.getElementById('openBookBtn');
  const closeupBook = document.getElementById('closeupBook');

  // Mirrored book instances across frames 02, 03, 04
  const bookMirrors = Array.from(document.querySelectorAll('[data-book-mirror]'));
  const titleMirrors = Array.from(document.querySelectorAll('[data-title-mirror]'));

  const formatBtns = document.querySelectorAll('.format-btn');
  const swatchBtns = document.querySelectorAll('.swatch-btn');
  const swatchNameEl = document.getElementById('swatchName');
  const coverTitleInput = document.getElementById('coverTitleInput');
  const editorFormatBadge = document.getElementById('editorFormatBadge');

  const rightPageGrid = document.getElementById('rightPageGrid');
  const layoutChips = document.querySelectorAll('.tool-chip');
  const photoSlots = document.querySelectorAll('.photo-slot');
  const fontBtns = document.querySelectorAll('.proto-btn[data-font]');
  const btnStyleBtns = document.querySelectorAll('.proto-btn[data-btn-style]');
  const heroStartBtn = document.getElementById('heroStartBtn');

  let currentStep = 0;
  const totalSteps = frames.length;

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

    // Auto-focus title input gently when arriving on Frame 04 on desktop
    if (currentStep === 3 && window.innerWidth > 720) {
      setTimeout(() => coverTitleInput.focus(), 650);
    }
  }

  // Launch intro on load
  window.addEventListener('DOMContentLoaded', () => {
    playIntroAnimation();
    setTimeout(() => topBar.classList.add('is-visible'), 1600);
  });

  // Next / Prev buttons
  document.querySelectorAll('[data-next]').forEach((btn) => {
    btn.addEventListener('click', () => goToStep(currentStep + 1));
  });

  document.querySelectorAll('[data-prev]').forEach((btn) => {
    btn.addEventListener('click', () => goToStep(currentStep - 1));
  });

  // Chapter dots
  dots.forEach((dot) => {
    dot.addEventListener('click', () => goToStep(Number(dot.dataset.step)));
  });

  // Replay buttons
  brandReplayBtn.addEventListener('click', () => goToStep(0));
  replayIntroBtn.addEventListener('click', () => goToStep(0));

  // Book opening climax transition (Frame 04 -> Frame 05)
  openBookBtn.addEventListener('click', () => {
    closeupBook.classList.add('is-opening');
    setTimeout(() => {
      goToStep(4);
      setTimeout(() => closeupBook.classList.remove('is-opening'), 500);
    }, 360);
  });

  // Format selection (synced across all frames)
  formatBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      formatBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');

      const fmt = btn.dataset.format;
      bookMirrors.forEach((book) => {
        book.classList.remove('format-square', 'format-landscape', 'format-portrait');
        book.classList.add(`format-${fmt}`);
      });

      editorFormatBadge.textContent = btn.dataset.short;
    });
  });

  // Linen swatch selection (synced across all frames + subtle paper mood wash)
  swatchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      swatchBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');

      const swatch = btn.dataset.swatch;
      bookMirrors.forEach((book) => {
        book.dataset.swatch = swatch;
      });

      document.body.dataset.mood = swatch;
      swatchNameEl.textContent = btn.dataset.name;
    });
  });

  // Live embossed title synced across all frames
  coverTitleInput.addEventListener('input', (e) => {
    const val = e.target.value.trim() || 'Наша історія';
    titleMirrors.forEach((el) => {
      el.textContent = val;
    });
  });

  // Allow Enter key on Frame 04 to open the book
  coverTitleInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      openBookBtn.click();
    }
  });

  // Editor spread layout chips
  layoutChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      layoutChips.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');

      rightPageGrid.classList.remove('layout-editorial', 'layout-duo', 'layout-single');
      rightPageGrid.classList.add(`layout-${chip.dataset.layout}`);
    });
  });

  // Local photo upload into spread slots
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

  // Prototype font switcher
  fontBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      fontBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      document.body.classList.remove('font-marck', 'font-caveat', 'font-bad');
      document.body.classList.add(btn.dataset.font);

      if (currentStep === 0) {
        playIntroAnimation();
      }
    });
  });

  // Prototype hero button shape switcher
  btnStyleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btnStyleBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      heroStartBtn.classList.remove('style-viewfinder', 'style-hairline', 'style-chamfer');
      heroStartBtn.classList.add(btn.dataset.btnStyle);

      if (currentStep !== 0) {
        goToStep(0);
      }
    });
  });

  // Keyboard arrows for effortless cinema stepping on desktop
  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement && document.activeElement.tagName;
    const isEditing = tag === 'INPUT' || (document.activeElement && document.activeElement.isContentEditable);
    if (isEditing) return;

    if (e.key === 'ArrowRight') goToStep(currentStep + 1);
    if (e.key === 'ArrowLeft') goToStep(currentStep - 1);
  });
})();
