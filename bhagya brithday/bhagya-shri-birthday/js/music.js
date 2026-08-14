const musicState = {
  isPlaying: false,
  audio: null,
  userUnlocked: false,
  melodyTimer: null,
  audioContext: null
};

function getAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  if (!musicState.audioContext) {
    musicState.audioContext = new AudioCtx();
  }

  if (musicState.audioContext.state === 'suspended') {
    musicState.audioContext.resume();
  }

  return musicState.audioContext;
}

function playTone(frequency, duration, startOffset = 0, volume = 0.08) {
  const context = getAudioContext();
  if (!context) return;

  const oscillator = context.createOscillator();
  const gainNode = context.createGain();
  const startTime = context.currentTime + startOffset;

  oscillator.type = 'triangle';
  oscillator.frequency.value = frequency;

  gainNode.gain.setValueAtTime(0.0001, startTime);
  gainNode.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscillator.connect(gainNode);
  gainNode.connect(context.destination);

  oscillator.start(startTime);
  oscillator.stop(startTime + duration);
}

function playHappyBirthdayMelody() {
  const melody = [
    [392.0, 0.38],
    [392.0, 0.38],
    [440.0, 0.50],
    [392.0, 0.50],
    [523.5, 0.50],
    [493.9, 0.70],
    [392.0, 0.38],
    [392.0, 0.38],
    [440.0, 0.50],
    [392.0, 0.50],
    [587.3, 0.50],
    [523.5, 0.75]
  ];

  let offset = 0;
  melody.forEach(([frequency, length]) => {
    playTone(frequency, length, offset, 0.08);
    offset += length + 0.08;
  });
}

function createAudioElement() {
  const audio = new Audio('assets/audio/Happy Birthday Instrumental 🎂💕🎼 240P.mp4');
  audio.loop = true;
  audio.volume = 0.4;
  audio.preload = 'auto';
  return audio;
}

function updateMusicUI() {
  const indicator = document.querySelector('.music-indicator');
  const button = document.querySelector('.music-toggle .music-icon');
  if (!indicator || !button) return;

  indicator.classList.toggle('hidden', !musicState.isPlaying);
  button.textContent = musicState.isPlaying ? '🎵' : '🔇';
}

function startMusic() {
  if (!musicState.audio) {
    musicState.audio = createAudioElement();
  }

  musicState.userUnlocked = true;
  if (musicState.melodyTimer) {
    clearInterval(musicState.melodyTimer);
  }

  musicState.melodyTimer = setInterval(() => {
    if (musicState.isPlaying) {
      playHappyBirthdayMelody();
    }
  }, 9000);

  const playPromise = musicState.audio.play();
  if (playPromise) {
    playPromise.catch(() => {
      musicState.isPlaying = false;
      updateMusicUI();
    });
  }

  musicState.isPlaying = true;
  updateMusicUI();
}

function toggleMusic() {
  if (!musicState.audio) {
    musicState.audio = createAudioElement();
  }

  if (musicState.isPlaying) {
    musicState.audio.pause();
    musicState.isPlaying = false;
    if (musicState.melodyTimer) {
      clearInterval(musicState.melodyTimer);
      musicState.melodyTimer = null;
    }
  } else {
    startMusic();
  }

  updateMusicUI();
}

window.musicController = {
  startMusic,
  toggleMusic,
  get state() {
    return musicState;
  }
};

window.addEventListener('load', () => {
  updateMusicUI();
});
