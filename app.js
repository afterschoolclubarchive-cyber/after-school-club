const demoItems = [
  {
    id: 'mermaid-melody-pichi-pichi-pitch',
    kind: 'series',
    title: 'Mermaid Melody: Pichi Pichi Pitch',
    subtitle: 'Japón · 2003–2004 · 2 temporadas · 91 episodios',
    year: '2003–2004',
    episodes: '2 temporadas · 91 episodios',
    seasons: [
      { number: 1, episodeCount: 52, label: 'Temporada 1 (Pichi Pichi Pitch)' },
      { number: 2, episodeCount: 39, label: 'Temporada 2 (Pure)' }
    ],
    episodeTitles: {
      1: ["Las lágrimas de la perla","Sentimientos inconfesables","Sentimientos contradictorios","Princesa solitaria","Un beso gélido","Amor a la luz de las velas","Celos de sirena","Sentimientos congelados","Una melodía robada","Huellas del pasado","El anillo de los deseos","Corazones desencontrados","El ritual de la sirena","Recuerdos bajo el cielo estrellado","Una promesa en la playa","Sentimientos ocultos","Un beso fugaz","Una joven visitante","Tentaciones de verano","Una carta de amor del mar","Un pequeño primer amor","Una chica deslumbrante","Fiebre de amor","Soñando con ser la novia","El chico a la luz de la luna","La canción de Karen","Corazón ingenuo","Lazos","Una confesión enmascarada","La mirada gélida","Una trampa peligrosa","Los sueños son del color del amor","Incidente en el parque de atracciones","La sirena perdida","La canción de la tristeza","Bebé querido","La pareja rumoreada","Un regalo de Navidad","P en P (Pánico en Pearl Piari)","Una épica batalla del primer sueño de Año Nuevo","Amor entre adultos","El lugar de una lágrima","Canción de sospecha","Un milagro en una noche nevada","Sentimientos de pareja","Adiós","Una invitación oscura","La pesadilla de Kaito","Latido del corazón","La oscuridad del corazón","La verdad resucitada","El último beso"],
      2: ["Mañana de separación","Aquel horizonte","Melodía aguamarina","Una premonición de felicidad","Maestro","El joven","Corazón robado","El fin de los recuerdos","Estudio de amor","Sentimientos restantes","Los sentimientos de su hermano","La luz de la sirena marina","Su secreto","Voz desde la oscuridad","Oración de los siete mares","¡Vacaciones de verano! ¡Reunámonos todos!","Celebración de una noche de verano","Laberinto de estrellas","Canción de curación","Detectives del amor","Intrusión del amor","Ladrón de recuerdos","Sentimientos ocultos","¡Ojalá...!","Fortuna del amor","Debut de idol","Hermanas separadas","El jardín de flores de Seira","La melancolía de los ángeles","Abrázame...","La última carta de amor","Recuerdos desaparecidos en el mar","Corazón inquieto","Tentaciones de una pluma blanca","En lugar de una despedida...","El fin de la desesperación","Hacia el castillo en el cielo...","Batalla en Nochebuena","Hacia ese sueño"]
    },
    genres: ['Animación', 'Fantasía', 'Romance', 'Musical'],
    subgenres: ['Anime', 'Chicas mágicas', 'Sirenas', 'Aventura submarina', 'Romance juvenil', 'Música y canciones'],
    subgenresByGenre: { 'Animación': ['Anime', 'Chicas mágicas'], 'Fantasía': ['Sirenas', 'Aventura submarina'], 'Romance': ['Romance juvenil'], 'Musical': ['Música y canciones'] },
    synopsis: 'Lucía, princesa sirena del Pacífico Norte, llega al mundo humano para recuperar la perla mágica que confió años atrás a un chico. Con el poder de la música, tendrá que proteger los reinos submarinos de una amenaza creciente.',
    posterClass: 'poster-mermaid',
    posterImage: 'https://raw.githubusercontent.com/afterschoolclubarchive-cyber/after-school-club/main/Mermaid%20melody.jpg', // Portada subida al repositorio.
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
    episodeTitles: {
      1: ["Lunáticos sobre hielo","El ataque de los Fuz-Z","La capa de Black Velvet","Problemas climáticos","Yendo bajo tierra","El cometa viene","El mundo es mi circo","Detengan el mundo, que me quiero bajar","Sypher","Tiempo después del tiempo","La amenaza de Neurona","Acmegeddon — Parte 1","Acmegeddon — Parte 2"],
      2: ["Los secretos de la super espada del guardián","El maléfico delfín","Yo soy eslamático","El heredero del trono","Negocios de la familia","Héroe por accidente","El cazador","Vinieron del espacio","Apocalypso","Mentiras rosas","El músico villano","La caída de Blanc — Parte 1","La caída de Blanc — Parte 2"]
    },
    genres: ['Animación', 'Acción y aventura', 'Ciencia ficción', 'Comedia'],
    subgenres: ['Animación de superhéroes', 'Superhéroes', 'Futuro distópico', 'Humor de aventuras'],
    subgenresByGenre: { 'Animación': ['Animación de superhéroes'], 'Acción y aventura': ['Superhéroes'], 'Ciencia ficción': ['Futuro distópico'], 'Comedia': ['Humor de aventuras'] },
    synopsis: 'En el año 2772, un meteorito transforma a varios habitantes de Acmetrópolis. Seis descendientes futuristas de los Looney Tunes desarrollan poderes especiales y forman un equipo de superhéroes para proteger la ciudad.',
    posterClass: 'poster-loonatics',
    posterImage: 'https://raw.githubusercontent.com/afterschoolclubarchive-cyber/after-school-club/main/Loonatics%20unleashed.jpg', // Portada subida al repositorio.
    colour: '#7785A2',
    episodeSources: {}
  },
  {
    id: 'linterna-verde-serie-animada',
    kind: 'series',
    title: 'Linterna Verde: La serie animada',
    originalTitle: 'Green Lantern: The Animated Series',
    subtitle: 'EE. UU. · 2011–2013 · 1 temporada · 26 episodios',
    year: '2011–2013',
    episodes: '1 temporada · 26 episodios',
    seasons: [
      { number: 1, episodeCount: 26, label: 'Temporada 1' }
    ],
    episodeTitles: {
      1: ["Este es mi poder — Parte 1","Este es mi poder — Parte 2","Presos","En el abismo","Heredera al trono","Planeta perdido","Juicio","El miedo mismo","En el amor y en la guerra","Cambio de régimen","Club de vuelo","Invasión","Regreso","El nuevo chico","Reinicio","Linterna a vapor","Esperanza azul","Prisionero de Sinestro","Pérdida","Furia fría","Babel","El amor es un campo de batalla","Larfleeze","Marcada","Ranx","Materia oscura"]
    },
    genres: ['Animación', 'Acción y aventura', 'Ciencia ficción', 'Drama'],
    subgenres: ['Superhéroes', 'Aventura espacial', 'Cómic superheroico'],
    subgenresByGenre: { 'Animación': ['Animación de superhéroes'], 'Acción y aventura': ['Superhéroes'], 'Ciencia ficción': ['Aventura espacial'], 'Drama': ['Cómic superheroico'] },
    synopsis: 'Hal Jordan y Kilowog recorren los confines del espacio de los Guardianes a bordo de una nave experimental. Junto a Razer y Aya, tendrán que enfrentarse al Cuerpo de los Linternas Rojos y a nuevas amenazas que ponen en peligro el equilibrio de la galaxia.',
    posterClass: 'poster-greenlantern',
    posterImage: 'https://raw.githubusercontent.com/afterschoolclubarchive-cyber/after-school-club/main/Linterna%20verde.jpg',
    colour: '#39885E',
    episodeSources: {}
  },

  {
    id: 'fanboy-y-chum-chum',
    kind: 'series',
    title: 'Fanboy y Chum Chum',
    originalTitle: 'Fanboy & Chum Chum',
    subtitle: 'EE. UU. · 2009–2014 · 2 temporadas · 100 episodios',
    year: '2009–2014',
    episodes: '2 temporadas · 100 episodios',
    seasons: [
      { number: 1, episodeCount: 52, label: 'Temporada 1' },
      { number: 2, episodeCount: 48, label: 'Temporada 2' }
    ],
    episodeTitles: {
      1: [
        "Kyle, el Conjurador", "Escoge Una Nariz", "El Conserje Contraataca", "El Día del Dólar Final",
        "Te lo Cambio por un Día", "Una Venta Difícil", "El Cementerio de Mascotas Digitales", "Fanboy Apesta",
        "Yo, Fanbot", "La Enfermedad de Berry", "Chimpancé Chiflado", "Mi Tesoro", "Fancolmillo",
        "Monstruo en la Niebla", "¿Dónde Está mi Cerebro?", "Novios y Superhéroes", "Gripe Aviar",
        "Amada Moppy", "Haciendo el Vikingo", "Aprendices de Conserje", "Disculpe", "Mañana Nocturna",
        "Marsha, Marsha, Marsha", "El Cliente Secreto", "El Rey de las Inocentadas", "La Bazofia Mutante",
        "Retirada Total", "Recargas Gratis", "El Frostibús", "El Juguete Delator", "Guerra Fría",
        "Fanboy en la Burbuja de Plástico", "Sigmund, el Brujo", "En Busca del Tesoro Perdido",
        "Fanboy Contra la Montaña", "El Increíble Fanboy Menguante", "Angustia por la Separación",
        "Pendiente de un Hilo", "Comentario del Libro de los Muertos", "Stan Árctica",
        "La Montaña Rusa Man Arctica", "Fan Bidiestrus", "Salvar al Soldado Chum Chum",
        "Locura de Sintonía", "El Premio Oculto", "La Guerra de los Quioscos", "El Señor de los Anillos",
        "El Increíble Chulk", "El Código Vikingo", "El Gran Misterio de la Bicicleta", "Reeducando a Boog",
        "Tú la Llevas"
      ],
      2: [
        "¡Yo Soy Man-Árctica!", "Una Historia sin Juguetes", "Chum Coin", "Chuletas",
        "Atrapados en el Colegio", "Regreso al Futuro", "Diente por Diente", "El Gran Vapuleador",
        "Regalo No Solicitado", "La Espada del Trono", "Cerebro Congelado", "Día Pringoso",
        "Echando Chispas", "Negocios de Familia", "Alumnos en los Pasillos",
        "Vacaciones de Ensueño en la Frigotienda", "Excursión a las Minas de Bazofia", "¡Gritos de Terror!",
        "El Iglú de la Irritación", "Hipnotozado", "Robo-Mance", "Cascamoferizo", "Estruja la Burbuja",
        "La Forma Misteriosa", "La Última Chuche de Fresa", "Apagón", "Dolor de Dientes",
        "Campeón Chiflado", "Piojos y Más Piojos", "Cuentas Pendientes", "Fe-Fe-liz Nievidad",
        "Cara Graciosa", "¡Suelta esa Galleta!", "Dos Billetes a Amigloria", "Los Ganadores",
        "Juego de Brujos", "El Borrador Ultrarápido", "Héroes Contra Villanos",
        "Las Alienígenas Come Caras del Planeta X", "La Fiebre del Oro Rosa", "Campamento Man Árctica",
        "Operación Colegas", "Un Día Normal", "Microfoneando", "Frigo Frikis", "Súper Compinches",
        "El Ataque de los Clones", "El Club Secreto"
      ]
    },
    genres: ['Animación', 'Comedia', 'Ciencia ficción'],
    subgenres: ['Animación 3D', 'Humor absurdo', 'Superhéroes', 'Amistad', 'Aventuras disparatadas'],
    subgenresByGenre: {
      'Animación': ['Animación 3D'],
      'Comedia': ['Humor absurdo', 'Aventuras disparatadas'],
      'Ciencia ficción': ['Superhéroes', 'Amistad']
    },
    synopsis: 'Fanboy y Chum Chum son dos amigos inseparables, fanáticos de los superhéroes y la ciencia ficción. Con sus disfraces, una imaginación desbordante y una energía inagotable, convierten cualquier día normal en una aventura disparatada.',
    posterClass: 'poster-fanboy',
    posterImage: 'https://raw.githubusercontent.com/afterschoolclubarchive-cyber/after-school-club/main/Fanboy%20y%20chumchum.jpg',
    colour: '#B6A9D2',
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
let activeGenre = '';
let activeGenreType = 'genre';
let selectedGenrePage = '';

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
  return { lastSeason: Number(season.number), lastEpisode, hasStarted: Boolean(saved.hasStarted), lastUpdated: Number(saved.lastUpdated) || 0 };
}
function setLastEpisode(item, seasonNumber, episodeNumber) {
  episodeProgress[item.id] = { lastSeason: Number(seasonNumber), lastEpisode: Number(episodeNumber), hasStarted: true, lastUpdated: Date.now() };
  saveEpisodeProgress();
}
function updateCount() {
  const count = document.getElementById('list-count');
  if (count) count.textContent = savedIds.length;
}

function slugify(value) {
  return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function renderGenreNavMenu() {
  const menu = document.getElementById('genres-nav-menu');
  if (!menu) return;
  const genres = [...new Set(demoItems.filter(item => item.kind === 'series').flatMap(item => item.genres || []))]
    .sort((a, b) => a.localeCompare(b, 'es'));
  menu.replaceChildren();
  genres.forEach(genre => {
    const link = document.createElement('a');
    link.href = `#genre-${slugify(genre)}`;
    link.textContent = genre;
    link.addEventListener('click', event => {
      event.preventDefault();
      selectedGenrePage = genre;
      activeGenre = '';
      activeGenreType = 'genre';
      showView('genres');
      const dropdown = document.getElementById('genres-nav-dropdown');
      const trigger = dropdown?.querySelector('.nav-dropdown-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      dropdown?.classList.remove('is-open');
    });
    menu.appendChild(link);
  });
}

function showView(name) {
  document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.view === (name === 'title' ? 'series' : name));
  });
  const target = document.getElementById(`view-${name}`);
  if (target) target.classList.add('active');
  if (name === 'home') renderHomeSections();
  if (name === 'series') renderSeriesView();
  if (name === 'search') { renderSearchResults(); const searchInput = document.getElementById('catalog-search'); if (searchInput) searchInput.focus({ preventScroll: true }); }
  if (name === 'genres') renderGenres();
  if (name === 'my-list') renderGrid('my-list-grid', demoItems.filter(item => savedIds.includes(item.id)), 'Tu lista espera su primer favorito.');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function getFilteredSeries() {
  return demoItems.filter(item => {
    if (item.kind !== 'series') return false;
    const filterValues = activeGenreType === 'subgenre' ? (item.subgenres || []) : (item.genres || []);
    const matchesGenre = !activeGenre || filterValues.some(value => value.toLocaleLowerCase('es') === activeGenre.toLocaleLowerCase('es'));
    return matchesGenre;
  });
}
function renderSeriesView() {
  const series = getFilteredSeries();
  const countLabel = document.getElementById('series-count-label');
  const clearFilter = document.getElementById('clear-genre-filter');
  if (countLabel) {
    const countText = `${series.length} ${series.length === 1 ? 'SERIE' : 'SERIES'} EN EL CLUB`;
    countLabel.textContent = activeGenre ? `${countText} · ${activeGenre.toLocaleUpperCase('es')}` : countText;
  }
  if (clearFilter) clearFilter.hidden = !activeGenre;
  const filterLabel = activeGenreType === 'subgenre' ? 'subgénero' : 'género';
  const emptyText = activeGenre ? `Todavía no hay series de ${filterLabel} «${activeGenre}».` : 'Tu estantería de series espera su primer título.';
  renderGrid('series-grid', series, emptyText);
}
function renderGenres() {
  const grid = document.getElementById('genres-grid');
  if (!grid) return;
  const view = document.getElementById('view-genres');
  const intro = view?.querySelector('.page-intro');
  const eyebrow = intro?.querySelector('.eyebrow');
  const heading = intro?.querySelector('h1');
  const description = intro?.querySelector('p:last-child');
  const footnote = view?.querySelector('.genre-footnote');

  const byGenre = new Map();
  demoItems.filter(item => item.kind === 'series').forEach(item => {
    (item.genres || []).forEach(genre => {
      if (!byGenre.has(genre)) byGenre.set(genre, { items: [], subgenres: new Set() });
      const entry = byGenre.get(genre);
      entry.items.push(item);
      (item.subgenresByGenre?.[genre] || []).forEach(subgenre => entry.subgenres.add(subgenre));
    });
  });
  const entries = [...byGenre.entries()].sort((a, b) => a[0].localeCompare(b[0], 'es'));
  grid.replaceChildren();

  const backButton = intro?.querySelector('.genre-back-button');
  const selectedEntry = selectedGenrePage
    ? entries.find(([genre]) => genre.toLocaleLowerCase('es') === selectedGenrePage.toLocaleLowerCase('es'))
    : null;

  if (selectedEntry) {
    const [genre, data] = selectedEntry;
    if (eyebrow) eyebrow.textContent = 'EXPLORA LA COLECCIÓN';
    if (heading) heading.innerHTML = `Género <em>${escapeHtml(genre)}.</em>`;
    if (description) description.textContent = `Todas las series de ${genre} que forman parte del club.`;
    if (footnote) footnote.hidden = true;

    let back = backButton;
    if (!back && intro) {
      back = document.createElement('button');
      back.type = 'button';
      back.className = 'genre-back-button';
      back.textContent = '← Todos los géneros';
      intro.insertBefore(back, intro.firstChild);
    }
    if (back) {
      back.onclick = () => {
        selectedGenrePage = '';
        renderGenres();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    }

    const subgenres = document.createElement('div');
    subgenres.className = 'genre-section-subgenres genre-detail-subgenres';
    [...data.subgenres].sort((a, b) => a.localeCompare(b, 'es')).forEach(subgenre => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'genre-subgenre-chip';
      chip.textContent = subgenre;
      chip.addEventListener('click', () => applyGenreFilter('subgenre', subgenre));
      subgenres.appendChild(chip);
    });
    if (data.subgenres.size) grid.appendChild(subgenres);

    const cards = document.createElement('div');
    cards.className = 'catalogue-grid genre-detail-grid';
    data.items.forEach(item => cards.appendChild(makeCard(item)));
    grid.appendChild(cards);
    return;
  }

  selectedGenrePage = '';
  if (eyebrow) eyebrow.textContent = 'ENCUENTRA TU PRÓXIMA HISTORIA';
  if (heading) heading.innerHTML = 'Un mundo de <em>géneros.</em>';
  if (description) description.textContent = 'Explora las series del club por género.';
  if (footnote) footnote.hidden = false;
  if (backButton) backButton.remove();

  if (!entries.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-message';
    empty.textContent = 'Los géneros aparecerán cuando añadamos las primeras series.';
    grid.appendChild(empty);
    return;
  }

  entries.forEach(([genre, data]) => {
    const section = document.createElement('section');
    section.className = 'genre-row';
    section.id = `genre-${slugify(genre)}`;

    const headingRow = document.createElement('div');
    headingRow.className = 'genre-section-heading';
    const title = document.createElement('h2');
    const titleLink = document.createElement('button');
    titleLink.type = 'button';
    titleLink.className = 'genre-title-link';
    titleLink.textContent = genre;
    const openGenrePage = () => {
      selectedGenrePage = genre;
      renderGenres();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    titleLink.addEventListener('click', openGenrePage);
    title.appendChild(titleLink);
    const count = document.createElement('span');
    count.className = 'genre-section-count';
    count.textContent = `${data.items.length} ${data.items.length === 1 ? 'SERIE' : 'SERIES'}`;

    const headingCopy = document.createElement('div');
    headingCopy.className = 'genre-heading-copy';
    headingCopy.append(title, count);

    const viewAll = document.createElement('button');
    viewAll.type = 'button';
    viewAll.className = 'view-all-genre';
    viewAll.textContent = 'Ver todo →';
    viewAll.addEventListener('click', openGenrePage);
    headingRow.append(headingCopy, viewAll);
    section.appendChild(headingRow);

    const rail = document.createElement('div');
    rail.className = 'genre-rail';
    rail.setAttribute('aria-label', `Series de ${genre}`);
    rail.tabIndex = 0;
    data.items.forEach(item => {
      const card = makeCard(item);
      card.classList.add('genre-rail-card');
      rail.appendChild(card);
    });
    section.appendChild(rail);
    grid.appendChild(section);
  });
}
function applyGenreFilter(type, value) {
  activeGenreType = type;
  activeGenre = value;
  selectedGenrePage = '';
  showView('series');
}

function posterMarkup(item, colour) {
  const kindLabel = 'SERIE';
  const rawImage = String(item.posterImage || '').trim();
  // Las portadas pueden vivir en images/ dentro del repositorio o en una URL HTTPS.
  const posterImage = rawImage.startsWith('images/') || rawImage.startsWith('https://') ? rawImage : '';
  let art = posterImage ? '' : '<span class="poster-symbol">▶</span>';
  if (!posterImage && item.posterClass === 'poster-mermaid') {
    art = `<span class="mermaid-pearl pearl-one"></span><span class="mermaid-pearl pearl-two"></span><span class="mermaid-pearl pearl-three"></span><div class="mermaid-poster-title"><span>MERMAID</span><strong>MELODY</strong><small>PICHI PICHI PITCH</small></div><span class="mermaid-wave">✧　~　✧</span>`;
  } else if (!posterImage && item.posterClass === 'poster-loonatics') {
    art = `<span class="loonatics-orbit orbit-a"></span><span class="loonatics-orbit orbit-b"></span><div class="loonatics-poster-title"><small>THE NEXT GENERATION</small><strong>LOONATICS</strong><span>UNLEASHED</span></div><span class="loonatics-cityline">ACMETRÓPOLIS · 2772</span>`;
  }
  const imageMarkup = posterImage ? `<img class="poster-image" src="${escapeHtml(posterImage)}" alt="Portada de ${escapeHtml(item.title)}" loading="lazy">` : '';
  return `<div class="poster ${escapeHtml(item.posterClass || '')} ${posterImage ? 'poster-with-image' : ''}" style="--poster-colour:${escapeHtml(colour)}">${imageMarkup}<span class="poster-tag">${kindLabel}</span>${art}</div>`;
}
function makeCard(item, options = {}) {
  const card = document.createElement('article');
  card.className = `catalogue-card${options.mode === 'continue' ? ' continue-card' : ''}`;
  const colour = item.colour || palette[Math.abs(item.id.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0)) % palette.length];
  const isSaved = savedIds.includes(item.id);
  const progress = getItemProgress(item);
  const contextLabel = options.mode === 'continue'
    ? `CONTINUAR · ${getSeasons(item).length > 1 ? `T${progress.lastSeason} ` : ''}E${String(progress.lastEpisode).padStart(2, '0')}`
    : options.mode === 'recommend' ? 'RECOMENDADA PARA TI' : '';
  card.innerHTML = `
    <button class="card-open" type="button" aria-label="Abrir ${escapeHtml(item.title)}" aria-expanded="false">
      ${posterMarkup(item, colour)}
      <span class="card-hover-overlay">
        <span class="card-title-meta">
          ${contextLabel ? `<span class="card-context-label">${escapeHtml(contextLabel)}</span>` : ''}
          <strong>${escapeHtml(item.title)}</strong>
          <small>${escapeHtml(item.subtitle || 'Una favorita que está esperando su momento')}</small>
          ${item.synopsis ? `<span class="card-synopsis">${escapeHtml(item.synopsis)}</span>` : ''}
          <span class="card-genre-line">${(item.genres || []).slice(0, 3).map(genre => escapeHtml(genre)).join(' · ')}</span>
        </span>
      </span>
    </button>
    <div class="card-footer">
      <button class="save-button ${isSaved ? 'saved' : ''}" type="button" aria-label="${isSaved ? 'Quitar de Mi lista' : 'Añadir a Mi lista'}" title="${isSaved ? 'Quitar de Mi lista' : 'Añadir a Mi lista'}">
        <span class="save-button-icon" aria-hidden="true">${isSaved ? '✓' : '+'}</span>
      </button>
    </div>`;
  const openButton = card.querySelector('.card-open');
  openButton.addEventListener('click', event => {
    // En pantallas táctiles, el primer toque descubre los detalles; el siguiente abre la ficha.
    if (window.matchMedia && window.matchMedia('(hover: none)').matches && !card.classList.contains('show-card-details')) {
      event.preventDefault();
      card.classList.add('show-card-details');
      openButton.setAttribute('aria-expanded', 'true');
      return;
    }
    openTitle(item);
  });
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
function getRecommendations() {
  const series = demoItems.filter(item => item.kind === 'series');
  if (series.length <= 1) return series;
  const preferenceSources = series.filter(item => savedIds.includes(item.id) || getItemProgress(item).hasStarted);
  const sourceIds = new Set(preferenceSources.map(item => item.id));
  const candidates = series.filter(item => !sourceIds.has(item.id));
  const pool = candidates.length ? candidates : series;
  if (!preferenceSources.length) return pool.slice(0, 4);

  const genreAffinity = new Map();
  const subgenreAffinity = new Map();
  preferenceSources.forEach(item => {
    const weight = (savedIds.includes(item.id) ? 4 : 0) + (getItemProgress(item).hasStarted ? 2 : 0);
    (item.genres || []).forEach(genre => genreAffinity.set(genre, (genreAffinity.get(genre) || 0) + weight));
    (item.subgenres || []).forEach(subgenre => subgenreAffinity.set(subgenre, (subgenreAffinity.get(subgenre) || 0) + weight));
  });
  return pool.map((item, index) => {
    const genreScore = (item.genres || []).reduce((sum, genre) => sum + (genreAffinity.get(genre) || 0), 0);
    const subgenreScore = (item.subgenres || []).reduce((sum, subgenre) => sum + (subgenreAffinity.get(subgenre) || 0), 0);
    return { item, score: genreScore + subgenreScore * 1.5, index };
  }).sort((a, b) => b.score - a.score || a.index - b.index).slice(0, 4).map(entry => entry.item);
}
function normalizeSearchText(value) {
  return String(value || '').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
function getSearchMatches(query) {
  const normalized = normalizeSearchText(String(query || '').trim());
  if (!normalized) return [];
  return demoItems.filter(item => {
    if (item.kind !== 'series') return false;
    const searchable = normalizeSearchText(`${item.title} ${item.originalTitle || ''} ${item.subtitle || ''} ${item.synopsis || ''} ${(item.genres || []).join(' ')} ${(item.subgenres || []).join(' ')}`);
    return searchable.includes(normalized);
  });
}
function renderSearchResults() {
  const input = document.getElementById('catalog-search');
  const resultsSection = document.getElementById('catalog-search-results');
  const clearButton = document.getElementById('catalog-search-clear');
  const hint = document.getElementById('catalog-search-hint');
  const label = document.getElementById('catalog-search-results-label');
  if (!input || !resultsSection) return;
  const query = input.value.trim();
  if (clearButton) clearButton.hidden = !query;
  resultsSection.hidden = !query;
  if (hint) hint.hidden = Boolean(query);
  if (!query) return;
  const matches = getSearchMatches(query);
  if (label) label.textContent = matches.length === 1 ? '1 RESULTADO' : `${matches.length} RESULTADOS`;
  renderGrid('catalog-search-grid', matches, 'No encontramos ninguna serie con esa búsqueda. Prueba con otro título o género.');
}
function renderHomeSections() {
  const newArrivalsGrid = document.getElementById('home-new-arrivals-grid');
  if (newArrivalsGrid) {
    // Las series se añaden al final de demoItems; la última incorporada aparece primero.
    const newest = demoItems.filter(item => item.kind === 'series').slice().reverse().slice(0, 8);
    renderGrid('home-new-arrivals-grid', newest, 'Todavía no hay incorporaciones.');
  }

  const continueSection = document.getElementById('home-continue-section');
  const continueGrid = document.getElementById('home-continue-grid');
  const started = demoItems.filter(item => item.kind === 'series' && getItemProgress(item).hasStarted)
    .sort((a, b) => getItemProgress(b).lastUpdated - getItemProgress(a).lastUpdated);
  if (continueSection && continueGrid) {
    continueSection.hidden = started.length === 0;
    continueGrid.replaceChildren();
    started.forEach(item => continueGrid.appendChild(makeCard(item, { mode: 'continue' })));
  }

  const recommendedGrid = document.getElementById('home-recommend-grid');
  if (recommendedGrid) {
    recommendedGrid.replaceChildren();
    getRecommendations().forEach(item => recommendedGrid.appendChild(makeCard(item, { mode: 'recommend' })));
  }
}
function episodeTitleText(item, seasonNumber, episodeNumber) {
  const titles = item.episodeTitles?.[Number(seasonNumber)];
  const title = Array.isArray(titles) ? titles[Number(episodeNumber) - 1] : '';
  return typeof title === 'string' ? title : '';
}
function makeEpisodeButton(item, seasonNumber, episodeNumber, activeEpisode) {
  const number = String(episodeNumber).padStart(2, '0');
  const title = episodeTitleText(item, seasonNumber, episodeNumber);
  const label = title || `Episodio ${number}`;
  const rawImage = String(item.posterImage || '').trim();
  const posterImage = rawImage.startsWith('images/') || rawImage.startsWith('https://') ? rawImage : '';
  const thumbnail = posterImage
    ? `<img class="episode-thumb-image" src="${escapeHtml(posterImage)}" alt="" loading="lazy">`
    : '';
  return `<button class="episode-button${episodeNumber === activeEpisode ? ' active' : ''}" type="button" data-season="${seasonNumber}" data-episode="${number}" aria-label="Temporada ${seasonNumber}, episodio ${number}: ${escapeHtml(label)}">
    <span class="episode-thumb" data-tone="${Number(episodeNumber) % 5}" aria-hidden="true">${thumbnail}<span class="episode-thumb-brand">AFTER SCHOOL CLUB</span><strong>${number}</strong><span class="episode-thumb-play">▶</span></span>
    <span class="episode-copy"><span class="episode-name">${escapeHtml(label)}</span><span class="episode-meta">EPISODIO ${number}</span></span>
  </button>`;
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
  const episodeButtons = Array.from({ length: Number(initialSeasonInfo.episodeCount || 0) }, (_, index) => makeEpisodeButton(item, initialSeason, index + 1, initialEpisode)).join('');
  const seasonSelector = seasons.length > 1
    ? `<label class="season-select-label" for="season-select">Temporada <select id="season-select" class="season-select">${seasons.map(season => `<option value="${season.number}" ${Number(season.number) === initialSeason ? 'selected' : ''}>${escapeHtml(season.label || `Temporada ${season.number}`)}</option>`).join('')}</select></label>`
    : `<span class="single-season-label">${escapeHtml(seasons[0].label || 'Temporada 1')}</span>`;
  const continueLabel = progress.hasStarted
    ? `Continuar · T${initialSeason} E${String(initialEpisode).padStart(2, '0')}`
    : `Ver episodio 01`;

  titleView.innerHTML = `
    <div class="title-page-top"><button class="back-button" type="button" id="back-to-series"><span aria-hidden="true">←</span> Volver a series</button><span class="title-page-kicker">AFTER SCHOOL CLUB · AHORA EN REPRODUCCIÓN</span></div>
    <section class="title-hero">
      <div class="title-poster-wrap">${posterMarkup(item, colour)}</div>
      <div class="title-copy">
        <p class="eyebrow">SERIE DE LA COLECCIÓN</p>
        <h1>${escapeHtml(item.title)}</h1>
        <p class="title-metadata">${escapeHtml(item.year || '')}${item.episodes ? ` <span>·</span> ${escapeHtml(item.episodes)}` : ''}</p>
        <div class="genre-list">${genres}</div>
        <p class="title-synopsis">${escapeHtml(item.synopsis || 'Próximamente añadiremos más información sobre esta historia.')}</p>
        <div class="title-actions"><button class="title-save-button ${savedIds.includes(item.id) ? 'saved' : ''}" type="button" id="title-save">${savedIds.includes(item.id) ? '✓ En mi lista' : '+ Guardar en mi lista'}</button><button class="title-continue-button" type="button" id="title-continue">▶ ${continueLabel}</button></div>
      </div>
    </section>
    ${totalEpisodeCount ? `
      <section class="watch-section" aria-label="Episodios">
        <div class="watch-section-heading"><div><p class="eyebrow">ELIGE POR DÓNDE SEGUIR</p><h2>Episodios</h2></div><span>${totalEpisodeCount} CAPÍTULOS · DESLIZA PARA EXPLORAR</span></div>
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
  list.innerHTML = Array.from({ length: Number(season.episodeCount || 0) }, (_, index) => makeEpisodeButton(item, Number(season.number), index + 1, activeEpisode)).join('');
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
  actions.innerHTML = `<div class="episode-action-meta"><strong>${escapeHtml(episodeLabelText(item, seasonNumber, episodeNumber))}</strong><span>de ${currentSeason.episodeCount}</span></div><div class="episode-action-buttons"><button type="button" class="next-episode-button" id="next-episode" ${nextTarget ? '' : 'disabled'}>${buttonLabel}</button></div>`;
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
  const season = getSeason(item, seasonNumber);
  const number = String(episodeNumber).padStart(2, '0');
  const title = episodeTitleText(item, seasonNumber, episodeNumber);
  const episodeLabel = title ? `Episodio ${number} — ${title}` : `Episodio ${number}`;
  return getSeasons(item).length > 1
    ? `${season.label || `Temporada ${seasonNumber}`} · ${episodeLabel}`
    : episodeLabel;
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
    try {
      localStorage.removeItem(driveStorageKey(item, seasonNumber, episodeNumber));
      if (Number(seasonNumber) === 1) localStorage.removeItem(getLegacyDriveStorageKey(item, episodeNumber));
    } catch { /* El reproductor sigue funcionando sin almacenamiento local. */ }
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
    // Conserva enlaces guardados antes de introducir varias temporadas en Mermaid Melody.
    if (!savedDriveId && Number(seasonNumber) === 1) savedDriveId = localStorage.getItem(getLegacyDriveStorageKey(item, episodeNumber));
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
function renderGrid(elementId, items, emptyText, options = {}) {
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
  items.forEach(item => grid.appendChild(makeCard(item, options)));
}
function renderAll() {
  renderHomeSections();
  renderSeriesView();
  renderGenres();
  renderGenreNavMenu();
  renderGrid('my-list-grid', demoItems.filter(item => savedIds.includes(item.id)), 'Tu lista espera su primer favorito.');
  updateCount();
}

document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', event => {
  if (button.classList.contains('nav-dropdown-trigger')) {
    if (window.matchMedia('(hover: none)').matches) {
      const dropdown = document.getElementById('genres-nav-dropdown');
      const opening = !dropdown.classList.contains('is-open');
      dropdown.classList.toggle('is-open', opening);
      button.setAttribute('aria-expanded', String(opening));
      if (opening) { event.preventDefault(); return; }
    }
    selectedGenrePage = '';
  }
  showView(button.dataset.view);
}));

document.querySelectorAll('[data-open-item]').forEach(button => button.addEventListener('click', () => {
  const item = demoItems.find(entry => entry.id === button.dataset.openItem);
  if (item) openTitle(item);
}));
document.querySelectorAll('.filter-tab').forEach(button => button.addEventListener('click', () => {
  button.parentElement.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
  button.classList.add('active');
}));
const catalogSearch = document.getElementById('catalog-search');
if (catalogSearch) {
  catalogSearch.addEventListener('input', renderSearchResults);
  catalogSearch.addEventListener('keydown', event => {
    if (event.key !== 'Enter') return;
    const matches = getSearchMatches(catalogSearch.value);
    if (matches.length === 1) openTitle(matches[0]);
  });
}
const catalogSearchClear = document.getElementById('catalog-search-clear');
if (catalogSearchClear) catalogSearchClear.addEventListener('click', () => {
  if (!catalogSearch) return;
  catalogSearch.value = '';
  renderSearchResults();
  catalogSearch.focus();
});
const clearGenreFilter = document.getElementById('clear-genre-filter');
if (clearGenreFilter) clearGenreFilter.addEventListener('click', () => {
  activeGenre = '';
  activeGenreType = 'genre';
  renderSeriesView();
});

// Pantalla de bienvenida: el botón abre la plataforma y recuerda la entrada en esta pestaña.
const entryScreen = document.getElementById('entry-screen');
const appShell = document.getElementById('app-shell');
const enterPlatformButton = document.getElementById('enter-platform');
const enteredSessionKey = 'after-school-club-entered-session';
function enterPlatform() {
  if (entryScreen) entryScreen.hidden = true;
  if (appShell) appShell.hidden = false;
  try { sessionStorage.setItem(enteredSessionKey, '1'); } catch { /* La entrada sigue funcionando aunque el almacenamiento esté bloqueado. */ }
  window.scrollTo({ top: 0, behavior: 'auto' });
}
if (enterPlatformButton) enterPlatformButton.addEventListener('click', enterPlatform);
try {
  if (sessionStorage.getItem(enteredSessionKey) === '1') enterPlatform();
} catch { /* Si el almacenamiento está bloqueado, se muestra la bienvenida. */ }



// El aviso superior siempre muestra la última serie incluida en el catálogo.
const latestAddedSeries = demoItems.filter(item => item.kind === 'series').slice(-1)[0];
const latestAddedTitle = document.getElementById('latest-added-title');
if (latestAddedTitle && latestAddedSeries) {
  latestAddedTitle.textContent = latestAddedSeries.title;
}

// Selector de apariencia: paleta y modo se guardan por separado.
const themeStorageKey = 'after-school-club-theme';
const themeModeStorageKey = 'after-school-club-theme-mode';
const availableThemes = ['nickelodeon', 'clan', 'boing', 'disney-channel'];
const availableModes = ['system', 'light', 'dark'];
const themeBackdrop = document.getElementById('theme-backdrop');
const themeOpenButton = document.getElementById('theme-open');
const themeCloseButton = document.getElementById('theme-close');
const themeOptionButtons = [...document.querySelectorAll('[data-theme-choice]')];
const modeOptionButtons = [...document.querySelectorAll('[data-mode-choice]')];
const themeModeHint = document.getElementById('theme-mode-hint');
const systemAppearance = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
let selectedDisplayMode = 'system';

function applyTheme(themeName, persist = true) {
  const selectedTheme = availableThemes.includes(themeName) ? themeName : 'nickelodeon';
  document.documentElement.dataset.theme = selectedTheme;
  themeOptionButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.themeChoice === selectedTheme));
  });
  if (persist) {
    try { localStorage.setItem(themeStorageKey, selectedTheme); }
    catch { /* La paleta cambia aunque el almacenamiento esté bloqueado. */ }
  }
}

function applyResolvedDisplayMode() {
  const resolvedMode = selectedDisplayMode === 'system'
    ? (systemAppearance && systemAppearance.matches ? 'dark' : 'light')
    : selectedDisplayMode;
  document.documentElement.dataset.mode = resolvedMode;
  document.documentElement.style.colorScheme = resolvedMode;
  modeOptionButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.modeChoice === selectedDisplayMode));
  });
  if (themeModeHint) {
    themeModeHint.textContent = selectedDisplayMode === 'system'
      ? 'Automático usa la apariencia configurada en tu dispositivo y sigue sus cambios.'
      : selectedDisplayMode === 'dark'
        ? 'La web mantendrá el modo oscuro, aunque cambies el ajuste de tu dispositivo.'
        : 'La web mantendrá el modo claro, aunque cambies el ajuste de tu dispositivo.';
  }
}

function applyDisplayMode(modeName, persist = true) {
  selectedDisplayMode = availableModes.includes(modeName) ? modeName : 'system';
  applyResolvedDisplayMode();
  if (persist) {
    try { localStorage.setItem(themeModeStorageKey, selectedDisplayMode); }
    catch { /* La apariencia sigue cambiando aunque el almacenamiento esté bloqueado. */ }
  }
}

function closeThemePanel() {
  if (!themeBackdrop || themeBackdrop.hidden) return;
  themeBackdrop.hidden = true;
  if (themeOpenButton) {
    themeOpenButton.setAttribute('aria-expanded', 'false');
    themeOpenButton.focus();
  }
  document.body.style.overflow = '';
}

if (themeOpenButton && themeBackdrop) {
  themeOpenButton.addEventListener('click', () => {
    themeBackdrop.hidden = false;
    themeOpenButton.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (themeCloseButton) themeCloseButton.focus();
  });
}
if (themeCloseButton) themeCloseButton.addEventListener('click', closeThemePanel);
if (themeBackdrop) {
  themeBackdrop.addEventListener('click', event => {
    if (event.target === themeBackdrop) closeThemePanel();
  });
}
themeOptionButtons.forEach(button => {
  button.addEventListener('click', () => applyTheme(button.dataset.themeChoice));
});
modeOptionButtons.forEach(button => {
  button.addEventListener('click', () => applyDisplayMode(button.dataset.modeChoice));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeThemePanel();
});

if (systemAppearance) {
  const handleSystemAppearanceChange = () => {
    if (selectedDisplayMode === 'system') applyResolvedDisplayMode();
  };
  if (typeof systemAppearance.addEventListener === 'function') {
    systemAppearance.addEventListener('change', handleSystemAppearanceChange);
  } else if (typeof systemAppearance.addListener === 'function') {
    systemAppearance.addListener(handleSystemAppearanceChange);
  }
}

let storedTheme = 'nickelodeon';
let storedMode = 'system';
try {
  const savedTheme = localStorage.getItem(themeStorageKey);
  const savedMode = localStorage.getItem(themeModeStorageKey);
  if (savedTheme && availableThemes.includes(savedTheme)) storedTheme = savedTheme;
  else if (savedTheme) storedTheme = ({ classic:'boing', pop:'nickelodeon', mediterranean:'clan', botanical:'disney-channel', fanzine:'disney-channel', y2k:'disney-channel', 'retro-tv':'boing', arcade:'disney-channel', editorial:'clan' })[savedTheme] || 'nickelodeon';
  if (savedMode && availableModes.includes(savedMode)) storedMode = savedMode;
} catch { /* Se utilizarán la paleta clásica y el modo automático. */ }
applyTheme(storedTheme, false);
applyDisplayMode(storedMode, false);

renderAll();
