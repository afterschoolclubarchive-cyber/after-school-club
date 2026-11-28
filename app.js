const demoItems = [
  {
    id: 'mermaid-melody-pichi-pichi-pitch',
    kind: 'series',
    title: 'Mermaid Melody: Pichi Pichi Pitch',
    subtitle: 'Japón · 2003 · 1 temporada · 52 episodios',
    year: '2003',
    episodes: '1 temporada · 52 episodios',
    seasons: [{ number: 1, episodeCount: 52 }],
    genres: ['Fantasía', 'Música', 'Chicas mágicas', 'Romance'],
    synopsis: 'Lucía, princesa sirena del Pacífico Norte, llega al mundo humano para recuperar la perla mágica que confió años atrás a un chico. Con el poder de la música, tendrá que proteger los reinos submarinos de una amenaza creciente.',
    posterClass: 'poster-mermaid',
    colour: '#78B9C9',
    // Solo se añadirán fuentes de vídeo cuya inserción y difusión estén autorizadas.
    episodeSources: {}
  },
  {
    id: 'lunaticos-loonatics-unleashed',
    kind: 'series',
    title: 'Lunáticos',
    originalTitle: 'Loonatics Unleashed',
    subtitle: 'EE. UU. · 2005–2007 · 2 temporadas · 26 episodios',
    year: '2005–2007',
    episodes: '2 temporadas · 26 episodios',
    seasons: [
      { number: 1, episodeCount: 13 },
      { number: 2, episodeCount: 13 }
    ],
    genres: ['Animación', 'Acción', 'Ciencia ficción', 'Comedia'],
    synopsis: 'En el año 2772, un meteorito transforma a varios habitantes de Acmetrópolis. Seis descendientes futuristas de los Looney Tunes desarrollan poderes especiales y forman un equipo de superhéroes para proteger la ciudad.',
    posterClass: 'poster-loonatics',
    colour: '#7785A2',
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
  catch { /* La web conserva el último episodio durante esta visita aunque no se pueda guardar. */ }
}
function getSeasons(item) {
  if (Array.isArray(item.seasons) && item.seasons.length) return item.seasons;
  return [{ number: 1, episodeCount: Number(item.episodeCount || 0) }];
}
function getSeason(item, seasonNumber) {
  return getSeasons(item).find(season => Number(season.number) === Number(seasonNumber)) || getSeasons(item)[0];
}
function getItemProgress(item) {
  const saved = episodeProgress[item.id] || {};
  const seasons = getSeasons(item);
  const lastSeason = Number(saved.lastSeason) || 1;
  const season = getSeason(item, lastSeason);
  const lastEpisode = Math.min(Number(season.episodeCount || 1), Math.max(1, Number(saved.lastEpisode) || 1));
  return { lastSeason: Number(season.number), lastEpisode, hasStarted: Boolean(saved.hasStarted) };
}
function setLastEpisode(item, seasonNumber, episodeNumber) {
  episodeProgress[item.id] = { lastSeason: Number(seasonNumber), lastEpisode: Number(episodeNumber), hasStarted: true };
  saveEpisodeProgress();
}
function updateCount() {
  const count = document.getElementById('list-count');
  if (count) count.textContent = savedIds.length;
}
function showView(name) {
  document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.view === (name === 'title' ? 'series' : name));
  });
  const target = document.getElementById(`view-${name}`);
  if (target) target.classList.add('active');
  if (name === 'series') {
    const search = document.getElementById('series-search');
    const query = (search?.value || '').trim().toLowerCase();
    const series = demoItems.filter(item => item.kind === 'series' && `${item.title} ${item.originalTitle || ''} ${item.subtitle || ''} ${(item.genres || []).join(' ')}`.toLowerCase().includes(query));
    renderGrid('series-grid', series, query ? 'Todavía no hay títulos que coincidan con esa búsqueda.' : 'Tu estantería de series espera su primer título.');
  }
  if (name === 'my-list') renderGrid('my-list-grid', demoItems.filter(item => savedIds.includes(item.id)), 'Tu lista espera su primer favorito.');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function posterMarkup(item, colour) {
  const kindLabel = 'SERIE';
  let art = '<span class="poster-symbol">▶</span>';
  if (item.posterClass === 'poster-mermaid') {
    art = `<span class="mermaid-pearl pearl-one"></span><span class="mermaid-pearl pearl-two"></span><span class="mermaid-pearl pearl-three"></span><div class="mermaid-poster-title"><span>MERMAID</span><strong>MELODY</strong><small>PICHI PICHI PITCH</small></div><span class="mermaid-wave">✧　~　✧</span>`;
  } else if (item.posterClass === 'poster-loonatics') {
    art = `<span class="loonatics-orbit orbit-a"></span><span class="loonatics-orbit orbit-b"></span><div class="loonatics-poster-title"><small>THE NEXT GENERATION</small><strong>LOONATICS</strong><span>UNLEASHED</span></div><span class="loonatics-cityline">ACMETRÓPOLIS · 2772</span>`;
  }
  return `<div class="poster ${escapeHtml(item.posterClass || '')}" style="--poster-colour:${escapeHtml(colour)}"><span class="poster-tag">${kindLabel}</span>${art}<span class="poster-hover-label">ABRIR SERIE</span></div>`;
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
    <div class="card-footer"><span class="card-open-hint">ENTRAR EN LA SERIE <span aria-hidden="true">↗</span></span><button class="save-button ${isSaved ? 'saved' : ''}" type="button" aria-label="${isSaved ? 'Quitar de' : 'Añadir a'} Mi lista" title="${isSaved ? 'Quitar de' : 'Añadir a'} Mi lista">${isSaved ? '♥' : '♡'}</button></div>`;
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
function makeEpisodeButton(seasonNumber, episodeNumber, activeEpisode) {
  const number = String(episodeNumber).padStart(2, '0');
  return `<button class="episode-button${episodeNumber === activeEpisode ? ' active' : ''}" type="button" data-season="${seasonNumber}" data-episode="${episodeNumber}" aria-label="Temporada ${seasonNumber}, episodio ${number}"><span class="episode-number">${number}</span><span>Episodio ${number}</span><span class="episode-play">▶</span></button>`;
}
function renderTitlePage(item) {
  const titleView = document.getElementById('view-title');
  const colour = item.colour || '#9FB6C9';
  const genres = (item.genres || []).map(genre => `<span class="genre-pill">${escapeHtml(genre)}</span>`).join('');
  const seasons = getSeasons(item);
  const totalEpisodeCount = seasons.reduce((sum, season) => sum + Number(season.episodeCount || 0), 0);
  const progress = getItemProgress(item);
  const initialSeason = progress.lastSeason;
  const initialEpisode = progress.lastEpisode;
  const initialSeasonInfo = getSeason(item, initialSeason);
  const episodeButtons = Array.from({ length: Number(initialSeasonInfo.episodeCount || 0) }, (_, index) => makeEpisodeButton(initialSeason, index + 1, initialEpisode)).join('');
  const seasonSelector = seasons.length > 1
    ? `<label class="season-select-label" for="season-select">Temporada <select id="season-select" class="season-select">${seasons.map(season => `<option value="${season.number}" ${Number(season.number) === initialSeason ? 'selected' : ''}>Temporada ${season.number}</option>`).join('')}</select></label>`
    : `<span class="single-season-label">Temporada 1</span>`;
  const continueLabel = progress.hasStarted
    ? `Continuar · T${initialSeason} E${String(initialEpisode).padStart(2, '0')}`
    : `Ver episodio 01`;

  titleView.innerHTML = `
    <div class="title-page-top"><button class="back-button" type="button" id="back-to-series"><span aria-hidden="true">←</span> Volver a series</button><span class="title-page-kicker">AFTER SCHOOL CLUB · AHORA EN REPRODUCCIÓN</span></div>
    <section class="title-hero">
      <div class="title-poster-wrap">${posterMarkup(item, colour).replace('poster-hover-label', 'poster-hover-label poster-hover-label-hidden')}</div>
      <div class="title-copy">
        <p class="eyebrow">SERIE DE LA COLECCIÓN</p>
        <h1>${escapeHtml(item.title)}</h1>
        <p class="title-metadata">${escapeHtml(item.year || '')}${item.episodes ? ` <span>·</span> ${escapeHtml(item.episodes)}` : ''}</p>
        <div class="genre-list">${genres}</div>
        <p class="title-synopsis">${escapeHtml(item.synopsis || 'Próximamente añadiremos más información sobre esta historia.')}</p>
        <div class="title-actions"><button class="title-save-button ${savedIds.includes(item.id) ? 'saved' : ''}" type="button" id="title-save">${savedIds.includes(item.id) ? '♥ En Mi lista' : '♡ Añadir a Mi lista'}</button><button class="title-continue-button" type="button" id="title-continue">▶ ${continueLabel}</button></div>
      </div>
    </section>
    ${totalEpisodeCount ? `
      <section class="watch-section" aria-label="Episodios">
        <div class="watch-section-heading"><div><p class="eyebrow">ELIGE POR DÓNDE SEGUIR</p><h2>Episodios</h2></div><span>${totalEpisodeCount} CAPÍTULOS</span></div>
        <div class="season-controls">${seasonSelector}</div>
        <div class="watch-layout">
          <div class="watch-player-column"><div class="episode-player" id="episode-player" aria-live="polite"></div><div class="episode-actions" id="episode-actions"></div></div>
          <div class="episode-list" id="episode-list" aria-label="Lista de episodios">${episodeButtons}</div>
        </div>
      </section>` : ''}`;

  titleView.querySelector('#back-to-series').addEventListener('click', () => showView('series'));
  titleView.querySelector('#title-save').addEventListener('click', () => {
    savedIds = savedIds.includes(item.id) ? savedIds.filter(id => id !== item.id) : [...savedIds, item.id];
    saveSaved();
    renderTitlePage(item);
  });
  if (totalEpisodeCount) {
    if (!progress.hasStarted) setLastEpisode(item, initialSeason, initialEpisode);
    titleView.querySelector('#title-continue').addEventListener('click', () => {
      document.getElementById('episode-player').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    const seasonSelect = titleView.querySelector('#season-select');
    if (seasonSelect) {
      seasonSelect.addEventListener('change', () => selectEpisode(item, Number(seasonSelect.value), 1));
    }
    titleView.querySelectorAll('.episode-button').forEach(button => {
      button.addEventListener('click', () => selectEpisode(item, Number(button.dataset.season), Number(button.dataset.episode)));
    });
    renderEpisodePlayer(item, initialSeason, initialEpisode);
    renderEpisodeActions(item, initialSeason, initialEpisode);
  }
}
function renderEpisodeList(item, seasonNumber, activeEpisode) {
  const list = document.getElementById('episode-list');
  if (!list) return;
  const season = getSeason(item, seasonNumber);
  list.innerHTML = Array.from({ length: Number(season.episodeCount || 0) }, (_, index) => makeEpisodeButton(Number(season.number), index + 1, activeEpisode)).join('');
  list.querySelectorAll('.episode-button').forEach(button => {
    button.addEventListener('click', () => selectEpisode(item, Number(button.dataset.season), Number(button.dataset.episode)));
  });
}
function renderEpisodeActions(item, seasonNumber, episodeNumber) {
  const actions = document.getElementById('episode-actions');
  if (!actions) return;
  const seasons = getSeasons(item);
  const currentSeason = getSeason(item, seasonNumber);
  const nextSeason = seasons.find(season => Number(season.number) > Number(currentSeason.number));
  let buttonLabel = 'Fin de la serie';
  let nextTarget = null;
  if (episodeNumber < Number(currentSeason.episodeCount || 0)) {
    buttonLabel = 'Siguiente episodio →';
    nextTarget = { season: Number(currentSeason.number), episode: episodeNumber + 1 };
  } else if (nextSeason) {
    buttonLabel = 'Siguiente temporada →';
    nextTarget = { season: Number(nextSeason.number), episode: 1 };
  }
  actions.innerHTML = `<div class="episode-action-meta"><strong>T${currentSeason.number} · Episodio ${String(episodeNumber).padStart(2, '0')}</strong><span>de ${currentSeason.episodeCount}</span></div><div class="episode-action-buttons"><button type="button" class="next-episode-button" id="next-episode" ${nextTarget ? '' : 'disabled'}>${buttonLabel}</button></div>`;
  const nextButton = actions.querySelector('#next-episode');
  if (nextTarget) nextButton.addEventListener('click', () => selectEpisode(item, nextTarget.season, nextTarget.episode));
}
function selectEpisode(item, seasonNumber, episodeNumber) {
  const season = getSeason(item, seasonNumber);
  const safeSeason = Number(season.number);
  const safeEpisode = Math.min(Number(season.episodeCount || 1), Math.max(1, episodeNumber));
  setLastEpisode(item, safeSeason, safeEpisode);
  const seasonSelect = document.getElementById('season-select');
  if (seasonSelect) seasonSelect.value = String(safeSeason);
  renderEpisodeList(item, safeSeason, safeEpisode);
  renderEpisodePlayer(item, safeSeason, safeEpisode);
  renderEpisodeActions(item, safeSeason, safeEpisode);
}
function driveStorageKey(item, seasonNumber, episodeNumber) {
  const seasons = getSeasons(item);
  if (seasons.length === 1) return `${driveLocalPrefix}${item.id}:${episodeNumber}`;
  return `${driveLocalPrefix}${item.id}:S${seasonNumber}:E${episodeNumber}`;
}
function getLegacyDriveStorageKey(item, episodeNumber) {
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
function episodeLabelText(item, seasonNumber, episodeNumber) {
  return getSeasons(item).length > 1
    ? `Temporada ${seasonNumber} · Episodio ${String(episodeNumber).padStart(2, '0')}`
    : `Episodio ${String(episodeNumber).padStart(2, '0')}`;
}
function renderDrivePlayer(player, item, seasonNumber, episodeNumber, fileId) {
  const episodeLabel = episodeLabelText(item, seasonNumber, episodeNumber);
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
    try { localStorage.removeItem(driveStorageKey(item, seasonNumber, episodeNumber)); } catch { /* El reproductor sigue funcionando sin almacenamiento local. */ }
    renderEpisodePlayer(item, seasonNumber, episodeNumber);
  });
}
function clearLocalVideoUrl() {
  if (localVideoObjectUrl) {
    URL.revokeObjectURL(localVideoObjectUrl);
    localVideoObjectUrl = null;
  }
}
function renderEpisodePlayer(item, seasonNumber, episodeNumber) {
  const player = document.getElementById('episode-player');
  if (!player) return;
  clearLocalVideoUrl();
  const sourceKey = getSeasons(item).length > 1 ? `${seasonNumber}:${episodeNumber}` : episodeNumber;
  const source = item.episodeSources?.[sourceKey];
  const episodeLabel = episodeLabelText(item, seasonNumber, episodeNumber);
  if (source && source.url) {
    let parsedUrl;
    try { parsedUrl = new URL(source.url); }
    catch { player.textContent = 'La dirección del vídeo no es válida.'; return; }
    if (parsedUrl.protocol !== 'https:') {
      player.textContent = 'Por seguridad, el reproductor solo admite direcciones HTTPS.';
      return;
    }
    if (source.type === 'video') {
      player.innerHTML = `<video controls playsinline preload="metadata" aria-label="${escapeHtml(episodeLabel)}"><source src="${escapeHtml(parsedUrl.href)}">Tu navegador no puede reproducir este vídeo.</video>`;
    } else if (source.type === 'embed') {
      player.innerHTML = `<iframe src="${escapeHtml(parsedUrl.href)}" title="${escapeHtml(episodeLabel)}" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    } else {
      player.textContent = 'El tipo de reproductor todavía no está configurado.';
    }
    return;
  }
  let savedDriveId = null;
  try {
    savedDriveId = localStorage.getItem(driveStorageKey(item, seasonNumber, episodeNumber));
    // Conserva los enlaces guardados en versiones anteriores para las series de una sola temporada.
    if (!savedDriveId && getSeasons(item).length === 1) savedDriveId = localStorage.getItem(getLegacyDriveStorageKey(item, episodeNumber));
  } catch { /* El usuario todavía puede probar el vídeo local. */ }
  if (savedDriveId) {
    renderDrivePlayer(player, item, seasonNumber, episodeNumber, savedDriveId);
    return;
  }
  player.innerHTML = `
    <div class="player-placeholder player-local-placeholder">
      <span class="player-play-mark">▶</span>
      <strong>${escapeHtml(episodeLabel)}</strong>
      <p>Conecta un vídeo de Google Drive para probar la reproducción integrada.</p>
      <label class="drive-link-label" for="drive-video-url">Enlace del vídeo de Drive</label>
      <input class="drive-link-input" id="drive-video-url" type="url" inputmode="url" autocomplete="url" placeholder="https://drive.google.com/file/d/…/view" aria-label="Enlace de Google Drive">
      <button class="local-file-button" type="button" id="connect-drive-video">Conectar vídeo de Drive</button>
      <small class="local-file-note" id="drive-link-note">Utiliza vídeos propios o autorizados. El enlace se guarda solo en este navegador.</small>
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
    try { localStorage.setItem(driveStorageKey(item, seasonNumber, episodeNumber), fileId); }
    catch {
      driveNote.textContent = 'El navegador no ha permitido guardar el enlace. Puedes volver a intentarlo o usar el reproductor local.';
      driveNote.classList.add('error');
      return;
    }
    renderEpisodePlayer(item, seasonNumber, episodeNumber);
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
  if (!grid) return;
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
const seriesSearch = document.getElementById('series-search');
if (seriesSearch) {
  seriesSearch.addEventListener('input', event => {
    const query = event.target.value.toLowerCase();
    const filtered = demoItems.filter(item => item.kind === 'series' && `${item.title} ${item.originalTitle || ''} ${item.subtitle || ''} ${(item.genres || []).join(' ')}`.toLowerCase().includes(query));
    renderGrid('series-grid', filtered, 'Todavía no hay títulos que coincidan con esa búsqueda.');
  });
}
renderAll();
