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
  landing.style.display = 'none';
  document.querySelectorAll('.section-view').forEach((sec) => sec.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openBoxSection() {
  if (isTransitioning) return;
  isTransitioning = true;

  boxTrigger.classList.add('is-opening');
  boxImgClosed.classList.remove('is-visible');
  boxImgOpen.classList.add('is-visible');

  setTimeout(() => {
    showSection('box-view');
    boxTrigger.classList.remove('is-opening');
    boxImgOpen.classList.remove('is-visible');
    boxImgClosed.classList.add('is-visible');
    isTransitioning = false;
  }, 500);
}

function openReelSection() {
  if (isTransitioning) return;
  isTransitioning = true;

  reelTrigger.classList.add('is-spinning');

  setTimeout(() => {
    showSection('microfilm-view');
    reelTrigger.classList.remove('is-spinning');
    isTransitioning = false;
  }, 650);
}

function returnToLanding() {
  document.querySelectorAll('.section-view').forEach((sec) => sec.classList.remove('active'));
  landing.style.display = 'flex';
  isTransitioning = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

boxTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const targetId = tab.dataset.panel;
    boxTabs.forEach((t) => t.classList.remove('active'));
    boxPanels.forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(targetId).classList.add('active');
  });
});

reelTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const targetId = tab.dataset.reel;
    reelTabs.forEach((t) => t.classList.remove('active'));
    reelPanels.forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(targetId).classList.add('active');
  });
});

let currentPovIndex = 0;

function changePovSlide(direction) {
  const slides = document.querySelectorAll('#pov-viewport .pov-slide');
  const captionEl = document.getElementById('pov-caption-text');
  const counterEl = document.getElementById('pov-counter');

  if (!slides.length) return;

  slides[currentPovIndex].classList.remove('active');
  currentPovIndex = (currentPovIndex + direction + slides.length) % slides.length;
  slides[currentPovIndex].classList.add('active');

  captionEl.textContent = slides[currentPovIndex].dataset.caption;
  counterEl.textContent = `${currentPovIndex + 1} / ${slides.length}`;
}