// "Entorno de Experimentos": one tab per environment, each with a carousel and a description.
// Panels alternate sides: even ones show the photos on the left, odd ones on the right.

import { el } from '../utils/dom.js';
import { createTabs } from '../components/tabs.js';
import { createCarousel } from '../components/carousel.js';
import { tr, formatNumber } from '../i18n/i18n.js';

const ID_PREFIX = 'env';

// Selected tab, kept when the section is rebuilt (for example after a language change).
let selectedTab = 0;

// Captions in content.js are Spanish; frame captions carry the time in seconds ("Cámara del robot · 47,8 s").
function translateCaption(caption) {
  const frame = caption.match(/^Cámara del robot · ([\d,]+) s$/);
  if (frame) return `${tr('Cámara del robot')} · ${formatNumber(Number(frame[1].replace(',', '.')))} s`;
  return tr(caption);
}

function createPanel(environment, index, selected) {
  const name = tr(environment.name);
  const images = environment.images.map((image) => ({ ...image, caption: image.caption && translateCaption(image.caption) }));
  const carousel = createCarousel({ images, label: name });

  const text = el(
    'div',
    { className: 'env-panel__text' },
    el('h3', { className: 'env-panel__title' }, name),
    el('p', { className: 'env-panel__description' }, tr(environment.description)),
    el(
      'div',
      { className: 'callout' },
      el('p', { className: 'callout__label' }, tr('Permite evaluar')),
      el('p', { className: 'callout__text' }, tr(environment.evaluates)),
    ),
  );

  const element = el(
    'div',
    {
      className: `env-panel${index % 2 === 1 ? ' env-panel--reversed' : ''}`,
      role: 'tabpanel',
      id: `${ID_PREFIX}-panel-${index}`,
      'aria-labelledby': `${ID_PREFIX}-tab-${index}`,
      hidden: index !== selected,
    },
    carousel.element,
    text,
  );

  return { element, carousel };
}

/** Renders the environments box into the given container. */
export function mountEnvironments(container, environments) {
  const panels = environments.map((environment, index) => createPanel(environment, index, selectedTab));

  const tabs = createTabs({
    labels: environments.map((environment) => tr(environment.name)),
    idPrefix: ID_PREFIX,
    ariaLabel: tr('Entornos'),
    initial: selectedTab,
    onChange: (selected) => {
      selectedTab = selected;
      panels.forEach((panel, index) => {
        panel.element.hidden = index !== selected;
      });
      panels[selected].carousel.reset();
    },
  });

  container.replaceChildren(tabs.element, ...panels.map((panel) => panel.element));
}
