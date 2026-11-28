const demoItems = [
  {
    id: 'mermaid-melody-pichi-pichi-pitch',
    kind: 'series',
    title: 'Mermaid Melody: Pichi Pichi Pitch',
    subtitle: 'Japón · 2003 · 52 episodios',
    year: '2003',
    episodes: '52 episodios',
    episodeCount: 52,
    seasonCount: 1,
    genres: ['Fantasía', 'Música', 'Chicas mágicas', 'Romance'],
    synopsis: 'Lucía, princesa sirena del Pacífico Norte, llega al mundo humano para recuperar la perla mágica que confió años atrás a un chico. Con el poder de la música, tendrá que proteger los reinos submarinos de una amenaza creciente.',
    posterClass: 'poster-mermaid',
    colour: '#78B9C9',
    // Añadiremos aquí únicamente fuentes de vídeo cuya inserción y difusión estén autorizadas.
    // Vídeo directo: episodeSources: { 1: { type: 'video', url: 'https://...' } }
    // Reproductor insertable autorizado: { type: 'embed', url: 'https://...' }
    episodeSources: {}
  }
];

const savedKey = 'after-school-club-my-list';
const palette = ['#9FB6C9', '#D99B91', '#C4B9D5', '#D7C58F', '#8290A4', '#B4B5A0'];
let savedIds = loadSaved();
let currentItem = null;

function loadSaved() {
  try {
    const stored = JSON.parse(localStorage.getItem(savedKey) || '[]');
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}
function saveSaved() {
  try { localStorage.setItem(savedKey, JSON.stringify(savedIds)); }
  catch { /* La web sigue funcionando aunque el navegador bloquee el almacenamiento. */ }
  updateCount();
}
function updateCount() {
  document.getElementById('list-count').textContent = savedIds.length;
}
function showView(name) {
  document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.view === (name === 'title' ? 'series' : name));
  });
  const target = document.getElementById(`view-${name}`);
  if (target) target.classList.add('active');
  if (name === 'my-list') renderGrid('my-list-grid', demoItems.filter(item => savedIds.includes(item.id)), 'Tu lista espera su primer favorito.');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function posterMarkup(item, colour) {
  const kindLabel = item.kind === 'movie' ? 'PELÍCULA' : 'SERIE';
  const art = item.posterClass === 'poster-mermaid'
    ? `<span class="mermaid-pearl pearl-one"></span><span class="mermaid-pearl pearl-two"></span><span class="mermaid-pearl pearl-three"></span><div class="mermaid-poster-title"><span>MERMAID</span><strong>MELODY</strong><small>PICHI PICHI PITCH</small></div><span class="mermaid-wave">✧　~　✧</span>`
    : '<span class="poster-symbol">▶</span>';
  return `<div class="poster ${escapeHtml(item.posterClass || '')}" style="--poster-colour:${escapeHtml(colour)}"><span class="poster-tag">${kindLabel}</span>${art}<span class="poster-hover-label">ABRIR ${kindLabel}</span></div>`;
}
function makeCard(item) {
  const card = document.createElement('article');
  card.className = 'catalogue-card';
  const colour = item.colour || palette[Math.abs(item.id.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0)) % palette.length];
  const isSaved = savedIds.includes(item.id);
  card.innerHTML = `
    <button class="card-open" type="button" aria-label="Abrir ${escapeHtml(item.title)}">
      ${posterMarkup(item, colour)}
      <span class="card-title-meta"><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.subtitle || 'Una favorita que está esperando su momento')}</small></span>
    </button>
    <div class="card-footer"><span class="card-open-hint">${item.kind === 'movie' ? 'VER PELÍCULA' : 'ENTRAR EN LA SERIE'} <span aria-hidden="true">↗</span></span><button class="save-button ${isSaved ? 'saved' : ''}" type="button" aria-label="${isSaved ? 'Quitar de' : 'Añadir a'} Mi lista" title="${isSaved ? 'Quitar de' : 'Añadir a'} Mi lista">${isSaved ? '♥' : '♡'}</button></div>`;
  card.querySelector('.card-open').addEventListener('click', () => openTitle(item));
  card.querySelector('.save-button').addEventListener('click', () => {
    savedIds = savedIds.includes(item.id) ? savedIds.filter(id => id !== item.id) : [...savedIds, item.id];
    saveSaved();
    renderAll();
  });
  return card;
}
function openTitle(item) {
  currentItem = item;
  renderTitlePage(item);
  showView('title');
}
function renderTitlePage(item) {
  const titleView = document.getElementById('view-title');
  const colour = item.colour || '#9FB6C9';
  const genres = (item.genres || []).map(genre => `<span class="genre-pill">${escapeHtml(genre)}</span>`).join('');
  const episodeCount = Number(item.episodeCount || 0);
  const episodeButtons = Array.from({ length: episodeCount }, (_, index) => {
    const number = index + 1;
    return `<button class="episode-button${number === 1 ? ' active' : ''}" type="button" data-episode="${number}"><span class="episode-number">${String(number).padStart(2, '0')}</span><span>Episodio ${String(number).padStart(2, '0')}</span><span class="episode-play">▶</span></button>`;
  }).join('');
  titleView.innerHTML = `
    <div class="title-page-top"><button class="back-button" type="button" id="back-to-series"><span aria-hidden="true">←</span> Volver a series</button><span class="title-page-kicker">AFTER SCHOOL CLUB · AHORA EN REPRODUCCIÓN</span></div>
    <section class="title-hero">
      <div class="title-poster-wrap">${posterMarkup(item, colour).replace('poster-hover-label', 'poster-hover-label poster-hover-label-hidden')}</div>
      <div class="title-copy">
        <p class="eyebrow">${item.kind === 'movie' ? 'PELÍCULA DE LA COLECCIÓN' : 'SERIE DE LA COLECCIÓN'}</p>
        <h1>${escapeHtml(item.title)}</h1>
        <p class="title-metadata">${escapeHtml(item.year || '')}${item.episodes ? ` <span>·</span> ${escapeHtml(item.episodes)}` : ''}</p>
        <div class="genre-list">${genres}</div>
        <p class="title-synopsis">${escapeHtml(item.synopsis || 'Próximamente añadiremos más información sobre esta historia.')}</p>
        <button class="title-save-button ${savedIds.includes(item.id) ? 'saved' : ''}" type="button" id="title-save">${savedIds.includes(item.id) ? '♥ En Mi lista' : '♡ Añadir a Mi lista'}</button>
      </div>
    </section>
    ${episodeCount ? `
      <section class="watch-section" aria-label="Temporadas y episodios">
        <div class="watch-section-heading"><div><p class="eyebrow">ELIGE UN EPISODIO</p><h2>Temporadas y episodios</h2></div><span>${episodeCount} EPISODIOS</span></div>
        <div class="season-heading"><strong>Temporada 1</strong><span>${episodeCount} episodios</span></div>
        <div class="watch-layout">
          <div class="episode-player" id="episode-player" aria-live="polite"></div>
          <div class="episode-list" aria-label="Lista de episodios">${episodeButtons}</div>
        </div>
        <p class="details-note">Los episodios aparecerán aquí cuando conectemos fuentes de vídeo cuya inserción y difusión estén autorizadas. La página ya está preparada para reproducirlos sin salir de After School Club.</p>
      </section>` : ''}`;

  titleView.querySelector('#back-to-series').addEventListener('click', () => showView('series'));
  titleView.querySelector('#title-save').addEventListener('click', () => {
    savedIds = savedIds.includes(item.id) ? savedIds.filter(id => id !== item.id) : [...savedIds, item.id];
    saveSaved();
    renderTitlePage(item);
  });
  titleView.querySelectorAll('.episode-button').forEach(button => {
    button.addEventListener('click', () => {
      titleView.querySelectorAll('.episode-button').forEach(other => other.classList.remove('active'));
      button.classList.add('active');
      renderEpisodePlayer(item, Number(button.dataset.episode));
    });
  });
  if (episodeCount) renderEpisodePlayer(item, 1);
}
function renderEpisodePlayer(item, episodeNumber) {
  const player = document.getElementById('episode-player');
  if (!player) return;
  const source = item.episodeSources?.[episodeNumber];
  const episodeLabel = `Episodio ${String(episodeNumber).padStart(2, '0')}`;
  if (!source || !source.url) {
    player.innerHTML = `<div class="player-placeholder"><span class="player-play-mark">▶</span><strong>${episodeLabel}</strong><p>Este episodio todavía no tiene un vídeo conectado.</p><small>Cuando añadamos una fuente autorizada, podrás verlo aquí sin salir de After School Club.</small></div>`;
    return;
  }
  let parsedUrl;
  try { parsedUrl = new URL(source.url); }
  catch { player.textContent = 'La dirección del vídeo no es válida.'; return; }
  if (parsedUrl.protocol !== 'https:') {
    player.textContent = 'Por seguridad, el reproductor solo admite direcciones HTTPS.';
    return;
  }
  if (source.type === 'video') {
    player.innerHTML = `<video controls playsinline preload="metadata" aria-label="${episodeLabel}"><source src="${escapeHtml(parsedUrl.href)}">Tu navegador no puede reproducir este vídeo.</video>`;
  } else if (source.type === 'embed') {
    player.innerHTML = `<iframe src="${escapeHtml(parsedUrl.href)}" title="${episodeLabel}" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  } else {
    player.textContent = 'El tipo de reproductor todavía no está configurado.';
  }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function renderGrid(elementId, items, emptyText) {
  const grid = document.getElementById(elementId);
  grid.replaceChildren();
  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-message';
    empty.textContent = emptyText;
    grid.appendChild(empty);
    return;
  }
  items.forEach(item => grid.appendChild(makeCard(item)));
}
function renderAll() {
  renderGrid('series-grid', demoItems.filter(item => item.kind === 'series'), 'Tu estantería de series espera su primer título.');
  renderGrid('movies-grid', demoItems.filter(item => item.kind === 'movie'), 'Tu sala de cine espera su primera película.');
  renderGrid('my-list-grid', demoItems.filter(item => savedIds.includes(item.id)), 'Tu lista espera su primer favorito.');
  updateCount();
}

document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.view)));
document.querySelectorAll('[data-open-item]').forEach(button => button.addEventListener('click', () => {
  const item = demoItems.find(entry => entry.id === button.dataset.openItem);
  if (item) openTitle(item);
}));
document.querySelectorAll('.filter-tab').forEach(button => button.addEventListener('click', () => {
  button.parentElement.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
  button.classList.add('active');
}));
['series-search', 'movies-search'].forEach(id => {
  document.getElementById(id).addEventListener('input', event => {
    const query = event.target.value.toLowerCase();
    const kind = id.startsWith('series') ? 'series' : 'movie';
    const filtered = demoItems.filter(item => item.kind === kind && `${item.title} ${item.subtitle || ''} ${(item.genres || []).join(' ')}`.toLowerCase().includes(query));
    renderGrid(kind === 'series' ? 'series-grid' : 'movies-grid', filtered, 'Todavía no hay títulos que coincidan con esa búsqueda.');
  });
});
renderAll();
