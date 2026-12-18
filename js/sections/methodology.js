// "Proceso metodológico": a row of step buttons and a detail card for the selected step.

import { el } from '../utils/dom.js';
import { createOptionList } from '../components/option-list.js';
import { createMedia } from '../components/media.js';
import { tr } from '../i18n/i18n.js';

function renderDetail(step) {
  return [
    el(
      'div',
      { className: 'step-detail__text' },
      el('h3', { className: 'step-detail__title' }, tr(step.title)),
      el('p', { className: 'step-detail__body' }, tr(step.body)),
      el('p', { className: 'step-detail__meta' }, el('strong', {}, tr('Herramientas:')), ` ${tr(step.tools)}`),
      el('p', { className: 'step-detail__meta' }, el('strong', {}, tr('Salida:')), ` ${tr(step.output)}`),
    ),
    createMedia({ src: step.figure, label: tr('Figura de la etapa') }),
  ];
}

/** Renders the step buttons into stepsContainer and the detail into detailContainer. */
export function mountMethodology(stepsContainer, detailContainer, steps) {
  const show = (index) => detailContainer.replaceChildren(...renderDetail(steps[index]));

  const list = createOptionList({
    items: steps,
    buttonClass: 'step-button',
    renderContent: (step, index) => [
      el('span', { className: 'step-button__number' }, String(index + 1).padStart(2, '0')),
      el('span', { className: 'step-button__title' }, tr(step.title)),
    ],
    onSelect: show,
  });

  stepsContainer.replaceChildren(...list.buttons);
  show(0);
}
