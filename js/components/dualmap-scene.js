// 3D scene for the DualMap object query: the RTAB-Map cloud as a faint background and, on top,
// each piece of furniture of the DualMap global map as its own coloured cloud (nodes obj_NNN).
// After a query the chosen piece turns red with its box and the camera flies to it; the other
// results turn grey (or follow the similarity colours, as DualMap's viewer does).
// three.js comes from the import map in index.html; this module is only imported when a map is opened.

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const BACKGROUND = 0x15201e;
const MARK = new THREE.Color(1, 0.23, 0.19);
const OTHER = new THREE.Color(0.55, 0.57, 0.6);
const FLY_SECONDS = 0.7;

// ROS (x, y, z) -> glTF / three (x, z, -y), as in the .glb files.
const toThree = ([x, y, z]) => new THREE.Vector3(x, z, -y);

// Approximation of the turbo colour map (the one DualMap uses for similarity).
const turbo = (t) =>
  new THREE.Color(
    THREE.MathUtils.clamp(0.136 + t * (4.6 - t * (42.7 - t * (132.1 - t * (152.9 - t * 59.3)))), 0, 1),
    THREE.MathUtils.clamp(0.091 + t * (2.19 + t * (4.84 - t * (14.2 - t * (4.27 + t * 2.83)))), 0, 1),
    THREE.MathUtils.clamp(0.107 + t * (12.6 - t * (60.6 - t * (110.4 - t * (89.9 - t * 27.3)))), 0, 1),
  );

function dispose(object) {
  object?.traverse((child) => {
    child.geometry?.dispose();
    child.material?.dispose?.();
  });
}

/** Replaces the materials by point materials and keeps the original colours to restore them. */
function asPoints(object, size, opacity = 1) {
  const clouds = [];
  object.traverse((child) => {
    if (!child.isPoints) return;
    child.material.dispose();
    child.material = new THREE.PointsMaterial({ size, vertexColors: true, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });
    child.userData.original = child.geometry.getAttribute('color').clone();
    clouds.push(child);
  });
  return clouds;
}

function paint(cloud, color) {
  if (!cloud) return;
  const attribute = cloud.geometry.getAttribute('color');
  if (!color) attribute.copy(cloud.userData.original);
  else for (let i = 0; i < attribute.count; i++) attribute.setXYZ(i, color.r, color.g, color.b);
  attribute.needsUpdate = true;
}

export function createDualmapScene({ onWheelBlocked } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const canvas = renderer.domElement;
  canvas.className = 'map3d__canvas';
  canvas.tabIndex = 0;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BACKGROUND);
  const camera = new THREE.PerspectiveCamera(55, 1, 0.05, 500);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.screenSpacePanning = true;
  controls.listenToKeyEvents(canvas);

  const loader = new GLTFLoader();
  const state = { background: null, objects: null, clouds: [], box: null, fly: null, showBackground: true };

  let host = null;
  const resize = () => {
    if (!host) return;
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const resizeObserver = new ResizeObserver(resize);
  const visibility = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? tick : null));

  const clock = new THREE.Clock();
  function tick() {
    const dt = clock.getDelta();
    if (state.fly) {
      const f = state.fly;
      f.t = Math.min(1, f.t + dt / FLY_SECONDS);
      const k = f.t * f.t * (3 - 2 * f.t);
      controls.target.lerpVectors(f.fromTarget, f.toTarget, k);
      camera.position.lerpVectors(f.fromPosition, f.toPosition, k);
      if (f.t >= 1) state.fly = null;
    }
    controls.update();
    renderer.render(scene, camera);
  }

  // Plain wheel scrolls the page; Ctrl / ⌘ + wheel (or a trackpad pinch) zooms.
  function onWheel(event) {
    if (event.ctrlKey || event.metaKey) return;
    event.stopPropagation();
    onWheelBlocked?.();
  }

  function flyTo(target, position) {
    state.fly = {
      t: 0,
      fromTarget: controls.target.clone(),
      toTarget: target,
      fromPosition: camera.position.clone(),
      toPosition: position,
    };
  }

  function removeBox() {
    if (state.box) {
      scene.remove(state.box);
      dispose(state.box);
      state.box = null;
    }
  }

  /** Whole map seen from above and slightly to the side. */
  function fit(animate = true) {
    if (!state.background) return;
    const box = new THREE.Box3().setFromObject(state.background);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const longest = Math.max(size.x, size.z);
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const distance = Math.max(longest / (2 * tan * camera.aspect), Math.min(size.x, size.z) / (2 * tan)) * 1.05 + 0.5;
    const across = size.x >= size.z ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
    const elevation = THREE.MathUtils.degToRad(58);
    const position = center.clone()
      .addScaledVector(across, Math.cos(elevation) * distance)
      .add(new THREE.Vector3(0, Math.sin(elevation) * distance, 0));
    if (animate) flyTo(center, position);
    else {
      controls.target.copy(center);
      camera.position.copy(position);
    }
  }

  async function load({ background, objects, furniture, onProgress }) {
    let loaded = [0, 0];
    const progress = (i) => (event) => {
      if (!event.total) return;
      loaded[i] = event.loaded / event.total;
      onProgress?.((loaded[0] + loaded[1]) / 2);
    };
    const [backgroundGltf, objectsGltf] = await Promise.all([
      loader.loadAsync(background, progress(0)),
      loader.loadAsync(objects, progress(1)),
    ]);
    [state.background, state.objects].forEach((o) => {
      if (o) scene.remove(o);
      dispose(o);
    });
    removeBox();

    state.background = backgroundGltf.scene;
    asPoints(state.background, 0.03, 0.45);
    state.background.visible = state.showBackground;
    scene.add(state.background);

    state.objects = objectsGltf.scene;
    asPoints(state.objects, 0.025);
    scene.add(state.objects);
    // One cloud per piece of furniture, in the order of objetos.json.
    state.clouds = furniture.map((m) => {
      const node = state.objects.getObjectByName(m.id);
      if (!node) return null;
      if (node.isPoints) return node;
      let found = null;
      node.traverse((child) => {
        if (!found && child.isPoints) found = child;
      });
      return found;
    });
    state.fly = null;
    fit(false);
  }

  return {
    canvas,
    attach(container) {
      if (host) {
        resizeObserver.unobserve(host);
        visibility.unobserve(host);
      }
      host = container;
      host.prepend(canvas);
      host.addEventListener('wheel', onWheel, { capture: true });
      resizeObserver.observe(host);
      visibility.observe(host);
      resize();
    },
    load,
    fit,
    /** Back to the real colours, without box. */
    clear() {
      state.clouds.forEach((cloud) => paint(cloud, null));
      removeBox();
    },
    /**
     * Paints a query result: `marked` (index in objetos.json) in red with its box, the other results grey
     * or, with heat, by similarity. ranking = [{ indice, puntuacion }] sorted from best to worst.
     */
    highlight({ ranking, marked, heat, furniture, focus = true }) {
      const max = ranking[0].puntuacion;
      const min = ranking[ranking.length - 1].puntuacion;
      for (const r of ranking) {
        const color = r.indice === marked ? MARK : heat ? turbo((r.puntuacion - min) / (max - min || 1)) : OTHER;
        paint(state.clouds[r.indice], color);
      }
      removeBox();
      const piece = furniture[marked];
      const a = toThree(piece.caja.min);
      const b = toThree(piece.caja.max);
      state.box = new THREE.Box3Helper(new THREE.Box3().setFromPoints([a, b]), MARK);
      scene.add(state.box);
      if (focus) {
        const center = toThree(piece.centro);
        const offset = camera.position.clone().sub(controls.target).setLength(5);
        if (offset.y < 1.5) offset.y = 2.5;
        flyTo(center, center.clone().add(offset.setLength(5)));
      }
    },
    setBackgroundVisible(show) {
      state.showBackground = show;
      if (state.background) state.background.visible = show;
    },
  };
}
