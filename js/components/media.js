// Media slot: tries to load a picture or video; if the file is missing,
// the slot keeps its text label as a placeholder.

import { el } from '../utils/dom.js';

const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.ogg'];

function isVideo(src) {
  return VIDEO_EXTENSIONS.some((ext) => src.toLowerCase().endsWith(ext));
}

function loadImage(slot, src, label) {
  const img = new Image();
  img.alt = label;
  img.decoding = 'async';
  // No loading="lazy": the image is only added to the page once it has loaded,
  // and a detached lazy image would never start loading.
  img.addEventListener('load', () => slot.append(img), { once: true });
  img.src = src;
}

function loadVideo(slot, src, label) {
  const video = el('video', { controls: true, preload: 'metadata', 'aria-label': label });
  video.addEventListener('loadedmetadata', () => slot.append(video), { once: true });
  video.src = src;
}

/** Loads the file named in the slot's data-src, if it exists. */
export function hydrateMedia(slot) {
  const src = slot.dataset.src;
  if (!src) return;
  const label = slot.textContent.trim();
  if (isVideo(src)) loadVideo(slot, src, label);
  else loadImage(slot, src, label);
}

/** Hydrates every [data-src] slot inside a root element. */
export function hydrateAllMedia(root = document) {
  root.querySelectorAll('.media[data-src]').forEach(hydrateMedia);
}

/** Creates a new media slot element and starts loading its file. */
export function createMedia({ src, label, className = '' }) {
  const slot = el('div', { className: `media ${className}`.trim(), dataset: { src } }, label);
  hydrateMedia(slot);
  return slot;
}
