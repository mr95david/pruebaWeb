// Two interactive SVG charts for a set of trajectories:
//   - top view (x, y), equal scale on both axes: zoom and pan in any direction;
//   - height (z) over time: zoom and pan along time, height refits to what is visible.
// Interactions: drag to move, Ctrl/⌘ + wheel or double click to zoom, two-finger pinch on touch
// screens, +/− and arrow keys when the chart has focus, and buttons to zoom or fit again.

import { el } from '../utils/dom.js';
import { tr, locale } from '../i18n/i18n.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

const TOP = { width: 640, height: 420 };
const SIDE = { width: 640, height: 170, padLeft: 44, padRight: 12, padTop: 12, padBottom: 26 };
const FIT_MARGIN = 24;
const MAX_ZOOM = 200;
const MIN_ZOOM = 0.25;

function svg(tag, attrs = {}, text) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  if (text !== undefined) node.textContent = text;
  return node;
}

/** Grid step giving at most `maxLines` lines across the span. */
function niceStep(span, maxLines = 8) {
  const steps = [0.01, 0.02, 0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500];
  return steps.find((step) => span / step <= maxLines) ?? 1000;
}

const fmt = (value) => (Math.round(value * 100) / 100 || 0).toLocaleString(locale(), { maximumFractionDigits: 2 });
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function extent(values) {
  let min = Infinity;
  let max = -Infinity;
  for (const v of values) {
    if (v < min) min = v;
    if (v > max) max = v;
  }
  return [min, max];
}

/**
 * Pointer, wheel and keyboard handling shared by both charts.
 * `handlers.zoomAt(px, py, factor)` and `handlers.pan(dx, dy)` work in viewBox units.
 */
function addInteractions(view, size, handlers, showHint) {
  const pointers = new Map();
  let pinch = null;
  let frame = 0;
  let pending = null;

  const toViewBox = (event) => {
    const rect = view.getBoundingClientRect();
    return [((event.clientX - rect.left) * size.width) / rect.width, ((event.clientY - rect.top) * size.height) / rect.height];
  };

  // Coalesce pointer moves into one redraw per animation frame.
  const schedule = (action) => {
    pending = pending ? ((prev) => () => (prev(), action()))(pending) : action;
    if (!frame) {
      frame = requestAnimationFrame(() => {
        frame = 0;
        const run = pending;
        pending = null;
        run();
      });
    }
  };

  view.addEventListener(
    'wheel',
    (event) => {
      if (!(event.ctrlKey || event.metaKey)) {
        showHint();
        return;
      }
      event.preventDefault();
      const [px, py] = toViewBox(event);
      schedule(() => handlers.zoomAt(px, py, Math.exp(-event.deltaY * 0.0025)));
    },
    { passive: false },
  );

  view.addEventListener('dblclick', (event) => {
    const [px, py] = toViewBox(event);
    handlers.zoomAt(px, py, event.shiftKey ? 0.5 : 2);
  });

  view.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    pointers.set(event.pointerId, toViewBox(event));
    view.setPointerCapture(event.pointerId);
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { distance: Math.hypot(a[0] - b[0], a[1] - b[1]), mid: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] };
    }
    if (event.pointerType === 'mouse') view.classList.add('is-dragging');
  });

  view.addEventListener('pointermove', (event) => {
    if (!pointers.has(event.pointerId)) return;
    const previous = pointers.get(event.pointerId);
    const current = toViewBox(event);
    pointers.set(event.pointerId, current);

    if (pointers.size === 2 && pinch) {
      const [a, b] = [...pointers.values()];
      const distance = Math.hypot(a[0] - b[0], a[1] - b[1]);
      const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const factor = distance / (pinch.distance || distance);
      const [dx, dy] = [mid[0] - pinch.mid[0], mid[1] - pinch.mid[1]];
      pinch = { distance, mid };
      schedule(() => {
        handlers.pan(dx, dy);
        handlers.zoomAt(mid[0], mid[1], factor);
      });
    } else if (pointers.size === 1 && event.pointerType === 'mouse') {
      // One finger is left to scroll the page; the mouse drags the chart.
      const [dx, dy] = [current[0] - previous[0], current[1] - previous[1]];
      schedule(() => handlers.pan(dx, dy));
    }
  });

  const release = (event) => {
    pointers.delete(event.pointerId);
    if (pointers.size < 2) pinch = null;
    if (!pointers.size) view.classList.remove('is-dragging');
  };
  view.addEventListener('pointerup', release);
  view.addEventListener('pointercancel', release);

  view.addEventListener('keydown', (event) => {
    const step = 40;
    const actions = {
      '+': () => handlers.zoomAt(size.width / 2, size.height / 2, 1.5),
      '=': () => handlers.zoomAt(size.width / 2, size.height / 2, 1.5),
      '-': () => handlers.zoomAt(size.width / 2, size.height / 2, 1 / 1.5),
      0: () => handlers.reset(),
      ArrowLeft: () => handlers.pan(step, 0),
      ArrowRight: () => handlers.pan(-step, 0),
      ArrowUp: () => handlers.pan(0, step),
      ArrowDown: () => handlers.pan(0, -step),
    };
    if (event.key in actions) {
      event.preventDefault();
      actions[event.key]();
    }
  });
}

/** Wraps a chart with its zoom buttons and the wheel hint. */
function chartFrame(view, size, handlers, name) {
  const hint = el('p', { className: 'traj-chart__hint', 'aria-hidden': 'true' }, tr('Usa Ctrl + rueda (⌘ en Mac) para acercar'));
  let hintTimer = 0;
  const showHint = () => {
    hint.classList.add('is-visible');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => hint.classList.remove('is-visible'), 1400);
  };
  addInteractions(view, size, handlers, showHint);

  const button = (label, text, onClick) =>
    el('button', { type: 'button', className: 'traj-chart__tool', 'aria-label': `${tr(label)} (${tr(name)})`, title: tr(label), onClick }, tr(text));
  const tools = el(
    'div',
    { className: 'traj-chart__tools' },
    button('Acercar', '+', () => handlers.zoomAt(size.width / 2, size.height / 2, 1.5)),
    button('Alejar', '−', () => handlers.zoomAt(size.width / 2, size.height / 2, 1 / 1.5)),
    button('Ajustar a las trayectorias', 'Ajustar', () => handlers.reset()),
  );
  return el('div', { className: 'traj-chart__frame' }, view, tools, hint);
}

/**
 * @param {{ topLabel: string, sideLabel: string }} labels Accessible names of the charts.
 * @returns {{ topView: HTMLElement, heightView: HTMLElement, draw: Function, highlight: Function }}
 */
export function createTrajectoryCharts({ topLabel, sideLabel }) {
  const topSvg = svg('svg', {
    viewBox: `0 0 ${TOP.width} ${TOP.height}`,
    class: 'traj-chart traj-chart--interactive',
    role: 'img',
    tabindex: '0',
    'aria-label': `${topLabel}. ${tr('Flechas para moverse, más y menos para acercar o alejar, cero para ajustar.')}`,
  });
  const sideSvg = svg('svg', {
    viewBox: `0 0 ${SIDE.width} ${SIDE.height}`,
    class: 'traj-chart traj-chart--interactive',
    role: 'img',
    tabindex: '0',
    'aria-label': `${sideLabel}. ${tr('Flechas izquierda y derecha para moverse en el tiempo, más y menos para acercar o alejar.')}`,
  });

  let series = [];
  let highlighted = null;
  let topLines = new Map();
  let sideLines = new Map();

  // Top view state: centre (metres) and scale (viewBox units per metre).
  const top = { cx: 0, cy: 0, k: 1, fitK: 1 };
  // Height view state: visible time window.
  const side = { t0: 0, t1: 1, full: [0, 1] };

  function fitTop() {
    const [minX, maxX] = extent(series.flatMap((s) => s.x));
    const [minY, maxY] = extent(series.flatMap((s) => s.y));
    top.k = top.fitK = Math.min(
      (TOP.width - 2 * FIT_MARGIN) / (maxX - minX || 1),
      (TOP.height - 2 * FIT_MARGIN) / (maxY - minY || 1),
    );
    top.cx = (minX + maxX) / 2;
    top.cy = (minY + maxY) / 2;
  }

  function fitSide() {
    side.full = extent(series.flatMap((s) => s.t));
    [side.t0, side.t1] = side.full;
  }

  function applyHighlight() {
    for (const [view, lines] of [[topSvg, topLines], [sideSvg, sideLines]]) {
      view.classList.toggle('has-highlight', highlighted !== null && lines.has(highlighted));
      for (const [key, node] of lines) node.classList.toggle('is-highlighted', key === highlighted);
    }
  }

  function renderTop() {
    topLines = new Map();
    const { cx, cy, k } = top;
    const sx = (x) => TOP.width / 2 + (x - cx) * k;
    const sy = (y) => TOP.height / 2 - (y - cy) * k;

    const step = niceStep(TOP.width / k);
    const grid = svg('g', { class: 'traj-chart__grid' });
    const [x0, x1] = [cx - TOP.width / 2 / k, cx + TOP.width / 2 / k];
    const [y0, y1] = [cy - TOP.height / 2 / k, cy + TOP.height / 2 / k];
    for (let x = Math.ceil(x0 / step) * step; x <= x1; x += step) {
      grid.append(svg('line', { x1: sx(x), x2: sx(x), y1: 0, y2: TOP.height }));
    }
    for (let y = Math.ceil(y0 / step) * step; y <= y1; y += step) {
      grid.append(svg('line', { x1: 0, x2: TOP.width, y1: sy(y), y2: sy(y) }));
    }

    const lines = series.map((s) => {
      const group = svg('g', { class: 'traj-chart__series', style: `--series-color:${s.color}` });
      const last = s.x.length - 1;
      group.append(
        svg('polyline', { class: 'traj-chart__line', points: s.x.map((x, i) => `${sx(x).toFixed(1)},${sy(s.y[i]).toFixed(1)}`).join(' ') }),
        svg('circle', { class: 'traj-chart__end', cx: sx(s.x[last]), cy: sy(s.y[last]), r: 4 }),
      );
      topLines.set(s.id, group);
      return group;
    });

    const start = svg('g', { class: 'traj-chart__start' });
    start.append(svg('circle', { cx: sx(0), cy: sy(0), r: 6 }), svg('text', { x: sx(0) + 10, y: sy(0) - 10 }, tr('Inicio')));

    const barPx = step * k;
    const scaleBar = svg('g', { class: 'traj-chart__scale' });
    scaleBar.append(
      svg('rect', { x: 10, y: TOP.height - 36, width: barPx + 64, height: 26, rx: 4 }),
      svg('line', { x1: 18, x2: 18 + barPx, y1: TOP.height - 18, y2: TOP.height - 18 }),
      svg('text', { x: 24 + barPx, y: TOP.height - 14 }, `${fmt(step)} m`),
    );
    const zoom = top.k / top.fitK;
    const zoomLabel = svg('text', { x: TOP.width - 10, y: TOP.height - 14, class: 'traj-chart__zoom' }, zoom > 1.01 || zoom < 0.99 ? `×${fmt(zoom)}` : '');

    topSvg.replaceChildren(grid, ...lines, start, scaleBar, zoomLabel);
  }

  function renderSide() {
    sideLines = new Map();
    const { t0, t1 } = side;
    // Height range of what is visible in the current time window.
    const visibleZ = [];
    for (const s of series) {
      for (let i = 0; i < s.t.length; i++) if (s.t[i] >= t0 && s.t[i] <= t1) visibleZ.push(s.z[i]);
    }
    let [minZ, maxZ] = visibleZ.length ? extent(visibleZ) : [-0.1, 0.1];
    const padZ = Math.max(0.02, (maxZ - minZ) * 0.08);
    [minZ, maxZ] = [minZ - padZ, maxZ + padZ];
    if (maxZ - minZ < 0.2) {
      const mid = (maxZ + minZ) / 2;
      [minZ, maxZ] = [mid - 0.1, mid + 0.1];
    }

    const w = SIDE.width - SIDE.padLeft - SIDE.padRight;
    const h = SIDE.height - SIDE.padTop - SIDE.padBottom;
    const tx = (t) => SIDE.padLeft + ((t - t0) / (t1 - t0 || 1)) * w;
    const tz = (z) => SIDE.padTop + h - ((z - minZ) / (maxZ - minZ)) * h;

    const axes = svg('g', { class: 'traj-chart__grid traj-chart__axes' });
    const zStep = niceStep(maxZ - minZ, 4);
    for (let z = Math.ceil(minZ / zStep) * zStep; z <= maxZ + 1e-9; z += zStep) {
      axes.append(
        svg('line', { x1: SIDE.padLeft, x2: SIDE.width - SIDE.padRight, y1: tz(z), y2: tz(z) }),
        svg('text', { x: SIDE.padLeft - 6, y: tz(z) + 4, class: 'traj-chart__tick traj-chart__tick--y' }, fmt(Math.round(z / zStep) * zStep)),
      );
    }
    const tStep = niceStep(t1 - t0, 8);
    for (let t = Math.ceil(t0 / tStep) * tStep; t <= t1 + 1e-9; t += tStep) {
      axes.append(svg('text', { x: tx(t), y: SIDE.height - 8, class: 'traj-chart__tick' }, `${fmt(t)} s`));
    }

    const clip = svg('clipPath', { id: 'traj-side-clip' });
    clip.append(svg('rect', { x: SIDE.padLeft, y: 0, width: w, height: SIDE.height - SIDE.padBottom + 4 }));
    const plotArea = svg('g', { 'clip-path': 'url(#traj-side-clip)' });
    for (const s of series) {
      const points = s.t.map((t, i) => `${tx(t).toFixed(1)},${tz(s.z[i]).toFixed(1)}`).join(' ');
      const line = svg('polyline', { class: 'traj-chart__line traj-chart__series', points, style: `--series-color:${s.color}` });
      sideLines.set(s.id, line);
      plotArea.append(line);
    }

    sideSvg.replaceChildren(
      svg('defs', {}),
      axes,
      plotArea,
      svg('text', { x: SIDE.padLeft + 4, y: SIDE.padTop + 10, class: 'traj-chart__axis-label' }, tr('Altura (m)')),
    );
    sideSvg.firstChild.append(clip);
  }

  function render() {
    if (!series.length) {
      topSvg.replaceChildren(svg('text', { x: TOP.width / 2, y: TOP.height / 2, class: 'traj-chart__empty' }, tr('Activa al menos una configuración')));
      sideSvg.replaceChildren();
      return;
    }
    renderTop();
    renderSide();
    applyHighlight();
  }

  const topFrame = chartFrame(
    topSvg,
    TOP,
    {
      zoomAt(px, py, factor) {
        if (!series.length) return;
        const k = clamp(top.k * factor, top.fitK * MIN_ZOOM, top.fitK * MAX_ZOOM);
        const wx = top.cx + (px - TOP.width / 2) / top.k;
        const wy = top.cy - (py - TOP.height / 2) / top.k;
        top.cx = wx - (px - TOP.width / 2) / k;
        top.cy = wy + (py - TOP.height / 2) / k;
        top.k = k;
        renderTop();
        applyHighlight();
      },
      pan(dx, dy) {
        if (!series.length) return;
        top.cx -= dx / top.k;
        top.cy += dy / top.k;
        renderTop();
        applyHighlight();
      },
      reset() {
        if (!series.length) return;
        fitTop();
        renderTop();
        applyHighlight();
      },
    },
    'vista superior',
  );

  const plotWidth = SIDE.width - SIDE.padLeft - SIDE.padRight;
  const sideFrame = chartFrame(
    sideSvg,
    SIDE,
    {
      zoomAt(px, _py, factor) {
        if (!series.length) return;
        const [f0, f1] = side.full;
        const span = clamp((side.t1 - side.t0) / factor, Math.min(2, f1 - f0), f1 - f0);
        const at = side.t0 + ((clamp(px, SIDE.padLeft, SIDE.width - SIDE.padRight) - SIDE.padLeft) / plotWidth) * (side.t1 - side.t0);
        const ratio = (at - side.t0) / (side.t1 - side.t0 || 1);
        side.t0 = clamp(at - ratio * span, f0, f1 - span);
        side.t1 = side.t0 + span;
        renderSide();
        applyHighlight();
      },
      pan(dx) {
        if (!series.length) return;
        const [f0, f1] = side.full;
        const span = side.t1 - side.t0;
        side.t0 = clamp(side.t0 - (dx / plotWidth) * span, f0, f1 - span);
        side.t1 = side.t0 + span;
        renderSide();
        applyHighlight();
      },
      reset() {
        if (!series.length) return;
        fitSide();
        renderSide();
        applyHighlight();
      },
    },
    'altura',
  );

  /**
   * Draws the given series and fits both charts to them.
   * @param {Array<{id:string, color:string, t:number[], x:number[], y:number[], z:number[]}>} visible
   */
  function draw(visible) {
    series = visible;
    if (series.length) {
      fitTop();
      fitSide();
    }
    render();
  }

  /** Emphasises one series (or none, with null) in both charts. */
  function highlight(id) {
    highlighted = id;
    applyHighlight();
  }

  return { topView: topFrame, heightView: sideFrame, draw, highlight };
}
