// "Demo en tiempo real": one button per video; the player shows the chosen one.
// Videos are hosted on YouTube. Nothing is requested from YouTube until the visitor presses play
// (the cover image is local), and the embed uses youtube-nocookie.com.

import { el } from '../utils/dom.js';
import { tr, getLanguage, formatNumber, locale } from '../i18n/i18n.js';

const COVER_DIR = 'assets/img/demo';

// Kept across re-renders (language change).
let selected = 0;
let resultsOpen = false;

const n = (value, digits = 1) => formatNumber(value, digits);
// Always one decimal ("1,0 hilos", not "1 hilos").
const n1 = (value) => value.toLocaleString(locale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** Rows of the «Descripción de resultados» block: [label, text]. */
function resultRows(r) {
  return [
    ['Odometría', tr('{name} · {hz} Hz · retraso medio {ms} ms (p95: {p95} ms)', { name: tr(r.odometry), hz: n(r.hz), ms: n(r.latency), p95: n(r.latencyP95) })],
    ['Mapa 3D (RTAB-Map)', tr('{nodes} nodos · {ms} ms por actualización · cierres de lazo: {g} globales y {p} por proximidad', { nodes: n(r.nodes), ms: n(r.update), g: n(r.loopsGlobal), p: n(r.loopsProximity) })],
    ['Correcciones en vivo', tr('{jumps} saltos de más de 2 cm al corregirse el mapa; el mayor, {max} cm', { jumps: n(r.jumps), max: n(r.jumpMax) })],
    ['Frente al mapa validado', tr('la trayectoria difiere {d} cm (máx.: {max} cm) de la obtenida en la evaluación', { d: n(r.validatedDiff), max: n(r.validatedMax) })],
    ['Al volver a un mismo lugar', tr('error de {e} m o menos en el 90 % de {n} pasadas', { e: n(r.revisitP90, 2), n: n(r.revisits) })],
    ['Dual Map', tr('{objects} objetos en el mapa global · {kf} imágenes clave · {merged} duplicados fusionados', { objects: n(r.objects), kf: n(r.keyframes), merged: n(r.merged) })],
    ['Consumo', tr('CPU: {cpu} hilos de media para odometría y mapa, {dm} para Dual Map · GPU: {gpu} % de media', { cpu: n1(r.cpu), dm: n1(r.dualmapCpu), gpu: n(r.gpu) })],
  ];
}

/** YouTube id from a full link (watch?v=, youtu.be/, shorts/, embed/) or from the bare id. */
export function youtubeId(value) {
  const text = (value || '').trim();
  if (/^[\w-]{11}$/.test(text)) return text;
  const match = text.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/);
  return match ? match[1] : '';
}

const titleOf = (video) => `${tr(video.environment)} · ${tr(video.camera)}`;

export function mountDemo(container, videos) {
  const player = el('div', { className: 'demo-player' });
  const caption = el('p', { className: 'demo-caption' });
  const resultsBody = el('div', { className: 'demo-results__body' });
  const results = el(
    'details',
    { className: 'demo-results' },
    el('summary', {}, tr('Descripción de resultados')),
    resultsBody,
  );
  results.open = resultsOpen;
  results.addEventListener('toggle', () => (resultsOpen = results.open));

  function renderResults(video) {
    const r = video.results;
    results.hidden = !r;
    if (!r) return;
    resultsBody.replaceChildren(
      el('p', { className: 'demo-results__intro' }, tr('Valores medidos mientras se grababa este vídeo, con la grabación reproducida a velocidad real.')),
      el('dl', { className: 'demo-results__list' }, resultRows(r).flatMap(([label, text]) => [el('dt', {}, tr(label)), el('dd', {}, text)])),
      ...(r.notes ?? []).map((note) => el('p', { className: 'demo-results__note' }, tr(note))),
    );
  }

  function showCover() {
    const video = videos[selected];
    const id = youtubeId(video.youtube);
    const cover = el('img', { src: `${COVER_DIR}/${video.id}.jpg`, alt: tr('Fotograma del vídeo: {title}', { title: titleOf(video) }) });
    const action = id
      ? el(
          'button',
          { type: 'button', className: 'demo-player__play', 'aria-label': tr('Reproducir el vídeo: {title}', { title: titleOf(video) }), onClick: () => play(id, video) },
          el('span', { className: 'demo-player__icon', 'aria-hidden': 'true' }),
        )
      : el('p', { className: 'demo-player__soon' }, tr('Vídeo disponible pronto'));
    player.replaceChildren(cover, action);
  }

  function play(id, video) {
    const params = new URLSearchParams({ autoplay: '1', rel: '0', modestbranding: '1', hl: getLanguage() });
    player.replaceChildren(
      el('iframe', {
        src: `https://www.youtube-nocookie.com/embed/${id}?${params}`,
        title: tr('Vídeo: {title}', { title: titleOf(video) }),
        allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen',
        allowfullscreen: true,
        referrerpolicy: 'strict-origin-when-cross-origin',
      }),
    );
  }

  const buttons = videos.map((video, index) =>
    el(
      'button',
      {
        type: 'button',
        className: 'demo-option',
        onClick: () => {
          selected = index;
          render();
        },
      },
      el('img', { className: 'demo-option__thumb', src: `${COVER_DIR}/${video.id}.jpg`, alt: '' }),
      el(
        'span',
        { className: 'demo-option__text' },
        el('span', { className: 'demo-option__title' }, titleOf(video)),
        el('span', { className: 'demo-option__meta' }, `${tr(video.pipeline)} · ${video.duration}`),
      ),
    ),
  );

  function render() {
    buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === selected)));
    const video = videos[selected];
    caption.textContent = `${titleOf(video)} · ${tr(video.pipeline)}`;
    renderResults(video);
    showCover();
  }

  container.replaceChildren(
    el(
      'div',
      { className: 'demo-box' },
      el('div', { className: 'demo-list', role: 'group', 'aria-label': tr('Vídeos de la demo') }, buttons),
      el(
        'div',
        { className: 'demo-stage' },
        player,
        caption,
        results,
        el('p', { className: 'demo-legend' }, tr('En el vídeo: azul, trayectoria · rojo y amarillo, cierres de lazo · colores, objetos de Dual Map · ejes, cámara.')),
      ),
    ),
  );
  render();
}
