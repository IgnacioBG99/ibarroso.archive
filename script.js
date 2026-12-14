document.addEventListener('DOMContentLoaded', () => {
  const landing = document.getElementById('landing');
  const boxTrigger = document.getElementById('box-trigger');
  const reelTrigger = document.getElementById('reel-trigger');
  const boxImgClosed = document.getElementById('box-img-closed');
  const boxImgOpen = document.getElementById('box-img-open');

  const boxTabs = document.querySelectorAll('.box-tab');
  const boxPanels = document.querySelectorAll('.box-panel');
  const reelTabs = document.querySelectorAll('.reel-tab');
  const reelPanels = document.querySelectorAll('.reel-panel');

  let isTransitioning = false;

  function showSection(sectionId) {
    if (!landing) return;
    landing.style.display = 'none';
    document.querySelectorAll('.section-view').forEach((sec) => sec.classList.remove('active'));
    const target = document.getElementById(sectionId);
    if (target) target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openBoxSection() {
    if (isTransitioning) return;
    isTransitioning = true;

    if (boxTrigger) boxTrigger.classList.add('is-opening');
    if (boxImgClosed) boxImgClosed.classList.remove('is-visible');
    if (boxImgOpen) boxImgOpen.classList.add('is-visible');

    setTimeout(() => {
      showSection('box-view');
      if (boxTrigger) boxTrigger.classList.remove('is-opening');
      if (boxImgOpen) boxImgOpen.classList.remove('is-visible');
      if (boxImgClosed) boxImgClosed.classList.add('is-visible');
      isTransitioning = false;
    }, 500);
  }

  function openReelSection() {
    if (isTransitioning) return;
    isTransitioning = true;

    if (reelTrigger) reelTrigger.classList.add('is-spinning');

    setTimeout(() => {
      showSection('microfilm-view');
      if (reelTrigger) reelTrigger.classList.remove('is-spinning');
      isTransitioning = false;
    }, 650);
  }

  function returnToLanding() {
    document.querySelectorAll('.section-view').forEach((sec) => sec.classList.remove('active'));
    if (landing) landing.style.display = 'flex';
    isTransitioning = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (boxTrigger) boxTrigger.addEventListener('click', openBoxSection);
  if (reelTrigger) reelTrigger.addEventListener('click', openReelSection);

  document.querySelectorAll('.back-btn').forEach((btn) => {
    btn.addEventListener('click', returnToLanding);
  });

  boxTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.dataset.panel;
      boxTabs.forEach((t) => t.classList.remove('active'));
      boxPanels.forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById(targetId);
      if (panel) panel.classList.add('active');
    });
  });

  reelTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.dataset.reel;
      reelTabs.forEach((t) => t.classList.remove('active'));
      reelPanels.forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById(targetId);
      if (panel) panel.classList.add('active');
    });
  });

  let currentPovIndex = 0;
  const povSlides = document.querySelectorAll('#pov-viewport .pov-slide');
  const captionEl = document.getElementById('pov-caption-text');
  const counterEl = document.getElementById('pov-counter');

  function changePovSlide(direction) {
    if (!povSlides.length) return;
    povSlides[currentPovIndex].classList.remove('active');
    currentPovIndex = (currentPovIndex + direction + povSlides.length) % povSlides.length;
    povSlides[currentPovIndex].classList.add('active');

    if (captionEl) captionEl.textContent = povSlides[currentPovIndex].dataset.caption || '';
    if (counterEl) counterEl.textContent = `${currentPovIndex + 1} / ${povSlides.length}`;
  }

  const prevBtn = document.querySelector('.pov-btn[aria-label="Previous screenshot"]');
  const nextBtn = document.querySelector('.pov-btn[aria-label="Next screenshot"]');
  if (prevBtn) prevBtn.addEventListener('click', () => changePovSlide(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => changePovSlide(1));
});

const lightbox = document.getElementById('image-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, altText) {
    if (!lightbox || !lightboxImg || !src) return;
    lightboxImg.src = src;
    lightboxImg.alt = altText || '';
    if (lightboxCaption) lightboxCaption.textContent = altText || '';
    lightbox.classList.add('is-open');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    if (lightboxImg) lightboxImg.src = '';
  }

  document.querySelectorAll('.roll-frame img, .pov-slide img').forEach((img) => {
    img.addEventListener('click', (e) => {
      e.stopPropagation();
      if (img.complete && img.naturalWidth > 0) {
        openLightbox(img.currentSrc || img.src, img.alt);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });