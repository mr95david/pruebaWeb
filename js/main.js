// Entry point: translates the page, mounts the interactive sections and loads the static media slots.

import { environments, methodologySteps, demoVideos } from './data/content.js';
import { translatePage, mountLanguageSwitch, onLanguageChange } from './i18n/i18n.js';
import { hydrateAllMedia } from './components/media.js';
import { mountEnvironments } from './sections/environments.js';
import { mountMethodology } from './sections/methodology.js';
import { mountOdometry } from './sections/odometry.js';
import { mountMaps } from './sections/maps.js';
import { mountDemo } from './sections/demo.js';
import { mountDualmap } from './sections/dualmap.js';

const byId = (id) => document.getElementById(id);

/** Builds the interactive sections in the current language. */
function mountSections() {
  mountEnvironments(byId('env-box'), environments);

  // Sección oculta temporalmente en index.html; se sigue montando para poder mostrarla sin tocar el código.
  mountMethodology(byId('method-steps'), byId('method-detail'), methodologySteps);

  mountOdometry(byId('odometry-box'));

  mountMaps(byId('maps-box'));

  mountDemo(byId('demo-box'), demoVideos);

  mountDualmap(byId('dualmap-box'));
}

translatePage();
hydrateAllMedia();
mountLanguageSwitch(byId('lang-switch'));
mountSections();
onLanguageChange(mountSections);
