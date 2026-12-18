// 3D map scene (three.js): shows one map (point cloud or mesh) with the robot trajectory.
// Three ways to move:
//   'orbit'  turn around the map, pan and zoom (OrbitControls);
//   'walk'   first person: drag to look, W A S D / arrows to move, Q / E to go down / up;
//   'follow' the camera travels along the robot trajectory (play or scrub the time).
// A horizontal cut hides everything above a height, to look inside rooms from above.
// three.js is loaded from the import map in index.html; this module is only imported when a map is opened.

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Line2 } from 'three/addons/lines/Line2.js';
import { LineGeometry } from 'three/addons/lines/LineGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';

const BACKGROUND = 0x15201e;
const TRAJECTORY_COLOR = 0xff3b30;
const POINT_SIZE = 0.035; // metres (clouds were voxelized at 3 to 5 cm)
const WALK_SPEED = 1.4; // metres per second, x3 with Shift
const LOOK_SPEED = 0.004; // radians per pixel
const HEIGHT_BIN = 0.05;

const MOVE_KEYS = {
  KeyW: 'forward', ArrowUp: 'forward', KeyS: 'back', ArrowDown: 'back',
  KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
  KeyE: 'up', PageUp: 'up', KeyQ: 'down', PageDown: 'down',
};

function disposeObject(object) {
  object.traverse((child) => {
    child.geometry?.dispose();
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.forEach((m) => m?.dispose());
  });
}

/** Index i such that t[i] <= time < t[i+1], and the fraction between both. */
function locate(t, time) {
  let lo = 0;
  let hi = t.length - 1;
  if (time <= t[0]) return [0, 0];
  if (time >= t[hi]) return [hi - 1, 1];
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (t[mid] <= time) lo = mid;
    else hi = mid;
  }
  return [lo, (time - t[lo]) / (t[hi] - t[lo] || 1)];
}

/**
 * @param {object} callbacks
 * @param {() => void} [callbacks.onTime]  Called while the follow time changes (playback).
 * @param {() => void} [callbacks.onWheelBlocked]  Called when the wheel is used without Ctrl / ⌘.
 */
export function createMapScene({ onTime, onWheelBlocked } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.localClippingEnabled = true;
  const canvas = renderer.domElement;
  canvas.className = 'map3d__canvas';
  canvas.tabIndex = 0;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BACKGROUND);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x50605d, 1.6));
  const sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.position.set(4, 10, 6);
  scene.add(sun);

  const camera = new THREE.PerspectiveCamera(55, 1, 0.03, 600);
  camera.rotation.order = 'YXZ';
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.screenSpacePanning = true;
  controls.listenToKeyEvents(canvas);

  const cutPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1e6);
  const group = new THREE.Group(); // holds the map and its trajectory, with the map's alignment
  scene.add(group);

  const state = {
    mode: 'orbit',
    map: null,
    line: null,
    path: null, // { t, points: Vector3[] (group space), heading: number[] (ROS yaw) }
    alignYaw: 0,
    heights: { min: 0, max: 3, floor: 0, cut: 3 },
    time: 0,
    playing: false,
    speed: 4,
    look: { yaw: 0, pitch: 0 }, // walk: absolute; follow: offset from the robot heading
    savedOrbit: null,
    pressed: new Set(),
    alignmentGroup: null,
  };

  // ---- size and render loop --------------------------------------------------------------
  let host = null;
  const resize = () => {
    if (!host) return;
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    state.line?.material.resolution.set(w, h);
  };
  const resizeObserver = new ResizeObserver(resize);
  let visible = false;
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    renderer.setAnimationLoop(visible ? tick : null);
  });

  const clock = new THREE.Clock();
  function tick() {
    const dt = Math.min(clock.getDelta(), 0.1);
    if (state.mode === 'orbit') controls.update();
    else if (state.mode === 'walk') walkStep(dt);
    else followStep(dt);
    renderer.render(scene, camera);
  }

  // ---- trajectory helpers -----------------------------------------------------------------
  const yawFromHeading = (heading) => heading + state.alignYaw - Math.PI / 2;

  function poseAt(time) {
    const { t, points, heading } = state.path;
    const [i, f] = locate(t, time);
    const position = points[i].clone().lerp(points[i + 1] ?? points[i], f);
    group.localToWorld(position);
    const h = heading[i] + ((heading[i + 1] ?? heading[i]) - heading[i]) * f;
    return { position, yaw: yawFromHeading(h) };
  }

  function applyLook(position, yaw, pitch) {
    camera.position.copy(position);
    camera.rotation.set(pitch, yaw, 0);
  }

  // ---- modes ------------------------------------------------------------------------------
  const forward = new THREE.Vector3();
  const side = new THREE.Vector3();
  function walkStep(dt) {
    const p = state.pressed;
    if (p.size) {
      const step = WALK_SPEED * (p.has('fast') ? 3 : 1) * dt;
      forward.set(-Math.sin(state.look.yaw), 0, -Math.cos(state.look.yaw));
      side.set(-forward.z, 0, forward.x);
      if (p.has('forward')) camera.position.addScaledVector(forward, step);
      if (p.has('back')) camera.position.addScaledVector(forward, -step);
      if (p.has('right')) camera.position.addScaledVector(side, step);
      if (p.has('left')) camera.position.addScaledVector(side, -step);
      if (p.has('up')) camera.position.y += step;
      if (p.has('down')) camera.position.y -= step;
    }
    camera.rotation.set(state.look.pitch, state.look.yaw, 0);
  }

  function followStep(dt) {
    if (!state.path) return;
    const end = state.path.t[state.path.t.length - 1];
    if (state.playing) {
      state.time = Math.min(end, state.time + dt * state.speed);
      if (state.time >= end) state.playing = false;
      onTime?.();
    }
    const { position, yaw } = poseAt(state.time);
    applyLook(position, yaw + state.look.yaw, state.look.pitch);
  }

  function setMode(mode) {
    if (mode === state.mode) return;
    if (state.mode === 'orbit') {
      state.savedOrbit = { position: camera.position.clone(), target: controls.target.clone() };
    }
    state.mode = mode;
    state.playing = false;
    state.pressed.clear();
    controls.enabled = mode === 'orbit';
    if (mode === 'orbit') {
      if (state.savedOrbit) {
        camera.position.copy(state.savedOrbit.position);
        controls.target.copy(state.savedOrbit.target);
        camera.up.set(0, 1, 0);
        camera.lookAt(controls.target);
      } else fit();
    } else if (state.path) {
      // Both first-person modes start where the robot is at the current time, looking ahead.
      const { position, yaw } = poseAt(state.time);
      state.look = mode === 'walk' ? { yaw, pitch: -0.05 } : { yaw: 0, pitch: -0.05 };
      applyLook(position, yaw, -0.05);
    }
    canvas.dataset.mode = mode;
  }

  // ---- pointer, keys and wheel ------------------------------------------------------------
  let drag = null;
  canvas.addEventListener('pointerdown', (event) => {
    if (state.mode === 'orbit') return;
    drag = { x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!drag) return;
    state.look.yaw -= (event.clientX - drag.x) * LOOK_SPEED;
    state.look.pitch = THREE.MathUtils.clamp(state.look.pitch - (event.clientY - drag.y) * LOOK_SPEED, -1.45, 1.45);
    drag = { x: event.clientX, y: event.clientY };
  });
  const endDrag = () => (drag = null);
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  canvas.addEventListener('keydown', (event) => {
    if (state.mode === 'walk' && MOVE_KEYS[event.code]) {
      state.pressed.add(MOVE_KEYS[event.code]);
      if (event.shiftKey) state.pressed.add('fast');
      event.preventDefault();
    } else if (state.mode === 'follow' && state.path) {
      const end = state.path.t[state.path.t.length - 1];
      if (event.code === 'Space') {
        togglePlay();
        event.preventDefault();
      } else if (event.code === 'ArrowRight' || event.code === 'ArrowLeft') {
        setTime(state.time + (event.code === 'ArrowRight' ? 5 : -5));
        event.preventDefault();
      } else if (event.code === 'Home') setTime(0);
      else if (event.code === 'End') setTime(end);
      onTime?.();
    }
  });
  canvas.addEventListener('keyup', (event) => {
    if (MOVE_KEYS[event.code]) state.pressed.delete(MOVE_KEYS[event.code]);
    if (event.key === 'Shift') state.pressed.delete('fast');
  });
  canvas.addEventListener('blur', () => state.pressed.clear());

  // The page keeps scrolling with the plain wheel; Ctrl / ⌘ + wheel (or a trackpad pinch) zooms or walks.
  function onWheel(event) {
    if (!(event.ctrlKey || event.metaKey)) {
      event.stopPropagation();
      onWheelBlocked?.();
      return;
    }
    if (state.mode === 'orbit') return; // OrbitControls zooms
    event.preventDefault();
    event.stopPropagation();
    if (state.mode === 'walk') {
      forward.set(-Math.sin(state.look.yaw), 0, -Math.cos(state.look.yaw));
      camera.position.addScaledVector(forward, -Math.sign(event.deltaY) * 0.3);
    }
  }

  // ---- loading ----------------------------------------------------------------------------
  function clearMap() {
    if (state.map) {
      group.remove(state.map);
      disposeObject(state.map);
      state.map = null;
    }
    if (state.line) {
      group.remove(state.line);
      disposeObject(state.line);
      state.line = null;
    }
  }

  function prepareMaterials(object) {
    object.traverse((child) => {
      if (child.isPoints) {
        child.material.dispose();
        child.material = new THREE.PointsMaterial({
          size: POINT_SIZE,
          vertexColors: true,
          sizeAttenuation: true,
          clippingPlanes: [cutPlane],
        });
      } else if (child.isMesh) {
        child.material.dispose();
        child.material = new THREE.MeshLambertMaterial({
          vertexColors: Boolean(child.geometry.attributes.color),
          color: child.geometry.attributes.color ? 0xffffff : 0xc9d3d1,
          side: THREE.DoubleSide,
          clippingPlanes: [cutPlane],
        });
      }
    });
  }

  /** Floor and ceiling from the height histogram of the map, to place the default cut under the ceiling. */
  function measureHeights(object, pathHeight) {
    const box = new THREE.Box3().setFromObject(object);
    const min = box.min.y;
    const max = box.max.y;
    const bins = new Float64Array(Math.max(1, Math.ceil((max - min) / HEIGHT_BIN)));
    const v = new THREE.Vector3();
    object.traverse((child) => {
      const position = child.geometry?.attributes.position;
      if (!position) return;
      const stride = Math.max(1, Math.floor(position.count / 200000));
      for (let i = 0; i < position.count; i += stride) {
        v.fromBufferAttribute(position, i).applyMatrix4(child.matrixWorld);
        bins[Math.min(bins.length - 1, Math.floor((v.y - min) / HEIGHT_BIN))] += 1;
      }
    });
    const peak = Math.max(...bins);
    const binOf = (y) => THREE.MathUtils.clamp(Math.floor((y - min) / HEIGHT_BIN), 0, bins.length - 1);
    let floorBin = 0;
    for (let i = 0; i <= binOf(pathHeight - 0.2); i++) if (bins[i] > bins[floorBin]) floorBin = i;
    let ceilingBin = -1;
    for (let i = binOf(pathHeight + 0.5); i < bins.length; i++) if (ceilingBin < 0 || bins[i] > bins[ceilingBin]) ceilingBin = i;
    const floor = min + floorBin * HEIGHT_BIN;
    const hasCeiling = ceilingBin >= 0 && bins[ceilingBin] > 0.15 * peak;
    const cut = hasCeiling ? min + ceilingBin * HEIGHT_BIN - 0.1 : max + 0.01;
    return { min: Math.min(floor + 0.2, pathHeight), max: max + 0.01, floor, cut, box };
  }

  function buildLine(points) {
    const geometry = new LineGeometry();
    geometry.setPositions(points.flatMap((p) => [p.x, p.y, p.z]));
    const material = new LineMaterial({ color: TRAJECTORY_COLOR, linewidth: 3 });
    if (host) material.resolution.set(host.clientWidth, host.clientHeight);
    const line = new Line2(geometry, material);
    line.computeLineDistances();
    return line;
  }

  function smooth(values, radius) {
    return values.map((_, i) => {
      let sum = 0;
      let n = 0;
      for (let k = Math.max(0, i - radius); k <= Math.min(values.length - 1, i + radius); k++) {
        sum += values[k];
        n += 1;
      }
      return sum / n;
    });
  }

  const loader = new GLTFLoader();

  /**
   * Loads a map. Keeps the view when the new map shares its coordinate frame with the previous one.
   * @param {object} options { glb, path (trajectory JSON), alignment {yaw_grados, t} | null, alignmentGroup, onProgress }
   */
  async function load({ glb, path, alignment, alignmentGroup, onProgress }) {
    const [gltf, trajectory] = await Promise.all([
      loader.loadAsync(glb, (event) => event.total && onProgress?.(event.loaded / event.total)),
      fetch(path).then((r) => {
        if (!r.ok) throw new Error(`${path}: ${r.status}`);
        return r.json();
      }),
    ]);
    const keepView = Boolean(alignmentGroup) && alignmentGroup === state.alignmentGroup && state.map;
    clearMap();

    // Alignment is given in ROS axes (yaw about z, then t); in glTF axes: yaw about y, t = (x, z, -y).
    state.alignYaw = alignment ? THREE.MathUtils.degToRad(alignment.yaw_grados) : 0;
    group.rotation.set(0, state.alignYaw, 0);
    const t = alignment?.t ?? [0, 0, 0];
    group.position.set(t[0], t[2], -t[1]);
    group.updateMatrixWorld(true);
    state.alignmentGroup = alignmentGroup || null;

    const map = gltf.scene;
    prepareMaterials(map);
    group.add(map);
    map.updateMatrixWorld(true);
    state.map = map;

    const points = [];
    for (let i = 0; i < trajectory.xyz.length; i += 3) {
      points.push(new THREE.Vector3(trajectory.xyz[i], trajectory.xyz[i + 1], trajectory.xyz[i + 2]));
    }
    state.path = { t: trajectory.t, points, heading: smooth(trajectory.rumbo, 4) };
    state.line = buildLine(points);
    state.line.visible = lineVisible;
    group.add(state.line);

    const meanHeight = points.reduce((s, p) => s + group.localToWorld(p.clone()).y, 0) / points.length;
    const heights = measureHeights(map, meanHeight);
    state.heights = { min: heights.min, max: heights.max, floor: heights.floor, cut: keepView ? state.heights.cut : heights.cut };
    state.heights.cut = THREE.MathUtils.clamp(state.heights.cut, state.heights.min, state.heights.max);
    cutPlane.constant = state.heights.cut;
    state.box = heights.box;

    state.time = Math.min(state.time, trajectory.t[trajectory.t.length - 1]);
    if (!keepView) {
      state.time = 0;
      state.playing = false;
      state.savedOrbit = null;
      if (state.mode === 'orbit') fit();
      else {
        const { position, yaw } = poseAt(0);
        state.look = state.mode === 'walk' ? { yaw, pitch: -0.05 } : { yaw: 0, pitch: -0.05 };
        applyLook(position, yaw, -0.05);
      }
    }
    onTime?.();
  }

  /** Orbit view of the whole map, from the side of its longest dimension and from above. */
  function fit() {
    if (state.mode !== 'orbit') {
      if (state.path) {
        const { position, yaw } = poseAt(state.time);
        state.look = state.mode === 'walk' ? { yaw, pitch: -0.05 } : { yaw: 0, pitch: -0.05 };
        applyLook(position, yaw, -0.05);
      }
      return;
    }
    if (!state.box) return;
    const box = state.box;
    const center = box.getCenter(new THREE.Vector3());
    center.y = state.heights.floor;
    const size = box.getSize(new THREE.Vector3());
    const longest = Math.max(size.x, size.z);
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const shortest = Math.min(size.x, size.z);
    const tan = Math.tan(vFov / 2);
    // The long side must fit the width, the short side (seen at an angle) the height.
    const distance = Math.max(longest / (2 * tan * camera.aspect), shortest / (2 * tan)) * 1.05 + 0.5;
    // Look across the short side, 55 degrees from the horizon.
    const across = size.x >= size.z ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
    const elevation = THREE.MathUtils.degToRad(55);
    camera.position.copy(center)
      .addScaledVector(across, Math.cos(elevation) * distance)
      .add(new THREE.Vector3(0, Math.sin(elevation) * distance, 0));
    controls.target.copy(center);
    camera.up.set(0, 1, 0);
    camera.lookAt(center);
    controls.update();
  }

  // ---- public controls --------------------------------------------------------------------
  let lineVisible = true;
  const duration = () => (state.path ? state.path.t[state.path.t.length - 1] : 0);
  function setTime(time) {
    state.time = THREE.MathUtils.clamp(time, 0, duration());
  }
  function togglePlay() {
    if (!state.path) return;
    if (!state.playing && state.time >= duration()) state.time = 0;
    state.playing = !state.playing;
    onTime?.();
  }

  return {
    canvas,
    /** Puts the canvas inside a container (it can move to a new container after a re-render). */
    attach(container) {
      if (host) {
        resizeObserver.unobserve(host);
        visibility.unobserve(host);
      }
      host = container;
      host.prepend(canvas);
      resizeObserver.observe(host);
      visibility.observe(host);
      host.addEventListener('wheel', onWheel, { capture: true, passive: false });
      resize();
    },
    load,
    fit,
    setMode,
    getMode: () => state.mode,
    setTrajectoryVisible(show) {
      lineVisible = show;
      if (state.line) state.line.visible = show;
    },
    isTrajectoryVisible: () => lineVisible,
    /** Heights in metres above the floor. */
    getCut: () => ({
      min: state.heights.min - state.heights.floor,
      max: state.heights.max - state.heights.floor,
      value: state.heights.cut - state.heights.floor,
    }),
    setCut(aboveFloor) {
      state.heights.cut = state.heights.floor + aboveFloor;
      cutPlane.constant = state.heights.cut;
    },
    getTime: () => state.time,
    duration,
    setTime,
    togglePlay,
    isPlaying: () => state.playing,
    setSpeed: (speed) => (state.speed = speed),
    getSpeed: () => state.speed,
    /** Held on-screen buttons for walking on touch screens. */
    press(direction, down) {
      if (down) state.pressed.add(direction);
      else state.pressed.delete(direction);
    },
  };
}
