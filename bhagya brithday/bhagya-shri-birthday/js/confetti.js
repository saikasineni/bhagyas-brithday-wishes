function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function confettiBurst({ spread = 180, originX = 0.5, originY = 0.5 } = {}) {
  const layer = document.querySelector('.confetti-layer');
  if (!layer) return;

  const palette = ['#ff4fd8', '#ffd76d', '#60d0ff', '#c38dff', '#ff8e7d', '#89f7a6'];

  for (let i = 0; i < spread; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${originX * 100}%`;
    piece.style.top = `${originY * 100}%`;
    piece.style.background = palette[Math.floor(Math.random() * palette.length)];
    piece.style.setProperty('--tx', `${randomBetween(-140, 140)}px`);
    piece.style.transform = `rotate(${randomBetween(0, 360)}deg)`;
    piece.style.animationDuration = `${randomBetween(1.8, 3.4)}s`;
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 3200);
  }
}

function spawnHearts(count = 22) {
  const layer = document.querySelector('.confetti-layer') || document.body;

  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement('span');
    heart.className = 'heart-particle';
    heart.textContent = '❤';
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.top = `${Math.random() * 100}%`;
    heart.style.setProperty('--dx', `${randomBetween(-45, 45)}px`);
    heart.style.animationDuration = `${randomBetween(1.8, 3.3)}s`;
    heart.style.color = ['#ff8bd5', '#ffbfdc', '#ffd76d'][Math.floor(Math.random() * 3)];
    layer.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }
}

window.confettiBurst = confettiBurst;
window.spawnHearts = spawnHearts;
