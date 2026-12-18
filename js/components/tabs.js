// Accessible tab list (ARIA tabs pattern with arrow-key navigation).

import { el } from '../utils/dom.js';

/**
 * @param {object} options
 * @param {string[]} options.labels   Tab labels, in order.
 * @param {string}   options.idPrefix Prefix for tab and panel ids.
 * @param {string}   options.ariaLabel Name of the tab list.
 * @param {(index:number) => void} options.onChange Called with the selected index.
 * @param {number}   [options.initial=0] Tab selected at start.
 */
export function createTabs({ labels, idPrefix, ariaLabel, onChange, initial = 0 }) {
  let selected = initial;

  const buttons = labels.map((label, index) =>
    el(
      'button',
      {
        type: 'button',
        className: 'tab',
        role: 'tab',
        id: `${idPrefix}-tab-${index}`,
        'aria-controls': `${idPrefix}-panel-${index}`,
        onClick: () => select(index, false),
      },
      label,
    ),
  );

  const list = el('div', { className: 'tablist', role: 'tablist', 'aria-label': ariaLabel }, buttons);

  list.addEventListener('keydown', (event) => {
    const keys = { ArrowRight: 1, ArrowLeft: -1 };
    if (event.key in keys) {
      event.preventDefault();
      select((selected + keys[event.key] + labels.length) % labels.length, true);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      select(event.key === 'Home' ? 0 : labels.length - 1, true);
    }
  });

  function render() {
    buttons.forEach((button, index) => {
      const isSelected = index === selected;
      button.setAttribute('aria-selected', String(isSelected));
      button.tabIndex = isSelected ? 0 : -1;
    });
  }

  function select(index, moveFocus) {
    selected = index;
    render();
    if (moveFocus) buttons[index].focus();
    onChange(index);
  }

  render();
  return { element: list };
}
