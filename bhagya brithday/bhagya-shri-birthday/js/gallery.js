const photoCollections = {
  memories: () => window.memoriesData?.memories || [],
  funny: () => window.memoriesData?.funny || [],
  final: () => window.memoriesData?.final || []
};

function openLightbox(index, collectionName) {
  const collection = photoCollections[collectionName]?.() || [];
  if (!collection.length) return;

  const lightbox = document.getElementById('photo-lightbox');
  const image = lightbox.querySelector('img');
  const caption = lightbox.querySelector('.lightbox-caption');
  const current = collection[index % collection.length];

  image.src = current.image;
  image.alt = current.title;
  caption.textContent = `${current.title} — ${current.caption}`;
  lightbox.dataset.index = String(index);
  lightbox.dataset.collection = collectionName;
  lightbox.classList.remove('hidden');
}

function moveLightbox(step) {
  const lightbox = document.getElementById('photo-lightbox');
  const collectionName = lightbox.dataset.collection;
  const collection = photoCollections[collectionName]?.() || [];
  if (!collection.length) return;

  let currentIndex = Number(lightbox.dataset.index || 0);
  currentIndex = (currentIndex + step + collection.length) % collection.length;
  openLightbox(currentIndex, collectionName);
}

function bindLightboxControls() {
  const lightbox = document.getElementById('photo-lightbox');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-nav.prev');
  const nextBtn = lightbox.querySelector('.lightbox-nav.next');

  closeBtn.addEventListener('click', () => lightbox.classList.add('hidden'));
  prevBtn.addEventListener('click', () => moveLightbox(-1));
  nextBtn.addEventListener('click', () => moveLightbox(1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.classList.add('hidden');
  });
}

function renderGallery() {
  const gallery = document.getElementById('memory-gallery-grid');
  if (!gallery) return;

  const memories = window.memoriesData?.memories || [];
  gallery.innerHTML = memories
    .map((item, index) => {
      const rotate = index % 2 === 0 ? '-3deg' : '3deg';
      return `
        <article class="memory-card" data-index="${index}" style="--rotate:${rotate};" tabindex="0" aria-label="${item.title}">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <div class="card-body">
            <h4>${item.title}</h4>
            <p>${item.caption}</p>
          </div>
        </article>
      `;
    })
    .join('');

  const cards = gallery.querySelectorAll('.memory-card');
  cards.forEach((card) => {
    card.addEventListener('click', () => openLightbox(Number(card.dataset.index), 'memories'));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(Number(card.dataset.index), 'memories');
      }
    });
  });
}

function renderFunnyGallery() {
  const gallery = document.getElementById('funny-gallery');
  if (!gallery) return;

  const funny = window.memoriesData?.funny || [];
  gallery.innerHTML = funny
    .map((item, index) => `
      <article class="funny-card" data-index="${index}" tabindex="0" aria-label="Funny memory ${index + 1}">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <div class="card-body">
          <h4>${item.title}</h4>
          <p>${item.caption}</p>
        </div>
      </article>
    `)
    .join('');

  gallery.querySelectorAll('.funny-card').forEach((card) => {
    card.addEventListener('click', () => openLightbox(Number(card.dataset.index), 'funny'));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(Number(card.dataset.index), 'funny');
      }
    });
  });
}

function renderStory() {
  const story = document.getElementById('story-container');
  if (!story) return;

  const items = window.memoriesData?.story || [];
  story.innerHTML = items
    .map((item, index) => `
      <article class="story-item ${item.reverse ? 'reverse' : ''} reveal-up">
        <div class="story-photo">
          <img src="${item.image}" alt="${item.caption}" loading="lazy" />
        </div>
        <div class="story-copy">
          <h4>${item.title}</h4>
          <p>"${item.caption}"</p>
        </div>
      </article>
    `)
    .join('');
}

function renderFinalCollage() {
  const collage = document.getElementById('final-collage-grid');
  if (!collage) return;

  const items = window.memoriesData?.final || [];
  collage.innerHTML = items
    .map((item, index) => `
      <article class="collage-card ${item.big ? 'big' : ''}" data-index="${index}" tabindex="0" aria-label="${item.title}">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <div class="card-body">
          <h4>${item.title}</h4>
          <p>${item.caption}</p>
        </div>
      </article>
    `)
    .join('');

  collage.querySelectorAll('.collage-card').forEach((card) => {
    card.addEventListener('click', () => openLightbox(Number(card.dataset.index), 'final'));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(Number(card.dataset.index), 'final');
      }
    });
  });
}

window.addEventListener('load', () => {
  bindLightboxControls();
  renderGallery();
  renderFunnyGallery();
  renderStory();
  renderFinalCollage();
});
