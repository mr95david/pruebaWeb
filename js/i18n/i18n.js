// Language support (Spanish / English).
//
// Spanish is the source: it is written directly in index.html and in the JS files.
// English lives in a dictionary keyed by the Spanish text (js/i18n/en.js), so the page
// never needs ids for its texts:
//   - translatePage() swaps every static text node and the aria-label, title and alt
//     attributes whose Spanish text is in the dictionary (and restores them for Spanish);
//   - tr('texto en español', { var }) does the same for texts built in JavaScript.
// The choice is kept in localStorage and can be forced with ?lang=en in the address.

import { en } from './en.js';

const LANGUAGES = ['es', 'en'];
const STORAGE_KEY = 'lang';
const ATTRIBUTES = ['aria-label', 'title', 'alt'];
// Interactive sections are rebuilt by their own code in the chosen language.
const SKIP_SELECTOR = '[data-i18n-skip]';

const dictionaries = { en };
const listeners = new Set();
const originalText = new WeakMap();
const originalAttributes = new WeakMap();

let current = detectLanguage();

function detectLanguage() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (LANGUAGES.includes(fromUrl)) return fromUrl;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(stored)) return stored;
  } catch {
    // Storage can be blocked; Spanish is the default.
  }
  return 'es';
}

const normalize = (text) => text.replace(/\s+/g, ' ').trim();

/** Current language code: 'es' or 'en'. */
export const getLanguage = () => current;

/** Locale for numbers and dates in the current language. */
export const locale = () => (current === 'en' ? 'en-GB' : 'es');

/**
 * Translates a Spanish text into the current language. `{name}` placeholders are filled from vars.
 * Texts missing from the dictionary are shown in Spanish.
 */
export function tr(spanish, vars = {}) {
  const dictionary = dictionaries[current];
  const text = (dictionary && dictionary[spanish]) ?? spanish;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
}

/** Formats a number with the current locale. */
export const formatNumber = (value, maximumFractionDigits = 1) =>
  value.toLocaleString(locale(), { maximumFractionDigits });

function translateTextNode(node) {
  if (!originalText.has(node)) {
    const key = normalize(node.nodeValue);
    if (!key || !(key in en)) return;
    originalText.set(node, node.nodeValue);
  }
  const original = originalText.get(node);
  const key = normalize(original);
  const leading = original.match(/^\s*/)[0];
  const trailing = original.match(/\s*$/)[0];
  node.nodeValue = current === 'es' ? original : `${leading}${tr(key)}${trailing}`;
}

function translateAttributes(element) {
  let saved = originalAttributes.get(element);
  for (const name of ATTRIBUTES) {
    if (!element.hasAttribute(name)) continue;
    if (!saved?.[name]) {
      const key = normalize(element.getAttribute(name));
      if (!(key in en)) continue;
      saved = { ...saved, [name]: key };
      originalAttributes.set(element, saved);
    }
    element.setAttribute(name, current === 'es' ? saved[name] : tr(saved[name]));
  }
}

/** Translates the static parts of the page (everything outside [data-i18n-skip]). */
export function translatePage(root = document.body) {
  document.documentElement.lang = current;
  const title = document.querySelector('title');
  if (title) translateTextNode(title.firstChild);

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.matches(SKIP_SELECTOR) || node.tagName === 'SCRIPT' || node.tagName === 'STYLE') return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  for (let node = walker.currentNode; node; node = walker.nextNode()) {
    if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
    else translateAttributes(node);
  }
}

/** Changes the language, saves the choice and notifies the interactive sections. */
export function setLanguage(language) {
  if (!LANGUAGES.includes(language) || language === current) return;
  current = language;
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Not saved; the page still switches.
  }
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', language);
    history.replaceState(null, '', url);
  }
  translatePage();
  listeners.forEach((listener) => listener(language));
}

/** Calls the listener after every language change. */
export const onLanguageChange = (listener) => listeners.add(listener);

/** Wires the ES / EN buttons (elements with data-lang) inside the given container. */
export function mountLanguageSwitch(container) {
  const buttons = [...container.querySelectorAll('[data-lang]')];
  const render = () => buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === current)));
  buttons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  onLanguageChange(render);
  render();
}
