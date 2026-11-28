const demoItems = [];
const savedKey = 'after-school-club-my-list';
const palette = ['#9FB6C9', '#D99B91', '#C4B9D5', '#D7C58F', '#8290A4', '#B4B5A0'];
let savedIds = loadSaved();

function loadSaved() {
  try { return JSON.parse(localStorage.getItem(savedKey) || '[]'); }
  catch { return []; }
}
function saveSaved() {
  localStorage.setItem(savedKey, JSON.stringify(savedIds));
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
    <div class="poster" style="background:${colour}">
      <span class="poster-tag">${kindLabel}</span>
      <span class="poster-symbol">▶</span>
    </div>
    <div class="card-meta"><div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.subtitle || 'Una favorita que está esperando su momento')}</p></div><button class="save-button ${isSaved ? 'saved' : ''}" aria-label="${isSaved ? 'Quitar de' : 'Añadir a'} Mi lista" title="${isSaved ? 'Quitar de' : 'Añadir a'} Mi lista">${isSaved ? '♥' : '♡'}</button></div>`;
  card.querySelector('.save-button').addEventListener('click', () => {
    savedIds = isSaved ? savedIds.filter(id => id !== item.id) : [...savedIds, item.id];
    saveSaved();
    renderAll();
  });
  return card;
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
    const filtered = demoItems.filter(item => item.kind === kind && `${item.title} ${item.subtitle || ''}`.toLowerCase().includes(query));
    renderGrid(kind === 'series' ? 'series-grid' : 'movies-grid', filtered, 'Todavía no hay títulos que coincidan con esa búsqueda.');
  });
});
renderAll();
