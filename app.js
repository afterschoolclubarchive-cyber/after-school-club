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
    // Añadiremos aquí únicamente fuentes de vídeo cuya inserción y difusión estén autorizadas.
    // Vídeo directo: episodeSources: { 1: { type: 'video', url: 'https://...' } }
    // Reproductor insertable autorizado: { type: 'embed', url: 'https://...' }
    episodeSources: {}
  }
];

const savedKey = 'after-school-club-my-list';
const progressKey = 'after-school-club-episode-progress';
const driveLocalPrefix = 'after-school-club-drive-local:';
const palette = ['#9FB6C9', '#D99B91', '#C4B9D5', '#D7C58F', '#8290A4', '#B4B5A0'];
let savedIds = loadSaved();
let episodeProgress = loadEpisodeProgress();
let currentItem = null;
let localVideoObjectUrl = null;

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
function loadEpisodeProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(progressKey) || '{}');
    return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
  } catch {
    return {};
  }
}
function saveEpisodeProgress() {
  try { localStorage.setItem(progressKey, JSON.stringify(episodeProgress)); }
  catch { /* El seguimiento sigue funcionando durante esta visita aunque no se pueda guardar. */ }
}
function getItemProgress(item) {
  const saved = episodeProgress[item.id] || {};
  const count = Number(item.episodeCount || 0);
  const watched = Array.isArray(saved.watched)
    ? [...new Set(saved.watched.map(Number).filter(n => Number.isInteger(n) && n >= 1 && n <= count))].sort((a, b) => a - b)
    : [];
  const lastEpisode = Math.min(count || 1, Math.max(1, Number(saved.lastEpisode) || 1));
  return { lastEpisode, watched };
}
function setLastEpisode(item, episodeNumber) {
  const progress = getItemProgress(item);
  episodeProgress[item.id] = { lastEpisode: episodeNumber, watched: progress.watched };
  saveEpisodeProgress();
}
function toggleEpisodeWatched(item, episodeNumber) {
  const progress = getItemProgress(item);
  const watched = progress.watched.includes(episodeNumber)
    ? progress.watched.filter(number => number !== episodeNumber)
    : [...progress.watched, episodeNumber].sort((a, b) => a - b);
  episodeProgress[item.id] = { lastEpisode: episodeNumber, watched };
  saveEpisodeProgress();
  renderEpisodeList(item, episodeNumber);
  renderEpisodeActions(item, episodeNumber);
  updateEpisodeProgress(item);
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
  const progress = getItemProgress(item);
  const initialEpisode = progress.lastEpisode;
  const episodeButtons = Array.from({ length: episodeCount }, (_, index) => {
    const number = index + 1;
    const watched = progress.watched.includes(number);
    return `<button class="episode-button${number === initialEpisode ? ' active' : ''}${watched ? ' watched' : ''}" type="button" data-episode="${number}" aria-label="Episodio ${String(number).padStart(2, '0')}${watched ? ', visto' : ''}"><span class="episode-number">${String(number).padStart(2, '0')}</span><span>Episodio ${String(number).padStart(2, '0')}</span><span class="episode-play">${watched ? '✓' : '▶'}</span></button>`;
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
        <div class="title-actions"><button class="title-save-button ${savedIds.includes(item.id) ? 'saved' : ''}" type="button" id="title-save">${savedIds.includes(item.id) ? '♥ En Mi lista' : '♡ Añadir a Mi lista'}</button><button class="title-continue-button" type="button" id="title-continue">▶ ${progress.watched.length || progress.lastEpisode > 1 ? `Continuar · Episodio ${String(initialEpisode).padStart(2, '0')}` : 'Ver episodio 01'}</button></div>
      </div>
    </section>
    ${episodeCount ? `
      <section class="watch-section" aria-label="Episodios">
        <div class="watch-section-heading"><div><p class="eyebrow">ELIGE POR DÓNDE SEGUIR</p><h2>Episodios</h2></div><span>${episodeCount} CAPÍTULOS</span></div>
        <div class="episode-progress-card"><div class="episode-progress-copy"><strong>Tu progreso</strong><span id="episode-progress-label">${progress.watched.length} de ${episodeCount} episodios vistos</span></div><div class="episode-progress-track" role="progressbar" aria-label="Progreso de episodios vistos" aria-valuemin="0" aria-valuemax="${episodeCount}" aria-valuenow="${progress.watched.length}"><span id="episode-progress-fill" style="width:${(progress.watched.length / episodeCount) * 100}%"></span></div></div>
        <div class="watch-layout">
          <div class="watch-player-column"><div class="episode-player" id="episode-player" aria-live="polite"></div><div class="episode-actions" id="episode-actions"></div></div>
          <div class="episode-list" id="episode-list" aria-label="Lista de episodios">${episodeButtons}</div>
        </div>
        <p class="details-note">Tu progreso se guarda en este navegador y dispositivo; no se sincroniza automáticamente con otros dispositivos.</p>
      </section>` : ''}`;

  titleView.querySelector('#back-to-series').addEventListener('click', () => showView('series'));
  titleView.querySelector('#title-save').addEventListener('click', () => {
    savedIds = savedIds.includes(item.id) ? savedIds.filter(id => id !== item.id) : [...savedIds, item.id];
    saveSaved();
    renderTitlePage(item);
  });
  if (episodeCount) {
    titleView.querySelector('#title-continue').addEventListener('click', () => {
      document.getElementById('episode-player').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    titleView.querySelectorAll('.episode-button').forEach(button => {
      button.addEventListener('click', () => selectEpisode(item, Number(button.dataset.episode)));
    });
    renderEpisodePlayer(item, initialEpisode);
    renderEpisodeActions(item, initialEpisode);
  }
}
function renderEpisodeList(item, activeEpisode) {
  const list = document.getElementById('episode-list');
  if (!list) return;
  const progress = getItemProgress(item);
  list.innerHTML = Array.from({ length: Number(item.episodeCount || 0) }, (_, index) => {
    const number = index + 1;
    const watched = progress.watched.includes(number);
    return `<button class="episode-button${number === activeEpisode ? ' active' : ''}${watched ? ' watched' : ''}" type="button" data-episode="${number}" aria-label="Episodio ${String(number).padStart(2, '0')}${watched ? ', visto' : ''}"><span class="episode-number">${String(number).padStart(2, '0')}</span><span>Episodio ${String(number).padStart(2, '0')}</span><span class="episode-play">${watched ? '✓' : '▶'}</span></button>`;
  }).join('');
  list.querySelectorAll('.episode-button').forEach(button => {
    button.addEventListener('click', () => selectEpisode(item, Number(button.dataset.episode)));
  });
}
function updateEpisodeProgress(item) {
  const progress = getItemProgress(item);
  const label = document.getElementById('episode-progress-label');
  const fill = document.getElementById('episode-progress-fill');
  const track = fill?.parentElement;
  const count = Number(item.episodeCount || 0);
  if (label) label.textContent = `${progress.watched.length} de ${count} episodios vistos`;
  if (fill) fill.style.width = `${count ? (progress.watched.length / count) * 100 : 0}%`;
  if (track) track.setAttribute('aria-valuenow', String(progress.watched.length));
}
function renderEpisodeActions(item, episodeNumber) {
  const actions = document.getElementById('episode-actions');
  if (!actions) return;
  const progress = getItemProgress(item);
  const watched = progress.watched.includes(episodeNumber);
  const nextEpisode = episodeNumber < Number(item.episodeCount || 0) ? episodeNumber + 1 : null;
  actions.innerHTML = `<div class="episode-action-meta"><strong>Episodio ${String(episodeNumber).padStart(2, '0')}</strong><span>de ${item.episodeCount}</span></div><div class="episode-action-buttons"><button type="button" class="mark-watched-button ${watched ? 'is-watched' : ''}" id="mark-episode-watched">${watched ? '✓ Visto' : 'Marcar como visto'}</button><button type="button" class="next-episode-button" id="next-episode" ${nextEpisode ? '' : 'disabled'}>${nextEpisode ? 'Siguiente episodio →' : 'Fin de la serie'}</button></div>`;
  actions.querySelector('#mark-episode-watched').addEventListener('click', () => toggleEpisodeWatched(item, episodeNumber));
  const nextButton = actions.querySelector('#next-episode');
  if (nextEpisode) nextButton.addEventListener('click', () => selectEpisode(item, nextEpisode));
}
function selectEpisode(item, episodeNumber) {
  const safeNumber = Math.min(Number(item.episodeCount || 1), Math.max(1, episodeNumber));
  setLastEpisode(item, safeNumber);
  renderEpisodeList(item, safeNumber);
  renderEpisodePlayer(item, safeNumber);
  renderEpisodeActions(item, safeNumber);
}
function driveStorageKey(item, episodeNumber) {
  return `${driveLocalPrefix}${item.id}:${episodeNumber}`;
}
function getDriveFileId(input) {
  if (!input) return null;
  let value = String(input).trim();
  const srcMatch = value.match(/src=["']([^"']+)["']/i);
  if (srcMatch) value = srcMatch[1];
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'https:' || !['drive.google.com', 'docs.google.com'].includes(parsed.hostname)) return null;
    const pathMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    const id = pathMatch?.[1] || parsed.searchParams.get('id');
    return id && /^[a-zA-Z0-9_-]{10,}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}
function renderDrivePlayer(player, item, episodeNumber, fileId) {
  const episodeLabel = `Episodio ${String(episodeNumber).padStart(2, '0')}`;
  const frame = document.createElement('iframe');
  frame.src = `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/preview`;
  frame.title = `${item.title} — ${episodeLabel}`;
  frame.allow = 'autoplay; fullscreen; picture-in-picture';
  frame.allowFullscreen = true;
  frame.loading = 'lazy';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.className = 'drive-video-frame';
  const caption = document.createElement('div');
  caption.className = 'drive-video-caption';
  caption.innerHTML = `<span>REPRODUCCIÓN DESDE GOOGLE DRIVE</span><button type="button" class="change-drive-button" id="change-drive-video">Cambiar vídeo</button>`;
  player.replaceChildren(frame, caption);
  caption.querySelector('#change-drive-video').addEventListener('click', () => {
    try { localStorage.removeItem(driveStorageKey(item, episodeNumber)); } catch { /* El reproductor sigue funcionando sin almacenamiento local. */ }
    renderEpisodePlayer(item, episodeNumber);
  });
}
function clearLocalVideoUrl() {
  if (localVideoObjectUrl) {
    URL.revokeObjectURL(localVideoObjectUrl);
    localVideoObjectUrl = null;
  }
}
function markEpisodeWatchedFromPlayback(item, episodeNumber) {
  const progress = getItemProgress(item);
  if (!progress.watched.includes(episodeNumber)) {
    episodeProgress[item.id] = { lastEpisode: episodeNumber, watched: [...progress.watched, episodeNumber].sort((a, b) => a - b) };
    saveEpisodeProgress();
    renderEpisodeList(item, episodeNumber);
    renderEpisodeActions(item, episodeNumber);
    updateEpisodeProgress(item);
  }
}
function renderEpisodePlayer(item, episodeNumber) {
  const player = document.getElementById('episode-player');
  if (!player) return;
  clearLocalVideoUrl();
  const source = item.episodeSources?.[episodeNumber];
  const episodeLabel = `Episodio ${String(episodeNumber).padStart(2, '0')}`;
  if (source && source.url) {
    let parsedUrl;
    try { parsedUrl = new URL(source.url); }
    catch { player.textContent = 'La dirección del vídeo no es válida.'; return; }
    if (parsedUrl.protocol !== 'https:') {
      player.textContent = 'Por seguridad, el reproductor solo admite direcciones HTTPS.';
      return;
    }
    if (source.type === 'video') {
      player.innerHTML = `<video controls playsinline preload="metadata" aria-label="${episodeLabel}"><source src="${escapeHtml(parsedUrl.href)}">Tu navegador no puede reproducir este vídeo.</video>`;
      player.querySelector('video').addEventListener('ended', () => markEpisodeWatchedFromPlayback(item, episodeNumber));
    } else if (source.type === 'embed') {
      player.innerHTML = `<iframe src="${escapeHtml(parsedUrl.href)}" title="${episodeLabel}" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    } else {
      player.textContent = 'El tipo de reproductor todavía no está configurado.';
    }
    return;
  }
  let savedDriveId = null;
  try { savedDriveId = localStorage.getItem(driveStorageKey(item, episodeNumber)); }
  catch { /* El usuario todavía puede probar el vídeo local. */ }
  if (savedDriveId) {
    renderDrivePlayer(player, item, episodeNumber, savedDriveId);
    return;
  }
  player.innerHTML = `
    <div class="player-placeholder player-local-placeholder">
      <span class="player-play-mark">▶</span>
      <strong>${episodeLabel}</strong>
      <p>Conecta un vídeo de Google Drive para probar la reproducción integrada.</p>
      <label class="drive-link-label" for="drive-video-url">Enlace del vídeo de Drive</label>
      <input class="drive-link-input" id="drive-video-url" type="url" inputmode="url" autocomplete="url" placeholder="https://drive.google.com/file/d/…/view" aria-label="Enlace de Google Drive">
      <button class="local-file-button" type="button" id="connect-drive-video">Conectar vídeo de Drive</button>
      <small class="local-file-note" id="drive-link-note">Para esta prueba, utiliza un vídeo propio o autorizado. El enlace se guarda solo en este navegador.</small>
      <div class="player-divider"><span>O BIEN</span></div>
      <button class="local-file-button local-file-button-secondary" type="button" id="choose-local-video">Elegir vídeo desde este Mac</button>
      <input class="local-video-input" id="local-video-file" type="file" accept="video/mp4,.mp4,video/*" aria-label="Seleccionar un vídeo guardado en este Mac">
      <small class="local-file-note">La opción local no sube ni comparte el archivo.</small>
    </div>`;

  const connectButton = player.querySelector('#connect-drive-video');
  const driveInput = player.querySelector('#drive-video-url');
  const driveNote = player.querySelector('#drive-link-note');
  connectButton.addEventListener('click', () => {
    const fileId = getDriveFileId(driveInput.value);
    if (!fileId) {
      driveNote.textContent = 'No reconozco ese enlace. Pega el enlace de uso compartido o el código de inserción de un archivo de Google Drive.';
      driveNote.classList.add('error');
      return;
    }
    try { localStorage.setItem(driveStorageKey(item, episodeNumber), fileId); }
    catch {
      driveNote.textContent = 'El navegador no ha permitido guardar el enlace. Puedes volver a intentarlo o usar el reproductor local.';
      driveNote.classList.add('error');
      return;
    }
    renderEpisodePlayer(item, episodeNumber);
  });
  const chooseButton = player.querySelector('#choose-local-video');
  const fileInput = player.querySelector('#local-video-file');
  chooseButton.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    const looksLikeVideo = file.type.startsWith('video/') || /\.(mp4|m4v|mov|webm|ogv|avi|mkv)$/i.test(file.name);
    if (!looksLikeVideo) {
      const note = player.querySelector('.local-file-note:last-child');
      if (note) note.textContent = 'Ese archivo no parece ser un vídeo. Selecciona un archivo MP4 u otro formato de vídeo.';
      return;
    }
    clearLocalVideoUrl();
    localVideoObjectUrl = URL.createObjectURL(file);
    player.replaceChildren();
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.setAttribute('aria-label', `${episodeLabel}: vídeo local`);
    video.src = localVideoObjectUrl;
    video.addEventListener('ended', () => markEpisodeWatchedFromPlayback(item, episodeNumber));
    const caption = document.createElement('p');
    caption.className = 'local-video-caption';
    caption.textContent = `Reproduciendo desde este Mac: ${file.name}`;
    player.append(video, caption);
    video.load();
  });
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
