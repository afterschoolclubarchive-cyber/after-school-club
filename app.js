const demoItems = [
  {
    id: 'mermaid-melody-pichi-pichi-pitch',
    kind: 'series',
    title: 'Mermaid Melody: Pichi Pichi Pitch',
    subtitle: 'Japón · 2003 · 52 episodios',
    year: '2003',
    episodes: '52 episodios',
    episodeCount: 52,
    genres: ['Fantasía', 'Música', 'Chicas mágicas', 'Romance'],
    synopsis: 'Lucía, princesa sirena del Pacífico Norte, llega al mundo humano para recuperar la perla mágica que confió años atrás a un chico. Con el poder de la música, tendrá que proteger los reinos submarinos de una amenaza creciente.',
    posterClass: 'poster-mermaid',
    colour: '#78B9C9',
    // Añadiremos aquí únicamente fuentes de vídeo que tengas autorización para insertar y compartir.
    // Ejemplo de vídeo directo: episodeSources: { 1: { type: 'video', url: 'https://...' } }
    // Ejemplo de reproductor insertable autorizado: { type: 'embed', url: 'https://...' }
    episodeSources: {}
  }
];

const savedKey = 'after-school-club-my-list';
const palette = ['#9FB6C9', '#D99B91', '#C4B9D5', '#D7C58F', '#8290A4', '#B4B5A0'];
let savedIds = loadSaved();
const detailsDialog = document.getElementById('details-dialog');
const dialogContent = document.getElementById('dialog-content');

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
  document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.dataset.view === name));
  const target = document.getElementById(`view-${name}`);
  if (target) target.classList.add('active');
  if (name === 'my-list') renderGrid('my-list-grid', demoItems.filter(item => savedIds.includes(item.id)), 'Tu lista espera su primer favorito.');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function makeCard(item) {
  const card = document.createElement('article');
  card.className = 'catalogue-card';
  const colour = item.colour || palette[Math.abs(item.id.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0)) % palette.length];
  const isSaved = savedIds.includes(item.id);
  const kindLabel = item.kind === 'movie' ? 'PELÍCULA' : 'SERIE';
  card.innerHTML = `
    <div class="poster ${escapeHtml(item.posterClass || '')}" style="--poster-colour:${colour}">
      <span class="poster-tag">${kindLabel}</span>
      ${item.posterClass === 'poster-mermaid' ? `<span class="mermaid-pearl pearl-one"></span><span class="mermaid-pearl pearl-two"></span><span class="mermaid-pearl pearl-three"></span><div class="mermaid-poster-title"><span>MERMAID</span><strong>MELODY</strong><small>PICHI PICHI PITCH</small></div><span class="mermaid-wave">✧　~　✧</span>` : '<span class="poster-symbol">▶</span>'}
    </div>
    <div class="card-meta"><div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.subtitle || 'Una favorita que está esperando su momento')}</p></div></div>
    <div class="card-actions"><button class="details-button" type="button">Ver ficha <span>↗</span></button><button class="save-button ${isSaved ? 'saved' : ''}" type="button" aria-label="${isSaved ? 'Quitar de' : 'Añadir a'} Mi lista" title="${isSaved ? 'Quitar de' : 'Añadir a'} Mi lista">${isSaved ? '♥' : '♡'}</button></div>`;
  card.querySelector('.details-button').addEventListener('click', () => openDetails(item));
  card.querySelector('.save-button').addEventListener('click', () => {
    savedIds = savedIds.includes(item.id) ? savedIds.filter(id => id !== item.id) : [...savedIds, item.id];
    saveSaved();
    renderAll();
  });
  return card;
}
function openDetails(item) {
  const genres = (item.genres || []).map(genre => `<span class="genre-pill">${escapeHtml(genre)}</span>`).join('');
  const episodeCount = Number(item.episodeCount || 0);
  const episodeButtons = Array.from({ length: episodeCount }, (_, index) => {
    const number = index + 1;
    return `<button class="episode-button${number === 1 ? ' active' : ''}" type="button" data-episode="${number}">Episodio ${String(number).padStart(2, '0')}</button>`;
  }).join('');

  dialogContent.innerHTML = `
    <p class="eyebrow">FICHA DE LA SERIE</p>
    <h2 id="details-title">${escapeHtml(item.title)}</h2>
    <p class="details-subtitle">${escapeHtml(item.year || '')} · ${escapeHtml(item.episodes || '')}</p>
    <div class="genre-list">${genres}</div>
    <h3>De qué va</h3>
    <p class="details-synopsis">${escapeHtml(item.synopsis || 'Próximamente añadiremos más información sobre esta historia.')}</p>
    ${episodeCount ? `
      <section class="episode-section" aria-label="Episodios">
        <div class="episode-section-heading"><div><p class="eyebrow">ELIGE POR DÓNDE EMPEZAR</p><h3>Episodios</h3></div><span>${episodeCount} CAPÍTULOS</span></div>
        <div class="episode-layout">
          <div class="episode-player" id="episode-player" aria-live="polite"></div>
          <div class="episode-list" aria-label="Lista de episodios">${episodeButtons}</div>
        </div>
        <p class="details-note">El reproductor está preparado. Para activar la reproducción tendremos que conectar una fuente de vídeo cuya inserción y difusión estén autorizadas. Los archivos de vídeo no se guardan en GitHub.</p>
      </section>` : ''}`;

  dialogContent.querySelectorAll('.episode-button').forEach(button => {
    button.addEventListener('click', () => {
      dialogContent.querySelectorAll('.episode-button').forEach(other => other.classList.remove('active'));
      button.classList.add('active');
      renderEpisodePlayer(item, Number(button.dataset.episode));
    });
  });
  if (episodeCount) renderEpisodePlayer(item, 1);
  if (typeof detailsDialog.showModal === 'function') detailsDialog.showModal();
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
document.getElementById('dialog-close').addEventListener('click', () => detailsDialog.close());
detailsDialog.addEventListener('click', event => {
  if (event.target === detailsDialog) detailsDialog.close();
});
renderAll();
