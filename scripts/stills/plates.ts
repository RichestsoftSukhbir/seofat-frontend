import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function face(base: string, mark: string) {
  const c = Object.assign(document.createElement('canvas'), { width: 1024, height: 1024 });
  const g = c.getContext('2d')!;
  g.fillStyle = base;
  g.fillRect(0, 0, 1024, 1024);
  g.translate(512, 512);
  g.fillStyle = mark;
  // Three slanted bars, after the SEOFAT logo, on opposite sides of the hole
  for (const turn of [0, Math.PI]) {
    g.save();
    g.rotate(turn);
    g.translate(0, -255);
    g.transform(1, 0, -0.45, 1, 0, 0);
    for (let i = 0; i < 3; i++) g.fillRect(-105 + i * 74, 70 - (i + 1) * 46, 54, (i + 1) * 46);
    g.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Homepage banner: weight plates, for "we add the weight". */
export function plates(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setSize(2400, 1700, false);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.6;
  const sun = new THREE.DirectionalLight('#fff4dc', 3);
  sun.position.set(-5, 11, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
  scene.add(sun);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.35 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const plate = (r: number, h: number, base: string, mark: string) => {
    const group = new THREE.Group();
    const b = 0.06;
    const rim = r * 0.84;
    const dip = h * 0.2;
    const hole = 0.24;
    const half = [
      [hole, h / 2 - dip],
      [rim - 0.04, h / 2 - dip],
      [rim, h / 2 - b * 0.3],
      [rim + b * 0.5, h / 2],
      [r - b, h / 2],
      [r - b * 0.3, h / 2 - b * 0.3],
      [r, h / 2 - b],
    ];
    const profile = [...half, ...half.map(([x, y]) => [x, -y]).reverse(), half[0]].map(([x, y]) => new THREE.Vector2(x, y));
    const body = new THREE.Mesh(
      new THREE.LatheGeometry(profile, 96),
      new THREE.MeshStandardMaterial({ color: base, roughness: 0.5, side: THREE.DoubleSide }),
    );
    group.add(body);
    for (const s of [1, -1]) {
      const disc = new THREE.Mesh(
        new THREE.RingGeometry(hole, rim - 0.05, 96),
        new THREE.MeshStandardMaterial({ map: face(base, mark), roughness: 0.5 }),
      );
      disc.rotation.x = (-s * Math.PI) / 2;
      disc.position.y = s * (h / 2 - dip + 0.004);
      group.add(disc);
    }
    group.traverse((o) => (o.castShadow = o.receiveShadow = true));
    scene.add(group);
    return group;
  };
  let y = 0;
  const lay = (r: number, h: number, base: string, mark: string, x: number, turn: number) => {
    const p = plate(r, h, base, mark);
    p.position.set(x, y + h / 2, 0);
    p.rotation.y = turn;
    y += h;
  };
  lay(2.3, 0.62, '#151923', '#b8fb3c', 0, 0.5);
  lay(2.3, 0.62, '#b8fb3c', '#151923', 0.08, 0.2);
  lay(1.95, 0.54, '#f6f8f1', '#151923', -0.05, 0.9);
  lay(1.6, 0.46, '#151923', '#b8fb3c', 0.05, 0.3);
  lay(1.15, 0.4, '#b8fb3c', '#151923', 0, 0.6);
  const lean = plate(2.3, 0.62, '#b8fb3c', '#151923');
  lean.rotation.set(Math.PI / 2 - 0.2, 0.25, -0.35);
  lean.position.set(3.55, 2.27, 0.9);

  const camera = new THREE.PerspectiveCamera(28, 2400 / 1700, 0.1, 100);
  camera.position.set(-2.4, 6.4, 17);
  camera.lookAt(1.4, 1.9, 0);
  renderer.render(scene, camera);
}
