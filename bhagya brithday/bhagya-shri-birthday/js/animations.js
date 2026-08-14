function createFloatingBalloons() {
  const balloonColors = ['🎈', '🎈', '🎉', '🩷', '✨'];
  const balloons = document.createDocumentFragment();

  for (let i = 0; i < 16; i += 1) {
    const el = document.createElement('div');
    el.className = 'floating-balloon';
    el.textContent = balloonColors[i % balloonColors.length];
    el.style.left = `${Math.random() * 100}%`;
    el.style.top = `${Math.random() * 40 + 10}%`;
    el.style.animationDelay = `${i * 0.12}s`;
    el.style.opacity = String(0.6 + Math.random() * 0.4);
    balloons.appendChild(el);
  }

  document.querySelectorAll('.birthday-reveal, .grand-celebration').forEach((section) => {
    if (!section.querySelector('.floating-balloon')) {
      section.appendChild(balloons.cloneNode(true));
    }
  });
}

function createSparkles() {
  const sparkleLayer = document.querySelector('.sparkles');
  if (!sparkleLayer) return;

  for (let i = 0; i < 35; i += 1) {
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.animationDelay = `${(i * 0.12).toFixed(2)}s`;
    sparkle.textContent = '✦';
    sparkleLayer.appendChild(sparkle);
  }
}

window.addEventListener('load', () => {
  createFloatingBalloons();
  createSparkles();
});
