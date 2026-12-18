// Single-choice list of buttons (used by the methodology steps and the map viewer).

import { el } from '../utils/dom.js';

/**
 * @param {object} options
 * @param {Array}  options.items       Items to show.
 * @param {(item:any, index:number) => Node|string|Array} options.renderContent Button content.
 * @param {string} options.buttonClass CSS class for each button.
 * @param {(index:number) => void} options.onSelect Called with the selected index.
 */
export function createOptionList({ items, renderContent, buttonClass = 'option', onSelect }) {
  let selected = 0;

  const buttons = items.map((item, index) =>
    el('button', { type: 'button', className: buttonClass, onClick: () => select(index) }, renderContent(item, index)),
  );

  function render() {
    buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === selected)));
  }

  function select(index) {
    selected = index;
    render();
    onSelect(index);
  }

  render();
  return { buttons };
}
