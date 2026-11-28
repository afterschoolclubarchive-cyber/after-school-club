const demoItems = [
  {
    id: 'mermaid-melody-pichi-pichi-pitch',
    kind: 'series',
    title: 'Mermaid Melody: Pichi Pichi Pitch',
    subtitle: 'Japón · 2003 · 52 episodios',
    year: '2003',
    episodes: '52 episodios',
    genres: ['Fantasía', 'Música', 'Chicas mágicas', 'Romance'],
    synopsis: 'Lucía, princesa sirena del Pacífico Norte, llega al mundo humano para recuperar la perla mágica que confió años atrás a un chico. Con el poder de la música, tendrá que proteger los reinos submarinos de una amenaza creciente.',
    posterClass: 'poster-mermaid',
    colour: '#78B9C9'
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
  dialogContent.innerHTML = `
    <p class="eyebrow">FICHA DE LA SERIE</p>
    <h2 id="details-title">${escapeHtml(item.title)}</h2>
    <p class="details-subtitle">${escapeHtml(item.year || '')} · ${escapeHtml(item.episodes || '')}</p>
    <div class="genre-list">${genres}</div>
    <h3>De qué va</h3>
    <p class="details-synopsis">${escapeHtml(item.synopsis || 'Próximamente añadiremos más información sobre esta historia.')}</p>
    <p class="details-note">Ficha informativa. Los episodios no están alojados en esta web.</p>`;
  if (typeof detailsDialog.showModal === 'function') detailsDialog.showModal();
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
