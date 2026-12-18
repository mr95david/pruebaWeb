// Image carousel with previous/next arrows, a caption and a "1 / N" counter.
// Pictures are shown whole (no cropping), so mosaics and portrait photos fit.

import { el, icon, ICONS } from '../utils/dom.js';
import { createMedia } from './media.js';
import { tr } from '../i18n/i18n.js';

/**
 * @param {object} options
 * @param {Array<{src:string, caption?:string}>} options.images Pictures, in order.
 * @param {string} options.label Name used in placeholders and button labels.
 */
export function createCarousel({ images, label }) {
  let current = 0;

  const slides = images.map((image, index) =>
    createMedia({
      src: image.src,
      label: image.caption ? `${label} · ${image.caption}` : `${label} · ${tr('foto {n}', { n: index + 1 })}`,
      className: 'carousel__slide media--contain',
    }),
  );

  const caption = el('span', { className: 'carousel__caption' });
  const counter = el('span', { className: 'carousel__counter', 'aria-live': 'polite' });

  const arrow = (direction) =>
    el(
      'button',
      {
        type: 'button',
        className: `carousel__arrow carousel__arrow--${direction}`,
        'aria-label': direction === 'prev' ? tr('Foto anterior de {label}', { label }) : tr('Foto siguiente de {label}', { label }),
        onClick: () => go(direction === 'prev' ? -1 : 1),
      },
      icon(direction === 'prev' ? ICONS.chevronLeft : ICONS.chevronRight, { stroke: 'var(--color-ink)' }),
    );

  const element = el(
    'div',
    { className: 'carousel', role: 'group', 'aria-roledescription': tr('carrusel'), 'aria-label': tr('Fotos de {label}', { label }) },
    slides,
    arrow('prev'),
    arrow('next'),
    caption,
    counter,
  );

  function render() {
    slides.forEach((slide, index) => {
      slide.hidden = index !== current;
    });
    caption.textContent = images[current].caption ?? '';
    caption.hidden = !images[current].caption;
    counter.textContent = `${current + 1} / ${images.length}`;
  }

  function go(step) {
    current = (current + step + images.length) % images.length;
    render();
  }

  /** Goes back to the first picture (used when the tab changes). */
  function reset() {
    current = 0;
    render();
  }

  render();
  return { element, reset };
}
