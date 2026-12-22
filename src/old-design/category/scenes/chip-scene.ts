import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const RADIUS = 1;
const HEIGHT = 0.26;
/** Six columns that rise like a ranking chart. */
const COLUMNS = [2, 4, 6, 9, 12, 15];
const COLORS = [
  ['#b8fb3c', '#151923'],
  ['#f6f8f1', '#0a4a36'],
  ['#ff4a32', '#f6f8f1'],
  ['#151923', '#b8fb3c'],
];

function faceTexture(base: string, mark: string) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const c = canvas.getContext('2d')!;
  c.fillStyle = base;
  c.fillRect(0, 0, size, size);
  c.translate(size / 2, size / 2);
  c.fillStyle = mark;
  for (let i = 0; i < 8; i++) {
    c.save();
    c.rotate((i * Math.PI) / 4);
    c.fillRect(-34, -size / 2, 68, 62);
    c.restore();
  }
  c.strokeStyle = mark;
  c.lineWidth = 7;
  c.beginPath();
  c.arc(0, 0, 176, 0, 7);
  c.stroke();
  // Three slanted bars, after the SEOFAT logo
  c.transform(1, 0, -0.45, 1, 0, 0);
  for (let i = 0; i < 3; i++) c.fillRect(-78 + i * 58, 58 - (i + 1) * 40, 42, (i + 1) * 40);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function sideTexture(base: string, mark: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 32;
  const c = canvas.getContext('2d')!;
  c.fillStyle = base;
  c.fillRect(0, 0, 1024, 32);
  c.fillStyle = mark;
  for (let i = 0; i < 8; i++) c.fillRect(i * 128 + 42, 0, 44, 32);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Edge with a small bevel. */
function sideGeometry() {
  const b = 0.035;
  const h = HEIGHT / 2;
  const points = [
    [RADIUS - b, -h],
    [RADIUS - b * 0.3, -h + b * 0.3],
    [RADIUS, -h + b],
    [RADIUS, h - b],
    [RADIUS - b * 0.3, h - b * 0.3],
    [RADIUS - b, h],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  return new THREE.LatheGeometry(points, 48);
}

function random(seed: number) {
  const x = Math.sin(seed * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
}

export type ChipScene = {
  /** progress: 0 scattered, 1 stacked. time in seconds. */
  render: (progress: number, time: number) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
};

type Chip = { from: THREE.Vector3; to: THREE.Vector3; spin: THREE.Euler; turn: number; delay: number; color: number; index: number };

export function createChipScene(canvas: HTMLCanvasElement, columns = COLUMNS): ChipScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.55;
  const sun = new THREE.DirectionalLight('#fff4dc', 3.2);
  sun.position.set(-5, 11, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 4;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 });
  scene.add(sun);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.38 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const chips: Chip[] = [];
  const counts = COLORS.map(() => 0);
  const total = columns.reduce((a, b) => a + b, 0);
  const span = (columns.length - 1) * 2.18;
  columns.forEach((height, column) => {
    for (let level = 0; level < height; level++) {
      const n = chips.length;
      const color = column === columns.length - 1 ? 0 : (column + Math.floor(level / 2)) % COLORS.length;
      const angle = random(n + 1) * Math.PI * 2;
      // Loose chips stay clear of the headline: the higher they float, the further right they start.
      const y = 0.6 + random(n + 80) * 8.6;
      const left = -3.6 + y * 0.8;
      chips.push({
        from: new THREE.Vector3(left + random(n + 40) * (7.5 - left), y, -4.5 + random(n + 120) * 7),
        to: new THREE.Vector3(
          column * 2.18 - span / 2 + (random(n + 7) - 0.5) * 0.07,
          HEIGHT / 2 + level * HEIGHT,
          (random(n + 9) - 0.5) * 0.07,
        ),
        spin: new THREE.Euler(random(n + 200) * 6.28, angle, random(n + 300) * 6.28),
        turn: angle,
        delay: ((level / 15) * 0.7 + (column / columns.length) * 0.3) * 0.5,
        color,
        index: counts[color]++,
      });
    }
  });

  const side = sideGeometry();
  const top = new THREE.CircleGeometry(RADIUS - 0.035, 48).rotateX(-Math.PI / 2).translate(0, HEIGHT / 2, 0);
  const bottom = new THREE.CircleGeometry(RADIUS - 0.035, 48).rotateX(Math.PI / 2).translate(0, -HEIGHT / 2, 0);
  const disposables: { dispose: () => void }[] = [side, top, bottom, floor.geometry, floor.material as THREE.Material];
  const groups = COLORS.map(([base, mark], i) => {
    const faceMap = faceTexture(base, mark);
    const sideMap = sideTexture(base, mark);
    const face = new THREE.MeshStandardMaterial({ map: faceMap, roughness: 0.42 });
    const edge = new THREE.MeshStandardMaterial({ map: sideMap, roughness: 0.42 });
    disposables.push(faceMap, sideMap, face, edge);
    return [
      new THREE.InstancedMesh(side, edge, counts[i]),
      new THREE.InstancedMesh(top, face, counts[i]),
      new THREE.InstancedMesh(bottom, face, counts[i]),
    ].map((mesh) => {
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      scene.add(mesh);
      return mesh;
    });
  });

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const position = new THREE.Vector3();
  const from = new THREE.Quaternion();
  const to = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const matrix = new THREE.Matrix4();
  const one = new THREE.Vector3(1, 1, 1);
  let aspect = 1;

  return {
    render(progress, time) {
      // Wide screens keep the chips on the right, beside the text; tall screens put them below it.
      const wide = aspect > 1;
      for (const chip of chips) {
        const raw = Math.min(1, Math.max(0, (progress - chip.delay) / 0.5));
        const t = raw * raw * (3 - 2 * raw);
        const free = 1 - t;
        position.lerpVectors(chip.from, chip.to, t);
        if (!wide) position.y -= chip.from.y * 0.45 * free;
        position.y += Math.sin(t * Math.PI) * 1.6 + Math.sin(time * 0.7 + chip.turn * 3) * 0.16 * free;
        euler.set(
          chip.spin.x + time * 0.16 * (chip.turn > 3 ? 1 : -1),
          chip.spin.y + time * 0.1,
          chip.spin.z + t * 2,
        );
        from.setFromEuler(euler);
        to.setFromEuler(euler.set(0, chip.turn, 0));
        from.slerp(to, t);
        matrix.compose(position, from, one);
        for (const mesh of groups[chip.color]) mesh.setMatrixAt(chip.index, matrix);
      }
      for (const meshes of groups) for (const mesh of meshes) mesh.instanceMatrix.needsUpdate = true;

      const distance = wide ? 21 : 17 / Math.max(0.42, aspect);
      const swing = (1 - progress) * 0.35;
      camera.position.set(Math.sin(swing - 0.32) * distance, 6.2 - progress * 1.4, Math.cos(swing - 0.32) * distance);
      camera.lookAt(wide ? 0 : 1.9, wide ? 2.9 : 6.6, 0);
      renderer.render(scene, camera);
    },
    resize(width, height) {
      aspect = width / height;
      camera.aspect = aspect;
      if (aspect > 1) camera.setViewOffset(width, height, -width * 0.2, 0, width, height);
      else camera.clearViewOffset();
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    },
    dispose() {
      for (const meshes of groups) for (const mesh of meshes) mesh.dispose();
      for (const item of disposables) item.dispose();
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
