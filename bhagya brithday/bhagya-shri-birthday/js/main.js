const sections = document.querySelectorAll('.section');
const unlockButton = document.getElementById('unlock-button');
const startJourneyButton = document.getElementById('start-journey');
const finalSurpriseButton = document.getElementById('final-surprise');
const secretEntrance = document.getElementById('secret-entrance');
const musicToggle = document.querySelector('.music-toggle');
const fullscreenToggle = document.querySelector('.fullscreen-toggle');
let taps = 0;
let unlockActivated = false;

function revealOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.18 }
  );

  document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));
}

function activateSecretUnlock() {
  if (unlockActivated) return;
  unlockActivated = true;
  secretEntrance.classList.add('hidden');
  document.body.classList.add('unlocked');
  setTimeout(() => {
    const reveal = document.getElementById('birthday-reveal');
    reveal.classList.add('active');
    window.scrollTo({ top: reveal.offsetTop, behavior: 'smooth' });
  }, 300);

  if (window.musicController) {
    window.musicController.startMusic();
  }

  window.confettiBurst({ spread: 170 });
  window.spawnHearts(26);
}

function handleUnlockInteraction(event) {
  const isPointerEvent = event.type === 'pointerdown' || event.type === 'click';
  if (!isPointerEvent) return;

  taps += 1;
  if (taps >= 2) {
    activateSecretUnlock();
  } else {
    window.confettiBurst({ spread: 70, originX: 0.5, originY: 0.5 });
    window.spawnHearts(12);
  }
}

function toggleMusic() {
  if (!window.musicController) return;
  window.musicController.toggleMusic();
}

async function toggleFullscreen() {
  if (!document.fullscreenElement) {
    try {
      await document.documentElement.requestFullscreen();
    } catch (error) {
      console.warn('Fullscreen unavailable:', error);
    }
  } else {
    try {
      await document.exitFullscreen();
    } catch (error) {
      console.warn('Exit fullscreen failed:', error);
    }
  }
}

function setActiveSection() {
  const scrollY = window.scrollY + window.innerHeight * 0.35;
  let activeFound = false;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    if (scrollY >= top && scrollY < top + height) {
      section.classList.add('active');
      activeFound = true;
    }
  });

  if (!activeFound) {
    const last = sections[sections.length - 1];
    last.classList.add('active');
  }
}

unlockButton.addEventListener('click', handleUnlockInteraction);
unlockButton.addEventListener('pointerdown', handleUnlockInteraction);
startJourneyButton.addEventListener('click', () => {
  const target = document.getElementById('memory-intro');
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
finalSurpriseButton.addEventListener('click', () => {
  window.confettiBurst({ spread: 300 });
  window.spawnHearts(80);
  const target = document.getElementById('final-collage');
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

const countdownEl = document.getElementById('countdown');
if (countdownEl) {
  const numbers = [...countdownEl.querySelectorAll('span')];
  let currentIndex = 0;
  const tick = () => {
    if (currentIndex >= numbers.length) {
      window.confettiBurst({ spread: 420 });
      window.spawnHearts(120);
      return;
    }
    numbers.forEach((item, idx) => {
      item.style.opacity = idx === currentIndex ? '1' : '0.35';
    });
    currentIndex += 1;
    setTimeout(tick, 900);
  };
  setTimeout(tick, 600);
}

musicToggle.addEventListener('click', toggleMusic);
fullscreenToggle.addEventListener('click', toggleFullscreen);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const lightbox = document.getElementById('photo-lightbox');
    if (!lightbox.classList.contains('hidden')) {
      lightbox.classList.add('hidden');
    }
  }
});

window.addEventListener('scroll', setActiveSection, { passive: true });
window.addEventListener('load', () => {
  revealOnScroll();
  setActiveSection();
});
