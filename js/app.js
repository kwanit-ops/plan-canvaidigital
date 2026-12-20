/**
 * Canva Digital AI — Interactive Slide Deck Controller
 */
(() => {
  'use strict';

  const { COURSE_META, SLIDES } = window.CANVA_COURSE;

  let currentIndex = 0;
  let dockIdleTimer = null;
  let toastTimer = null;
  let transitionCleanupTimer = null;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const stageEl = document.getElementById('slideStage');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const counterEl = document.getElementById('slideCounter');
  const dockProgress = document.getElementById('dockProgress');
  const dockProgressFill = document.getElementById('dockProgressFill');
  const dockTooltip = document.getElementById('dockTooltip');
  const overviewBtn = document.getElementById('overviewBtn');
  const overviewDrawer = document.getElementById('overviewDrawer');
  const overviewGrid = document.getElementById('overviewGrid');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const slideOnlyBtn = document.getElementById('slideOnlyBtn');
  const fullscreenLabel = fullscreenBtn.querySelector('.dock-btn-label');
  const slideOnlyLabel = slideOnlyBtn.querySelector('.dock-btn-label');
  const presentToast = document.getElementById('presentToast');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeLightboxBtn = document.getElementById('closeLightboxBtn');

  function renderCoverSlide(slide) {
    return `
      <section class="cover-bg relative flex h-full w-full flex-col justify-between gap-[clamp(8px,1.4vh,20px)] overflow-y-auto overflow-x-hidden px-[clamp(16px,4vw,56px)] py-[clamp(12px,2.2vh,40px)] text-white">
        <div class="pointer-events-none absolute inset-0 overflow-hidden">
          <div class="absolute -right-[12%] -top-[20%] aspect-square w-[44%] rounded-full bg-[radial-gradient(circle,rgba(0,196,204,0.4)_0%,transparent_68%)] blur-[4px]"></div>
          <div class="absolute -bottom-[24%] -left-[10%] aspect-square w-[40%] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.34)_0%,transparent_70%)] blur-[4px]"></div>
          <div class="absolute -right-[8%] -top-[12%] aspect-square w-[54%] rounded-full border border-white/10 shadow-[inset_0_0_0_42px_rgba(255,255,255,0.02)]"></div>
          <div class="cover-grid-pattern absolute inset-0 opacity-30"></div>
        </div>

        <header class="relative z-[2] flex shrink-0 flex-wrap items-center justify-between gap-2 sm:flex-nowrap sm:gap-3">
          <div class="inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[clamp(11px,0.95vw,15px)] font-medium text-white backdrop-blur-md sm:px-3.5 sm:py-1.5">
            <span class="h-2 w-2 shrink-0 rounded-full bg-teal-300 shadow-[0_0_12px_#5eead4]"></span>
            <span>វគ្គសិក្សាបច្ចេកវិទ្យាឌីជីថល និងបញ្ញាសិប្បនិម្មិត</span>
          </div>
          <span class="shrink-0 whitespace-nowrap rounded-full border border-white/20 bg-slate-900/35 px-3 py-1 text-[clamp(10.5px,0.9vw,14px)] font-medium text-sky-100 sm:px-3.5 sm:py-1.5">
            ${COURSE_META.taskLabel}
          </span>
        </header>

        <div class="relative z-[2] m-auto flex min-h-0 max-w-[min(860px,100%)] flex-col items-center justify-center text-center">
          <div class="mb-[clamp(10px,1.5vh,20px)] flex flex-col items-center gap-[clamp(10px,1.5vh,20px)]">
            <div class="relative h-[clamp(64px,6.8vw,114px)] w-[clamp(64px,6.8vw,114px)] shrink-0 drop-shadow-[0_14px_32px_rgba(0,196,204,0.42)]" aria-label="Canva Logo">
              <svg class="block h-full w-full" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Canva">
                <defs>
                  <linearGradient id="canvaBrandGrad" x1="12%" y1="12%" x2="88%" y2="88%">
                    <stop offset="0%" stop-color="#00C4CC" />
                    <stop offset="52%" stop-color="#2B7CE9" />
                    <stop offset="100%" stop-color="#7D2AE8" />
                  </linearGradient>
                </defs>
                <circle cx="60" cy="60" r="56" fill="url(#canvaBrandGrad)" stroke="rgba(255,255,255,0.45)" stroke-width="3" />
                <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.5" />
                <text
                  x="60"
                  y="72"
                  text-anchor="middle"
                  fill="#ffffff"
                  font-family="'Pacifico', cursive, Georgia, serif"
                  font-size="33"
                  letter-spacing="0.4"
                >Canva</text>
              </svg>
              <span class="absolute -right-1.5 -top-1 rounded-full border-2 border-white bg-gradient-to-br from-yellow-300 via-pink-400 to-purple-500 px-2 py-0.5 text-[clamp(11px,0.9vw,13px)] font-bold tracking-wider text-slate-900 shadow-lg">
                AI
              </span>
            </div>
            <div>
              <span class="mb-1.5 inline-flex items-center gap-1.5 text-[clamp(12.5px,1.05vw,16px)] font-medium text-cyan-200">
                &#10022; ឯកសារបង្រៀនឌីជីថលជាភាសាខ្មែរ
              </span>
              <h1 class="text-[clamp(32px,4.8vw,76px)] font-bold leading-[1.08] tracking-tight drop-shadow-[0_8px_28px_rgba(15,23,42,0.28)]">
                Canva <span class="cover-title-ai">Digital AI</span>
              </h1>
            </div>
          </div>

          <p class="mb-[clamp(12px,2vh,26px)] max-w-[min(740px,100%)] text-[clamp(13.5px,1.3vw,21px)] font-normal leading-[1.65] text-white/90">
            ${slide.subtitle}
          </p>

          <div class="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              data-jump-slide="2"
              class="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-br from-[#00c4cc] to-sky-400 px-[clamp(18px,1.8vw,26px)] py-[clamp(9px,1.1vh,13px)] text-[clamp(13px,1.08vw,16.5px)] font-bold text-sky-950 shadow-[0_10px_24px_rgba(0,196,204,0.35)] transition hover:-translate-y-0.5 hover:brightness-105"
            >
              ចាប់ផ្ដើមមេរៀន &#8594;
            </button>
            <button
              type="button"
              data-jump-slide="1"
              class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-white/15 px-[clamp(16px,1.5vw,22px)] py-[clamp(9px,1.1vh,13px)] text-[clamp(13px,1.05vw,16px)] font-semibold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/25"
            >
              មាតិកាមេរៀន (៨ ផ្នែក)
            </button>
            <span class="rounded-full border border-white/20 bg-white/10 px-3.5 py-[clamp(7px,0.9vh,10px)] text-[clamp(11.5px,0.95vw,14px)] font-medium text-sky-100">
              ៤០ រូបភាពអនុវត្តពិត
            </span>
          </div>
        </div>

        <footer class="relative z-[2] grid shrink-0 grid-cols-1 gap-3.5 border-t border-white/20 pt-[clamp(8px,1.2vh,14px)] md:grid-cols-2">
          <div class="flex items-center gap-3 rounded-[14px] border border-white/20 bg-slate-900/30 px-4 py-[clamp(8px,1vh,12px)] backdrop-blur-sm">
            <div class="flex h-[clamp(36px,3vw,44px)] w-[clamp(36px,3vw,44px)] shrink-0 items-center justify-center rounded-xl border border-white/20 bg-gradient-to-br from-cyan-400/30 to-purple-600/35 text-sky-100" aria-hidden="true">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div>
              <div class="mb-0.5 text-[clamp(11px,0.88vw,13px)] text-sky-200">បង្រៀនដោយ</div>
              <div class="text-[clamp(13.5px,1.18vw,18px)] font-semibold leading-[1.38] text-white">${COURSE_META.instructor}</div>
            </div>
          </div>

          <div class="flex items-center gap-3 rounded-[14px] border border-white/20 bg-slate-900/30 px-4 py-[clamp(8px,1vh,12px)] backdrop-blur-sm">
            <div class="flex h-[clamp(36px,3vw,44px)] w-[clamp(36px,3vw,44px)] shrink-0 items-center justify-center rounded-xl border border-white/20 bg-gradient-to-br from-cyan-400/30 to-purple-600/35 text-sky-100" aria-hidden="true">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
            <div>
              <div class="mb-0.5 text-[clamp(11px,0.88vw,13px)] text-sky-200">គ្រឹះស្ថានបណ្ដុះបណ្ដាល</div>
              <div class="text-[clamp(13.5px,1.18vw,18px)] font-semibold leading-[1.38] text-white">${COURSE_META.institution}</div>
            </div>
          </div>
        </footer>
      </section>
    `;
  }

  function renderSlideHeader(slide) {
    return `
      <header class="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-[clamp(16px,2.5vw,36px)] py-[clamp(12px,1.5vw,22px)] md:flex-nowrap">
        <div class="flex min-w-0 items-center gap-3.5">
          <span class="canva-gradient shrink-0 rounded-[11px] px-3.5 py-1.5 text-[clamp(12px,1.05vw,15px)] font-bold text-white shadow-[0_6px_16px_rgba(125,42,232,0.24)]">
            ស្លាយទី ${slide.number}
          </span>
          <div class="min-w-0">
            <h1 class="text-[clamp(17px,1.7vw,28px)] font-bold leading-[1.35] text-[#13192b]">${slide.title}</h1>
            <p class="text-[clamp(12px,0.98vw,15.5px)] leading-[1.4] text-slate-500">${slide.subtitle}</p>
          </div>
        </div>
        <span class="shrink-0 whitespace-nowrap rounded-full border border-purple-200 bg-purple-100 px-3 py-1.5 text-[clamp(11px,0.9vw,13px)] font-semibold text-purple-800">
          ${slide.topic}
        </span>
      </header>
    `;
  }

  function renderTocSlide(slide) {
    const cardsHtml = slide.modules
      .map(
        (item, i) => `
        <button
          type="button"
          class="toc-card group flex cursor-pointer items-center gap-[clamp(12px,1.4vw,18px)] rounded-2xl border border-slate-200 bg-white px-[clamp(14px,1.6vw,22px)] py-[clamp(12px,1.4vh,18px)] text-left shadow-[0_4px_16px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:border-[#7d2ae8] hover:shadow-[0_10px_26px_rgba(125,42,232,0.14)]"
          style="--stagger: ${i}"
          data-jump-slide="${item.slideIndex}"
          title="ចុចដើម្បីបើក ${item.step}"
        >
          <span class="canva-gradient flex h-[clamp(40px,3.4vw,52px)] w-[clamp(40px,3.4vw,52px)] shrink-0 items-center justify-center rounded-[14px] text-[clamp(15px,1.3vw,19px)] font-bold text-white shadow-[0_6px_16px_rgba(125,42,232,0.22)]">
            0${i + 1}
          </span>
          <div class="min-w-0 flex-1">
            <div class="mb-1 flex flex-wrap items-center gap-2">
              <span class="rounded-full border border-violet-200 bg-violet-50 px-2.5 py-0.5 text-[clamp(11px,0.9vw,13px)] font-bold text-violet-700">
                ${item.step}
              </span>
              <span class="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[clamp(10.5px,0.85vw,12px)] text-slate-600">
                ${item.images}
              </span>
            </div>
            <div class="text-[clamp(13.5px,1.15vw,17.5px)] font-semibold leading-[1.45] text-[#13192b]">
              ${item.label}
            </div>
          </div>
          <span class="shrink-0 text-lg font-bold text-[#7d2ae8] transition group-hover:translate-x-1" aria-hidden="true">&#8594;</span>
        </button>`
      )
      .join('');

    return `
      <section class="flex h-full w-full flex-col bg-slate-50">
        ${renderSlideHeader(slide)}

        <div class="flex min-h-0 flex-1 flex-col gap-[clamp(12px,1.5vh,20px)] overflow-y-auto bg-gradient-to-b from-slate-50 to-indigo-50 px-[clamp(16px,2.8vw,38px)] py-[clamp(14px,2vw,28px)] md:justify-between">
          <div class="grid shrink-0 grid-cols-1 gap-[clamp(10px,1.3vw,18px)] md:min-h-0 md:flex-1 md:grid-cols-2">
            ${cardsHtml}
          </div>
          <footer class="flex shrink-0 flex-col items-start justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[clamp(12px,0.95vw,14px)] text-slate-600 sm:flex-row sm:items-center sm:gap-3">
            <span>រូបភាពមេរៀនសរុប <strong>1.png – 39.png</strong> (រួមទាំង <strong>7.1.png</strong>) • <strong>៤២ ស្លាយ</strong></span>
            <strong>ចុចលើមេរៀនណាមួយដើម្បីបើកផ្ទាល់ &#8594;</strong>
          </footer>
        </div>
      </section>
    `;
  }

  function renderLessonSlide(slide) {
    const stepsHtml = slide.steps
      .map(
        (stepText, idx) => `
        <li
          data-focus-step="${idx}"
          style="--stagger: ${idx}"
          class="focus-step flex cursor-pointer items-start gap-2.5 rounded-xl px-3 py-[clamp(6px,0.9vh,13px)]"
          title="ចុចដើម្បីបន្លិចជំហានទី ${idx + 1}"
        >
          <span class="focus-step-num mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#7d2ae8] to-blue-600 text-[13px] font-bold text-white shadow-[0_4px_10px_rgba(125,42,232,0.22)] transition">
            ${idx + 1}
          </span>
          <div class="step-content text-[clamp(12.2px,1.02vw,18.6px)] leading-[1.66] text-[#13192b]">${stepText}</div>
        </li>`
      )
      .join('');

    return `
      <section class="flex h-full w-full flex-col bg-slate-50">
        ${renderSlideHeader(slide)}

        <div class="lesson-body grid min-h-0 flex-1 auto-rows-max grid-cols-1 gap-[clamp(14px,1.8vw,28px)] px-[clamp(16px,2.5vw,36px)] py-[clamp(14px,1.8vw,26px)] md:grid-cols-[1.18fr_1.02fr] md:grid-rows-[minmax(0,1fr)]">
          <div class="media-slot flex w-full min-h-0 items-center justify-center md:h-full">
            <div class="flex max-w-full flex-col rounded-[18px] border border-slate-200 bg-white p-3 shadow-[0_8px_24px_rgba(15,23,42,0.08)] md:max-h-full">
              <div
                class="media-frame group relative flex cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                data-zoom-src="${slide.image}"
                data-zoom-caption="ស្លាយទី ${slide.number}៖ ${slide.title} (${slide.image})"
              >
                <img src="${slide.image}" alt="${slide.imageAlt}" class="media-fit-img block object-contain transition duration-200 group-hover:scale-[1.012] max-md:max-h-[45vh] max-md:max-w-full" />
                <span class="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/80 px-2.5 py-1 text-xs text-white backdrop-blur-sm">
                  &#128269; ចុចដើម្បីពង្រីក
                </span>
              </div>
              <div class="flex items-center justify-between gap-2.5 px-1 pb-0.5 pt-2.5 text-[clamp(11.5px,0.92vw,13.5px)] text-slate-500">
                <span>រូបភាពបង្ហាញជាក់ស្ដែងពីកម្មវិធី Canva</span>
                <span class="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-700">${slide.image}</span>
              </div>
            </div>
          </div>

          <div class="flex min-h-0 flex-col px-1 py-0.5 md:overflow-y-auto">
            <div class="my-auto flex flex-col gap-[clamp(9px,1.5vh,22px)]">
              <p class="px-2 text-[clamp(12.5px,1.04vw,19px)] leading-[1.66] text-slate-600">
                ${slide.intro}
              </p>
              <ol class="flex list-none flex-col gap-[clamp(4px,0.7vh,8px)]">
                ${stepsHtml}
              </ol>
              <div class="flex items-start gap-2.5 border-t border-slate-200/90 px-2 pt-2.5 text-[clamp(12px,0.98vw,17px)] leading-[1.64] text-slate-600">
                <span class="shrink-0 text-base leading-[1.4]" aria-hidden="true">&#128161;</span>
                <div><strong class="text-slate-900">ចំណុចសំខាន់៖</strong> ${slide.tip}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function setFocusedStep(targetIdx) {
    const items = Array.from(stageEl.querySelectorAll('.slide-layer:not(.slide-exiting) [data-focus-step]'));
    if (!items.length) return;

    if (targetIdx === null) {
      items.forEach((el) => {
        el.classList.remove('is-focused');
      });
      return;
    }

    const current = items[targetIdx];
    if (!current) return;

    if (current.classList.contains('is-focused')) {
      setFocusedStep(null);
      return;
    }

    items.forEach((el, idx) => {
      el.classList.toggle('is-focused', idx === targetIdx);
    });
  }

  function wireSlideInteractions(container) {
    container.querySelectorAll('[data-jump-slide]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetIdx = parseInt(btn.dataset.jumpSlide, 10);
        if (!Number.isNaN(targetIdx)) {
          goToSlide(targetIdx);
        }
      });
    });

    container.querySelectorAll('[data-focus-step]').forEach((item) => {
      item.addEventListener('click', () => {
        const stepIdx = parseInt(item.dataset.focusStep, 10);
        if (!Number.isNaN(stepIdx)) {
          setFocusedStep(stepIdx);
        }
      });
    });

    const zoomBox = container.querySelector('.media-frame');
    if (zoomBox) {
      zoomBox.addEventListener('click', () => {
        openLightbox(zoomBox.dataset.zoomSrc, zoomBox.dataset.zoomCaption);
      });
    }
  }

  function renderSlide(index, direction = 'none') {
    const slide = SLIDES[index];
    let slideHtml;
    if (slide.type === 'cover') {
      slideHtml = renderCoverSlide(slide);
    } else if (slide.type === 'toc') {
      slideHtml = renderTocSlide(slide);
    } else {
      slideHtml = renderLessonSlide(slide);
    }

    clearTimeout(transitionCleanupTimer);
    stageEl.querySelectorAll('.slide-exiting').forEach((el) => el.remove());

    const prevLayer = stageEl.querySelector('.slide-layer');
    const incomingLayer = document.createElement('div');
    incomingLayer.className = 'slide-layer';
    incomingLayer.innerHTML = slideHtml;

    const shouldAnimate = direction !== 'none' && prevLayer && !reducedMotionQuery.matches;
    if (shouldAnimate) {
      prevLayer.classList.remove('slide-entering', 'enter-right', 'enter-left');
      prevLayer.classList.add('slide-exiting', direction === 'forward' ? 'exit-left' : 'exit-right');
      prevLayer.setAttribute('aria-hidden', 'true');

      incomingLayer.classList.add('slide-entering', direction === 'forward' ? 'enter-right' : 'enter-left');
      stageEl.appendChild(incomingLayer);

      const finishTransition = () => {
        clearTimeout(transitionCleanupTimer);
        incomingLayer.removeEventListener('animationend', onAnimEnd);
        prevLayer.remove();
        incomingLayer.classList.remove('slide-entering', 'enter-right', 'enter-left');
      };

      const onAnimEnd = (e) => {
        if (e.target === incomingLayer) finishTransition();
      };

      incomingLayer.addEventListener('animationend', onAnimEnd);
      transitionCleanupTimer = setTimeout(finishTransition, 450);
    } else {
      stageEl.innerHTML = '';
      stageEl.appendChild(incomingLayer);
    }

    wireSlideInteractions(incomingLayer);

    counterEl.textContent = `${index + 1} / ${SLIDES.length}`;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === SLIDES.length - 1;

    const progressPct = ((index + 1) / SLIDES.length) * 100;
    dockProgressFill.style.width = `${progressPct}%`;
    dockProgress.setAttribute('aria-valuenow', String(index + 1));
    dockProgress.setAttribute('aria-valuetext', `ស្លាយទី ${index + 1}: ${slide.title}`);

    Array.from(overviewGrid.children).forEach((card, i) => {
      card.classList.toggle('active', i === index);
    });

    if (window.location.hash !== `#slide-${index + 1}`) {
      history.replaceState(null, '', `#slide-${index + 1}`);
    }
  }

  function goToSlide(index) {
    const bounded = Math.max(0, Math.min(SLIDES.length - 1, index));
    if (bounded === currentIndex && stageEl.innerHTML !== '') return;
    const direction = bounded > currentIndex ? 'forward' : 'backward';
    currentIndex = bounded;
    renderSlide(currentIndex, direction);
  }

  function buildOverviewGrid() {
    overviewGrid.innerHTML = '';
    dockProgress.setAttribute('aria-valuemax', String(SLIDES.length));

    SLIDES.forEach((slide, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'overview-card flex cursor-pointer flex-col gap-2 rounded-[14px] border border-white/15 bg-white/5 p-3 text-left text-slate-50 transition hover:border-cyan-400/60 hover:bg-white/10';

      let thumbHtml;
      if (slide.type === 'cover') {
        thumbHtml = `<div class="canva-gradient flex h-full w-full items-center justify-center p-2 text-center text-sm font-bold">${COURSE_META.title}</div>`;
      } else if (slide.type === 'toc') {
        thumbHtml = `<div class="flex h-full w-full items-center justify-center bg-gradient-to-br from-teal-700 to-blue-600 p-2 text-center text-sm font-bold">មាតិកាមេរៀន (៨ ផ្នែក)</div>`;
      } else {
        thumbHtml = `<img src="${slide.image}" alt="${slide.title}" loading="lazy" class="h-full w-full object-cover" />`;
      }

      card.innerHTML = `
        <div class="flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg bg-slate-800">${thumbHtml}</div>
        <div class="text-[13.5px] font-semibold leading-normal">ស្លាយ ${slide.number} — ${slide.title}</div>
      `;
      card.addEventListener('click', () => {
        goToSlide(idx);
        closeOverview();
      });
      overviewGrid.appendChild(card);
    });
  }

  function openOverview() {
    overviewDrawer.classList.add('open');
  }

  function closeOverview() {
    overviewDrawer.classList.remove('open');
  }

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightboxImg.src = '';
  }

  function isPresentationActive() {
    return Boolean(document.fullscreenElement) || document.body.classList.contains('slide-only');
  }

  function isTouchEnvironment() {
    return window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
  }

  function showPresentToast() {
    clearTimeout(toastTimer);
    presentToast.textContent = isTouchEnvironment()
      ? 'បង្ហាញតែស្លាយពេញផ្ទៃ • ប៉ះផ្នែកខាងក្រោមដើម្បីបង្ហាញរបារបញ្ជា'
      : 'បង្ហាញតែស្លាយពេញអេក្រង់ • រំកិល Mouse ទៅក្រោមដើម្បីបង្ហាញប៊ូតុង • ចុច Esc ឬ H ដើម្បីចាកចេញ';
    presentToast.classList.add('show');
    toastTimer = setTimeout(() => {
      presentToast.classList.remove('show');
    }, 2600);
  }

  function wakeDockTemporarily(durationMs = 1800) {
    if (!isPresentationActive()) return;
    document.body.classList.add('dock-awake');
    clearTimeout(dockIdleTimer);
    dockIdleTimer = setTimeout(() => {
      document.body.classList.remove('dock-awake');
    }, durationMs);
  }

  function syncPresentationButtons() {
    const inFs = Boolean(document.fullscreenElement);
    const inSlideOnly = document.body.classList.contains('slide-only');
    if (fullscreenLabel) {
      fullscreenLabel.textContent = inFs ? 'ចាកចេញពេញអេក្រង់' : 'ពេញអេក្រង់';
    }
    if (slideOnlyLabel) {
      slideOnlyLabel.textContent = inSlideOnly ? 'បង្ហាញរបារវិញ' : 'បង្ហាញតែស្លាយ';
    }
    fullscreenBtn.classList.toggle('is-active', inFs);
    slideOnlyBtn.classList.toggle('is-active', inSlideOnly);
    if (!isPresentationActive()) {
      clearTimeout(dockIdleTimer);
      clearTimeout(toastTimer);
      document.body.classList.remove('dock-awake');
      presentToast.classList.remove('show');
    }
  }

  function toggleSlideOnly(forceState) {
    const next = typeof forceState === 'boolean'
      ? forceState
      : !document.body.classList.contains('slide-only');
    document.body.classList.toggle('slide-only', next);
    document.body.classList.remove('dock-awake');
    syncPresentationButtons();
    if (next) {
      slideOnlyBtn.blur();
      fullscreenBtn.blur();
      showPresentToast();
    }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {
          toggleSlideOnly(true);
        });
      } else {
        toggleSlideOnly(true);
      }
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  let isScrubbing = false;

  function getProgressTarget(clientX) {
    const track = dockProgress.firstElementChild || dockProgress;
    const rect = track.getBoundingClientRect();
    const rawRatio = rect.width > 0 ? (clientX - rect.left) / rect.width : 0;
    const ratio = Math.max(0, Math.min(1, rawRatio));
    const index = Math.min(SLIDES.length - 1, Math.floor(ratio * SLIDES.length));
    return { ratio, index };
  }

  function updateScrubPreview(clientX) {
    const { ratio, index } = getProgressTarget(clientX);
    dockTooltip.textContent = `ស្លាយទី ${index + 1}: ${SLIDES[index].title}`;
    dockTooltip.style.left = `${ratio * 100}%`;
    return index;
  }

  dockProgress.addEventListener('pointerenter', (e) => {
    updateScrubPreview(e.clientX);
  });

  dockProgress.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    isScrubbing = true;
    dockProgress.classList.add('is-scrubbing');
    dockProgress.setPointerCapture?.(e.pointerId);
    const targetIdx = updateScrubPreview(e.clientX);
    goToSlide(targetIdx);
  });

  dockProgress.addEventListener('pointermove', (e) => {
    const targetIdx = updateScrubPreview(e.clientX);
    if (isScrubbing) {
      goToSlide(targetIdx);
    }
  });

  function stopScrubbing() {
    isScrubbing = false;
    dockProgress.classList.remove('is-scrubbing');
  }

  dockProgress.addEventListener('pointerup', stopScrubbing);
  dockProgress.addEventListener('pointercancel', stopScrubbing);

  prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
  counterEl.addEventListener('click', openOverview);
  overviewBtn.addEventListener('click', openOverview);
  closeDrawerBtn.addEventListener('click', closeOverview);
  overviewDrawer.addEventListener('click', (e) => {
    if (e.target === overviewDrawer) closeOverview();
  });

  closeLightboxBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  slideOnlyBtn.addEventListener('click', () => toggleSlideOnly());
  fullscreenBtn.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', () => {
    document.body.classList.remove('dock-awake');
    syncPresentationButtons();
    if (document.fullscreenElement) {
      slideOnlyBtn.blur();
      fullscreenBtn.blur();
      showPresentToast();
    }
  });

  document.addEventListener('mousemove', (e) => {
    if (!isPresentationActive()) return;
    if (e.clientY >= window.innerHeight - 110) {
      wakeDockTemporarily();
    }
  });

  document.addEventListener('touchstart', (e) => {
    if (!isPresentationActive() || !e.touches.length) return;
    if (e.touches[0].clientY >= window.innerHeight - 130) {
      wakeDockTemporarily(3200);
    }
  }, { passive: true });

  let touchStartX = 0;
  let touchStartY = 0;
  let touchTracking = false;

  stageEl.addEventListener('touchstart', (e) => {
    if (
      e.touches.length !== 1 ||
      overviewDrawer.classList.contains('open') ||
      lightbox.classList.contains('open')
    ) {
      touchTracking = false;
      return;
    }
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchTracking = true;
  }, { passive: true });

  stageEl.addEventListener('touchend', (e) => {
    if (!touchTracking || !e.changedTouches.length) return;
    touchTracking = false;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      goToSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('open')) {
      if (e.key === 'Escape') closeLightbox();
      return;
    }
    if (overviewDrawer.classList.contains('open')) {
      if (e.key === 'Escape') closeOverview();
      return;
    }

    if (e.key === 'Escape' && document.body.classList.contains('slide-only') && !document.fullscreenElement) {
      toggleSlideOnly(false);
      return;
    }

    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(SLIDES.length - 1);
    } else if (e.key.toLowerCase() === 'g') {
      openOverview();
    } else if (e.key.toLowerCase() === 'h') {
      toggleSlideOnly();
    } else if (e.key.toLowerCase() === 'f') {
      toggleFullscreen();
    } else if (/^[1-4]$/.test(e.key)) {
      setFocusedStep(parseInt(e.key, 10) - 1);
    } else if (e.key === '0') {
      setFocusedStep(null);
    }
  });

  buildOverviewGrid();
  const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
  const initialSlide = hashMatch ? parseInt(hashMatch[1], 10) - 1 : 0;
  currentIndex = Math.max(0, Math.min(SLIDES.length - 1, initialSlide));
  renderSlide(currentIndex);
})();
