import * as THREE from 'three';
import { loadTexture } from './texture';
import { mix, random, smooth } from './math';

/** The notes are cut out of the user's own picture: real paper, real light. One sheet, 7 across and 5 down, 34 notes, counted from the top left. */
const SHEET = { file: '/assets/images/home/hero-notes.avif', across: 7, down: 5 };
/** Notes for the ribbon: sharp, with an icon, mostly white, lime and coral like the picture. */
const SHARP = [0, 10, 12, 16, 4, 14, 7, 15, 9, 19, 2, 20, 13, 5, 25, 8, 17, 0, 1, 21, 3, 18, 10, 14, 15];
/** Small out-of-focus ones for the strays. */
const SOFT = [28, 29, 31, 26, 30, 23, 24, 32, 27, 33, 21, 25];
/** Part of a sheet cell that the note fills. The rest is room for blur. */
const FILLED = 0.825;
export const FOV = 35;
export const DISTANCE = 10;
/** Height of the picture in scene units, when it fills the view. */
const UNITS = 2 * DISTANCE * Math.tan((FOV * Math.PI) / 360);
/** The picture is measured as 1920 x 1080 here. */
const UNIT = UNITS / 1080;
const EYE = { x: 1233, y: 369 };

/** Scroll position (0 to 1) after which the last note has blown away. */
const STORM_OVER = 0.43;

/**
 * The ribbon the notes fly along, read from the picture: big at the top right, over his head, shrinking down the left of the glass,
 * behind his neck, out again at his shoulder, and large and blurred past his chest.
 * x, y: place. size: of a note. width: of the ribbon. blur: 0 to 1. crowd: how many notes this part gets.
 */
const PATH = [
  { x: 1640, y: -190, size: 230, width: 90, blur: 0.12, crowd: 0.6 },
  { x: 1400, y: 20, size: 200, width: 70, blur: 0, crowd: 0.9 },
  { x: 1130, y: 50, size: 190, width: 70, blur: 0, crowd: 1 },
  { x: 940, y: 165, size: 150, width: 65, blur: 0, crowd: 1.2 },
  { x: 890, y: 295, size: 120, width: 60, blur: 0, crowd: 1.4 },
  { x: 965, y: 405, size: 95, width: 48, blur: 0, crowd: 1.2 },
  { x: 1090, y: 465, size: 75, width: 35, blur: 0.1, crowd: 0.8 },
  { x: 1280, y: 450, size: 70, width: 35, blur: 0.1, crowd: 0.9 },
  { x: 1470, y: 440, size: 92, width: 50, blur: 0, crowd: 1.3 },
  { x: 1620, y: 490, size: 118, width: 72, blur: 0, crowd: 1.4 },
  { x: 1705, y: 610, size: 138, width: 78, blur: 0, crowd: 1.2 },
  { x: 1675, y: 760, size: 165, width: 75, blur: 0, crowd: 0.9 },
  { x: 1540, y: 860, size: 215, width: 70, blur: 0.05, crowd: 0.55 },
  { x: 1330, y: 905, size: 235, width: 60, blur: 0.2, crowd: 0.45 },
  { x: 1060, y: 960, size: 215, width: 80, blur: 0.3, crowd: 0.4 },
  { x: 800, y: 1010, size: 215, width: 90, blur: 0.35, crowd: 0.4 },
  { x: 600, y: 1240, size: 240, width: 90, blur: 0.45, crowd: 0.4 },
];
/** Between these points of the path the notes are behind him. */
const BEHIND = { from: 4.3, to: 8.6 };

type Note = {
  /** Place along the ribbon, 0 to 1, and across it, -1 to 1. */
  along: number;
  across: number;
  /** Stray notes fly further out, smaller and out of focus. 0 = in the ribbon. */
  stray: number;
  size: number;
  picture: number;
  turn: number;
  tilt: THREE.Vector2;
  phase: number;
  pace: number;
  /** How early it leaves when the storm clears, and how close it comes to the camera. */
  delay: number;
  rush: number;
};

type Frame = {
  /** Hero scroll, 0 to 1. */
  progress: number;
  /** Seconds. */
  time: number;
  /** Where the man is on the canvas, in CSS pixels. */
  picture: DOMRect;
  /** Mouse, from -1 (left) to 1 (right). */
  lean: number;
  width: number;
  height: number;
  ratio: number;
};

const vertex = /* glsl */ `
  attribute vec4 info; // note, layer, blur, opacity
  attribute vec3 move; // speed across the note, phase
  uniform float time;
  varying vec2 vUv;
  varying vec4 vInfo;
  varying vec2 vMove;
  varying float vLight;
  void main() {
    vUv = uv;
    vInfo = info;
    vMove = move.xy;
    // The paper bends in the wind, along one diagonal.
    vec3 p = position;
    float wave = (p.x * 0.8 + p.y * 0.6) * 4.2 + time * 2.6 + move.z;
    p.z += sin(wave) * 0.085;
    p.y += cos(wave * 0.8) * 0.018;
    vec3 normal = normalize(mat3(instanceMatrix) * vec3(-cos(wave) * 0.29, -cos(wave) * 0.21, 1.0));
    // Only the change in light: the photo already has the rest.
    vLight = clamp(1.0 + dot(normal - vec3(0.0, 0.0, 1.0), vec3(-0.2, 0.26, 0.12)), 0.76, 1.07);
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform sampler2D notes;
  uniform sampler2D man;
  uniform vec4 photo; // left, bottom, width, height in canvas pixels
  varying vec2 vUv;
  varying vec4 vInfo;
  varying vec2 vMove;
  varying float vLight;
  const vec2 CELLS = vec2(${SHEET.across}.0, ${SHEET.down}.0);

  vec4 note(vec2 at, float blur) {
    float index = floor(vInfo.x + 0.5); // rounding: the value can arrive as 3.9999
    vec2 cell = vec2(mod(index, CELLS.x), CELLS.y - 1.0 - floor(index / CELLS.x));
    vec4 c = texture2D(notes, (cell + clamp(at, 0.012, 0.988)) / CELLS, blur);
    vec2 inside = smoothstep(0.0, 0.05, at) * smoothstep(0.0, 0.05, 1.0 - at);
    c.a *= inside.x * inside.y;
    return vec4(c.rgb * c.a, c.a);
  }

  void main() {
    float blur = vInfo.z * 4.2;
    float body = texture2D(man, (gl_FragCoord.xy - photo.xy) / photo.zw).r;
    if (vInfo.y > 1.5) { // soft shadow of a note in front of him
      float shade = note(vUv, 3.4).a * body * vInfo.w * 0.34;
      gl_FragColor = vec4(0.0, 0.0, 0.0, shade);
      return;
    }
    // Smears in the direction it flies, like in a photo.
    vec4 color = vec4(0.0);
    if (dot(vMove, vMove) > 0.0002) {
      for (int i = 0; i < 7; i++) color += note(vUv + vMove * (float(i) / 6.0 - 0.5), blur + 0.6);
      color /= 7.0;
    } else {
      color = note(vUv, blur - 0.3);
    }
    color.rgb *= vLight;
    color *= vInfo.w * (vInfo.y < 0.5 ? 1.0 - body : 1.0);
    if (color.a < 0.004) discard;
    gl_FragColor = color;
  }
`;

/** Smooth curve through the numbers of four path points. */
const curve = (a: number, b: number, c: number, d: number, t: number) =>
  0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);

/** Share of the notes that has passed when a path point is reached, so crowded parts move slowly and near parts fast. */
const passed = PATH.reduce<number[]>((sums, point, index) => (index ? [...sums, sums[index - 1] + (point.crowd + PATH[index - 1].crowd) / 2] : [0]), []);

function onPath(along: number) {
  const target = along * passed[passed.length - 1];
  let i = 0;
  while (i < PATH.length - 2 && passed[i + 1] < target) i++;
  const t = (target - passed[i]) / (passed[i + 1] - passed[i]);
  const [a, b, c, d] = [PATH[Math.max(0, i - 1)], PATH[i], PATH[i + 1], PATH[Math.min(PATH.length - 1, i + 2)]];
  const at = (key: 'x' | 'y') => curve(a[key], b[key], c[key], d[key], t);
  return { at: i + t, x: at('x'), y: at('y'), size: mix(b.size, c.size, t), width: mix(b.width, c.width, t), blur: mix(b.blur, c.blur, t), dx: c.x - b.x, dy: c.y - b.y };
}

/** A ribbon of paper notes that winds around the man, and blows away past the camera on scroll. */
export async function createStorm(amount: number, man: THREE.Texture) {
  const sheet = await loadTexture(SHEET.file);

  const notes: Note[] = Array.from({ length: amount }, (_, i) => {
    const r = (n: number) => random(i * 17 + n);
    const stray = r(3) < 0.24;
    return {
      along: (i + r(1) * 0.8) / amount,
      across: r(2) * 2 - 1,
      stray: stray ? mix(90, 230, r(4)) : 0,
      size: mix(0.78, 1.18, r(5)),
      picture: stray ? SOFT[i % SOFT.length] : SHARP[i % SHARP.length],
      turn: (r(6) - 0.5) * 1.5,
      tilt: new THREE.Vector2(r(7) - 0.5, r(8) - 0.5),
      phase: r(9) * 6.28,
      pace: mix(0.94, 1.06, r(10)),
      delay: r(11) * 0.4,
      rush: r(12) < 0.4 ? mix(2.2, 4.5, r(13)) : mix(0.3, 1.2, r(13)),
    };
  });
  let placed = notes.map((note) => ({ note, x: 0, y: 0, size: 0, blur: 0, opacity: 0, behind: false, moveX: 0, moveY: 0, fresh: true, turn: new THREE.Quaternion() }));

  // Every note can also throw a shadow, so there are twice as many slots.
  const slots = amount * 2;
  const geometry = new THREE.PlaneGeometry(1, 1, 8, 8);
  const info = new THREE.InstancedBufferAttribute(new Float32Array(slots * 4), 4);
  const move = new THREE.InstancedBufferAttribute(new Float32Array(slots * 3), 3);
  geometry.setAttribute('info', info);
  geometry.setAttribute('move', move);
  const photo = new THREE.Vector4();
  const material = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: { time: { value: 0 }, notes: { value: sheet }, man: { value: man }, photo: { value: photo } },
    transparent: true,
    premultipliedAlpha: true,
    depthTest: false,
    depthWrite: false,
    side: THREE.DoubleSide,
    forceSinglePass: true,
  });
  const mesh = new THREE.InstancedMesh(geometry, material, slots);
  mesh.frustumCulled = false;

  const euler = new THREE.Euler();
  const matrix = new THREE.Matrix4();
  const size = new THREE.Vector3();
  const spot = new THREE.Vector3();
  const back = new THREE.Quaternion();
  let started = -1;
  let last = 0;
  let shift = 0;

  const write = (item: (typeof placed)[number], layer: number, x = 0, y = 0) => {
    const slot = mesh.count++;
    const side = (item.size * UNIT) / FILLED;
    matrix.compose(spot.set((item.x + x - 960) * UNIT, (540 - item.y - y) * UNIT, 0), item.turn, size.setScalar(side));
    mesh.setMatrixAt(slot, matrix);
    info.setXYZW(slot, item.note.picture, layer, item.blur, item.opacity);
    move.setXYZ(slot, item.moveX, item.moveY, item.note.phase);
  };

  return {
    mesh,
    sheet,
    update({ progress, time, picture, lean, width, height, ratio }: Frame) {
      mesh.count = 0;
      material.uniforms.time.value = time;
      photo.set(picture.left * ratio, (height - picture.top - picture.height) * ratio, picture.width * ratio, picture.height * ratio);
      if (progress > STORM_OVER) return;
      if (started < 0) started = time;
      const step = Math.min(0.05, Math.max(0.001, time - last));
      last = time;
      // Opening: the notes fly in from outside. Scrolling: the ribbon speeds up, then a gust blows them out past the camera.
      const gather = 1 - smooth(time - started, 0, 2.2);
      const gust = Math.min(1, Math.max(0, (progress - 0.17) / 0.25));
      const flow = time * 0.026 + smooth(progress, 0, 0.45) * 0.9;
      // Narrow screens show only the middle of the picture, so the ribbon comes closer to him.
      const tight = Math.min(1, Math.max(0.62, width / height));
      shift += (lean - shift) * 0.06;

      for (const item of placed) {
        const { note } = item;
        const leave = Math.max(gather * gather * (0.5 + note.delay), Math.max(0, (gust - note.delay) / (1 - note.delay)) ** 2);
        const along = (note.along + flow * note.pace) % 1;
        const path = onPath(along);
        const length = Math.hypot(path.dx, path.dy) || 1;
        const sway = Math.sin(time * 0.8 + note.phase) * 9;
        const across = note.across * path.width + sway;
        let x = path.x - (path.dy / length) * across;
        let y = path.y + (path.dx / length) * across;
        x = EYE.x + (x - EYE.x) * tight;
        // Strays go away from the eye, never over it.
        const fromEye = Math.hypot(x - EYE.x, y - EYE.y) || 1;
        x += ((x - EYE.x) / fromEye) * note.stray;
        y += ((y - EYE.y) / fromEye) * note.stray * 0.8;
        // The headline is on the left: notes keep out of it until they blow away.
        if (tight === 1 && y < 900 && x < 800) x = 800 + (x - 800) * 0.4;
        let big = path.size * note.size * (note.stray ? 0.62 : 1) * mix(0.55, 1, tight);
        x += (path.size / 150) * shift * -14;

        x += ((x - EYE.x) / fromEye) * leave * 1500;
        y += ((y - 480) / fromEye) * leave * 1100 - leave * 160;
        big *= 1 + leave * note.rush;

        const flutter = time * 1.1 + note.phase + leave * 5;
        euler.set(
          note.tilt.x * 0.9 + Math.sin(flutter) * 0.34 + leave * note.tilt.x * 2,
          note.tilt.y * 0.9 + Math.cos(flutter * 0.83) * 0.4 + leave * note.tilt.y * 2,
          note.turn + Math.sin(flutter * 0.6) * 0.3 - Math.sin((path.at / PATH.length) * 6.28) * 0.35 + leave * note.turn * 2.4,
        );
        item.turn.setFromEuler(euler);

        // Speed on screen, turned to the note's own directions, for the smear.
        const jumped = item.fresh || Math.abs(x - item.x) + Math.abs(y - item.y) > 500;
        const shutter = 0.009 / step / big;
        spot.set(jumped ? 0 : (x - item.x) * shutter, jumped ? 0 : -(y - item.y) * shutter, 0).applyQuaternion(back.copy(item.turn).invert());
        const limit = Math.min(1, 0.22 / (Math.hypot(spot.x, spot.y) || 1));
        item.moveX = spot.x * limit;
        item.moveY = spot.y * limit;
        item.fresh = false;

        item.x = x;
        item.y = y;
        item.size = big;
        item.behind = path.at > BEHIND.from && path.at < BEHIND.to;
        item.blur = Math.min(1, path.blur + (note.stray ? 0.16 : 0) + Math.max(0, big - 260) / 700);
        item.opacity = smooth(along, 0, 0.02) * (1 - smooth(along, 0.98, 1)) * (1 - smooth(leave, 0.86, 1)) * (1 - smooth(big, 700, 1100));
      }
      placed.sort((a, b) => a.size - b.size);

      for (const item of placed) if (item.opacity > 0.01 && item.behind) write(item, 0);
      for (const item of placed) if (item.opacity > 0.01 && !item.behind && item.size < 420) write(item, 2, item.size * 0.2, item.size * 0.34);
      for (const item of placed) if (item.opacity > 0.01 && !item.behind) write(item, 1);
      mesh.instanceMatrix.needsUpdate = info.needsUpdate = move.needsUpdate = true;

      // Lock the storm to the photo.
      const perPixel = UNITS / height;
      mesh.scale.setScalar(picture.height / height);
      mesh.position.set((picture.left + picture.width / 2 - width / 2) * perPixel, (height / 2 - picture.top - picture.height / 2) * perPixel, 0);
    },
    lighten() {
      placed = placed.filter((_, index) => index % 5 < 3);
    },
    dispose() {
      mesh.dispose();
      geometry.dispose();
      material.dispose();
      sheet.dispose();
    },
  };
}
