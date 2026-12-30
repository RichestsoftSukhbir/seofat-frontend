import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { pause } from '@/site/ui/pause';
import { suits } from '../../parts/suits';

const R = 0.5;
const H = 0.13;
const SPOTS = 8;
/** Chips in each stack: the first search result has the tallest one. */
const STACKS = [12, 10, 9, 8, 7, 6, 5, 4, 3, 2];

const { clamp, lerp } = THREE.MathUtils;
const part = (value: number, from: number, to: number) => clamp((value - from) / (to - from), 0, 1);
const soft = (t: number) => t * t * (3 - 2 * t);
const drop = (t: number) => 1 - (1 - t) ** 3;

/** The same "random" numbers on every visit, so the poster picture fits the first frame. */
const dice = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const drawing = (size: [number, number], draw: (pen: CanvasRenderingContext2D) => void) => {
  const canvas = Object.assign(document.createElement('canvas'), { width: size[0], height: size[1] });
  draw(canvas.getContext('2d')!);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
};

type Look = { color: string; light: string; suit?: string; font: string };

/** Edge and face of one kind of chip. */
function chipMaterials({ color, light, suit, font }: Look) {
  const side = drawing([512, 8], (pen) => {
    pen.fillStyle = color;
    pen.fillRect(0, 0, 512, 8);
    pen.fillStyle = light;
    for (let i = 0; i <= SPOTS; i++) pen.fillRect((i / SPOTS) * 512 - 14, 0, 28, 8);
  });
  const face = drawing([256, 256], (pen) => {
    const ring = (radius: number, width: number, style: string) => {
      pen.beginPath();
      pen.arc(0, 0, radius, 0, 7);
      pen.lineWidth = width;
      pen.strokeStyle = style;
      pen.stroke();
    };
    pen.fillStyle = color;
    pen.fillRect(0, 0, 256, 256);
    pen.translate(128, 128);
    for (let i = 0; i < SPOTS; i++) {
      const middle = (i / SPOTS) * Math.PI * 2;
      pen.beginPath();
      pen.arc(0, 0, 112, middle - 0.18, middle + 0.18);
      pen.lineWidth = 32;
      pen.strokeStyle = light;
      pen.stroke();
    }
    pen.setLineDash([7, 6]);
    ring(82, 4, light);
    pen.setLineDash([]);
    pen.beginPath();
    pen.arc(0, 0, 70, 0, 7);
    pen.fillStyle = light;
    pen.fill();
    pen.fillStyle = color;
    if (suit) {
      pen.scale(3.6, 3.6);
      pen.translate(-12, -12);
      pen.fill(new Path2D(suit));
    } else {
      pen.textAlign = 'center';
      pen.font = `56px ${font}`;
      pen.fillText('SEO', 0, -3);
      pen.fillText('FAT', 0, 53);
    }
  });
  const look = { roughness: 0.34, metalness: 0 };
  return [new THREE.MeshStandardMaterial({ map: side, ...look }), new THREE.MeshStandardMaterial({ map: face, ...look })];
}

/** Body with round edges (material 0) and both faces (material 1) in one geometry, so many chips are drawn at once. */
function chipGeometry(rounds: number) {
  const [h, soften] = [H / 2, 0.028];
  const outline: THREE.Vector2[] = [];
  for (let i = 0; i <= 4; i++) outline.push(new THREE.Vector2(R - soften + Math.sin((i / 8) * Math.PI) * soften, -h + soften - Math.cos((i / 8) * Math.PI) * soften));
  for (let i = 4; i >= 0; i--) outline.push(new THREE.Vector2(R - soften + Math.sin((i / 8) * Math.PI) * soften, h - soften + Math.cos((i / 8) * Math.PI) * soften));
  const parts = [
    new THREE.LatheGeometry(outline, rounds),
    new THREE.CircleGeometry(R - soften * 0.7, rounds).rotateX(-Math.PI / 2).translate(0, h, 0),
    new THREE.CircleGeometry(R - soften * 0.7, rounds).rotateX(Math.PI / 2).translate(0, -h, 0),
  ];
  const whole = new THREE.BufferGeometry();
  for (const name of ['position', 'normal', 'uv']) {
    const all = parts.flatMap((piece) => [...piece.attributes[name].array]);
    whole.setAttribute(name, new THREE.Float32BufferAttribute(all, name === 'uv' ? 2 : 3));
  }
  let start = 0;
  const index = parts.flatMap((piece) => {
    const from = start;
    start += piece.attributes.position.count;
    return [...piece.index!.array].map((at) => at + from);
  });
  whole.setIndex(index);
  const edge = parts[0].index!.count;
  whole.addGroup(0, edge, 0);
  whole.addGroup(edge, index.length - edge, 1);
  return whole;
}

type Spot = { at: THREE.Vector3; turn: THREE.Quaternion };
type Moving = { mesh: THREE.InstancedMesh; index: number; air: Spot; table: Spot; stack?: Spot; fall: number; gather: number; sway: number };

export type SeatsScene = {
  render: (progress: number, time: number, pointer: { x: number; y: number }) => void;
  resize: (width: number, height: number) => void;
  /** Less work per frame, for slow devices. */
  lighten: () => void;
  dispose: () => void;
};

/**
 * One table, three moments (progress 0 to 1): chips hang in the air, they fall and lie around,
 * then they gather in ten stacks and the lime chip jumps from the lowest to the tallest.
 */
export async function createSeats(canvas: HTMLCanvasElement, font: string, small: boolean): Promise<SeatsScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = process.env.NODE_ENV === 'development';
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0b1119');
  scene.fog = new THREE.Fog('#0b1119', small ? 17 : 15, small ? 34 : 30);
  await pause();
  const studio = new THREE.PMREMGenerator(renderer);
  scene.environment = studio.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.42;
  studio.dispose();
  const lamp = new THREE.SpotLight('#fff0d6', 620, 40, 0.62, 0.75, 1.9);
  lamp.position.set(-2, 14, 5);
  lamp.castShadow = true;
  lamp.shadow.mapSize.setScalar(small ? 1024 : 2048);
  lamp.shadow.camera.near = 5;
  lamp.shadow.camera.far = 24;
  lamp.shadow.bias = -0.0006;
  lamp.shadow.radius = 5;
  scene.add(lamp, lamp.target);

  /** Place of a stack on the table. Wide screens: a gentle arc. Phones: a path that goes away from the viewer. */
  const seat = (index: number) =>
    small ? new THREE.Vector3((index % 2 ? 1 : -1) * (0.78 - (9 - index) * 0.01), 0, 2.6 - (9 - index) * 0.86) : new THREE.Vector3((index - 4.5) * 1.28, 0, -0.7 + ((index - 4.5) / 4.5) ** 2 * 1.3);

  await pause();
  // The felt, with a number in front of every seat.
  const cloth = drawing([1024, 1024], (pen) => {
    pen.fillStyle = '#0d4634';
    pen.fillRect(0, 0, 1024, 1024);
    const random = dice(7);
    for (let i = 0; i < (small ? 9000 : 26000); i++) {
      pen.fillStyle = random() > 0.5 ? 'rgb(255 255 255 / 0.035)' : 'rgb(0 0 0 / 0.06)';
      pen.fillRect(random() * 1024, random() * 1024, 1.6, 1.6);
    }
  });
  cloth.wrapS = cloth.wrapT = THREE.RepeatWrapping;
  cloth.repeat.setScalar(9);
  const table = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: cloth, roughness: 1, envMapIntensity: 0.35 }));
  table.receiveShadow = true;
  scene.add(table);
  await pause();
  const marks = STACKS.map((_, index) => {
    const material = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      map: drawing([128, 128], (pen) => {
        pen.fillStyle = '#f6f0e2';
        pen.textAlign = 'center';
        pen.font = `92px ${font}`;
        pen.fillText(String(index + 1), 64, 98);
      }),
    });
    const mark = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62).rotateX(-Math.PI / 2), material);
    mark.position.copy(seat(index)).add(small ? new THREE.Vector3(index % 2 ? 0.95 : -0.95, 0.012, 0.05) : new THREE.Vector3(0, 0.012, 1.02));
    scene.add(mark);
    return material;
  });

  await pause();
  const geometry = chipGeometry(small ? 32 : 48);
  const looks: Look[] = [
    { color: '#c4102b', light: '#f6f0e2', suit: suits.heart, font },
    { color: '#14171f', light: '#f6f0e2', suit: suits.spade, font },
    { color: '#efe7d4', light: '#c4102b', suit: suits.diamond, font },
    { color: '#23304a', light: '#f6f0e2', suit: suits.club, font },
  ];
  const loose = small ? 14 : 40;
  const total = STACKS.reduce((sum, count) => sum + count, 0) + loose;
  const random = dice(20);
  const kindOf = Array.from({ length: total }, (_, i) => (i * 7 + Math.floor(random() * 2)) % looks.length);
  const meshes = looks.map((look, kind) => {
    const mesh = new THREE.InstancedMesh(geometry, chipMaterials(look), kindOf.filter((value) => value === kind).length);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  });
  await pause();
  const flat = (y: number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(0, y, 0));
  const wild = () => new THREE.Quaternion().setFromEuler(new THREE.Euler(random() * 6.3, random() * 6.3, random() * 6.3));

  /** Where the lime chip waits before it climbs. */
  const before = small ? new THREE.Vector3(0.1, H / 2, 4.1) : new THREE.Vector3(5.4, H / 2, 3.3);
  const counts = looks.map(() => 0);
  let [stack, level] = [0, 0];
  const chips: Moving[] = kindOf.map((kind, i) => {
    const wide = small ? 3.1 : 8.5;
    // In the air they leave the left side free for the headline (phones: the lower part).
    const depth = lerp(-6, small ? 3 : 4.5, random());
    const height = small ? lerp(4.6, 11, random()) : lerp(0.9, 8.4, random());
    // Things far away look closer to the middle, so there the free side is wider.
    const x = small ? (random() - 0.5) * wide * 1.7 : height > 7 ? lerp(-9, 9.5, random()) : lerp(2.9 - depth * 0.17, 10.5, random());
    const air: Spot = { at: new THREE.Vector3(x, height, depth), turn: wild() };
    const table: Spot = { at: new THREE.Vector3((random() - 0.5) * wide * 2, H / 2 + random() * 0.015, lerp(small ? -4 : -2.6, small ? 4.5 : 4.2, random())), turn: flat(random() * 6) };
    // Nothing may cover the lime chip.
    const gap = table.at.clone().sub(before).setY(0);
    if (gap.length() < 1.3) table.at.add(gap.setLength(1.3 - gap.length() + 0.1));
    const chip: Moving = { mesh: meshes[kind], index: counts[kind]++, air, table, fall: random() * 0.13, gather: 0, sway: random() * 6 };
    if (i < total - loose) {
      const base = seat(stack);
      chip.stack = { at: base.clone().add(new THREE.Vector3((random() - 0.5) * 0.07, H / 2 + level * H, (random() - 0.5) * 0.07)), turn: flat(random() * 6) };
      chip.gather = level * 0.011 + (9 - stack) * 0.004;
      if (++level === STACKS[stack]) [stack, level] = [stack + 1, 0];
    } else if (Math.abs(table.at.x) < (small ? 2.1 : 7.4) && table.at.z > -3.4) {
      // Chips that stay loose lie behind the stacks.
      table.at.z = -3.6 - random() * 3.4;
      if (small) table.at.x = (random() < 0.5 ? -1 : 1) * (2.2 + random() * 1.6);
    }
    return chip;
  });

  // The lime chip: our visitor's website.
  const hero = new THREE.Mesh(geometry, chipMaterials({ color: '#b8fb3c', light: '#151923', font }));
  hero.castShadow = true;
  scene.add(hero);
  const top = (index: number) => seat(index).setY(STACKS[index] * H + H / 2);
  const start = { at: small ? new THREE.Vector3(0.25, 5.9, 3.2) : new THREE.Vector3(3.3, 3.55, 5.2), turn: new THREE.Quaternion().setFromEuler(new THREE.Euler(1.02, 0.25, -0.32)) };

  const camera = new THREE.PerspectiveCamera(small ? 42 : 30, 1, 0.5, 60);
  /** Camera places: chips in the air, table from above, ten stacks. */
  const views = small
    ? [
        { at: new THREE.Vector3(0, 5.2, 14), to: new THREE.Vector3(0, 4.3, 0) },
        { at: new THREE.Vector3(0, 11.5, 9.5), to: new THREE.Vector3(0, 0.2, 0.6) },
        { at: new THREE.Vector3(0, 7.2, 11.2), to: new THREE.Vector3(0, 0.1, 0.4) },
      ]
    : [
        { at: new THREE.Vector3(0, 4.4, 17), to: new THREE.Vector3(0, 3.2, 0) },
        { at: new THREE.Vector3(0, 13, 11), to: new THREE.Vector3(0, 0, 0.6) },
        { at: new THREE.Vector3(0, 5.6, 16.4), to: new THREE.Vector3(0, 1.75, 0) },
      ];

  const [position, matrix, one, look, spin, eye] = [new THREE.Vector3(), new THREE.Matrix4(), new THREE.Vector3(1, 1, 1), new THREE.Vector3(), new THREE.Quaternion(), new THREE.Vector3()];
  const turnAxis = new THREE.Vector3(0.4, 1, 0.2).normalize();
  const flip = new THREE.Quaternion();
  const sideways = new THREE.Vector3(0, 0, 1);
  const lean = { x: 0, y: 0 };
  let ratio = Math.min(devicePixelRatio, small ? 1.75 : 1.5);

  const render: SeatsScene['render'] = (progress, time, pointer) => {
    const above = soft(part(progress, 0.06, 0.36));
    const low = soft(part(progress, 0.42, 0.68));
    eye.lerpVectors(views[0].at, views[1].at, above).lerp(views[2].at, low);
    look.lerpVectors(views[0].to, views[1].to, above).lerp(views[2].to, low);
    lean.x += (pointer.x - lean.x) * 0.05;
    lean.y += (pointer.y - lean.y) * 0.05;
    camera.position.copy(eye).add(position.set(lean.x * 0.7, -lean.y * 0.4, 0));
    camera.lookAt(look);
    // Moves the picture down, to leave the top of the screen to the text.
    const free = small ? 0.17 * above + 0.12 * low : 0.1 * above - 0.03 * low;
    camera.setViewOffset(camera.aspect, 1, 0, -free, camera.aspect, 1);

    for (const chip of chips) {
      const fall = part(progress, 0.05 + chip.fall, 0.23 + chip.fall);
      const hang = 1 - fall;
      position.copy(chip.air.at);
      position.y += Math.sin(time * 0.7 + chip.sway) * 0.16;
      position.lerp(chip.table.at, soft(fall));
      if (fall < 1) position.y = lerp(chip.air.at.y + Math.sin(time * 0.7 + chip.sway) * 0.16, chip.table.at.y, fall * fall);
      spin.setFromAxisAngle(turnAxis, (time * 0.25 + chip.sway + fall * 5) * (hang > 0 ? 1 : 0)).premultiply(chip.air.turn);
      spin.slerp(chip.table.turn, part(fall, 0.55, 1));
      if (chip.stack) {
        const gather = part(progress, 0.42 + chip.gather, 0.54 + chip.gather);
        if (gather > 0) {
          position.lerpVectors(chip.table.at, chip.stack.at, soft(gather));
          position.y += Math.sin(gather * Math.PI) * (0.7 + chip.gather * 9);
          spin.slerp(chip.stack.turn, gather);
        }
      }
      chip.mesh.setMatrixAt(chip.index, matrix.compose(position, spin, one));
    }
    meshes.forEach((mesh) => (mesh.instanceMatrix.needsUpdate = true));
    marks.forEach((mark, index) => (mark.opacity = 0.75 * part(progress, 0.6 + (9 - index) * 0.006, 0.66 + (9 - index) * 0.006)));

    // Down to the table, then ten jumps.
    const down = part(progress, 0.08, 0.34);
    const climb = part(progress, 0.68, 0.95) * 10;
    const step = Math.min(9, Math.floor(climb));
    const hop = climb >= 10 ? 1 : climb - step;
    if (climb === 0) {
      hero.position.lerpVectors(start.at, before, soft(down));
      hero.position.y = lerp(start.at.y + Math.sin(time * 0.9) * 0.12, before.y, drop(down) * down);
      hero.quaternion.copy(start.turn).slerp(flat(0.3), part(down, 0.5, 1));
      if (down < 1) hero.quaternion.premultiply(spin.setFromAxisAngle(sideways, Math.sin(time * 0.6) * 0.12 * (1 - down)));
    } else {
      const from = step === 0 ? before : top(10 - step);
      const to = top(9 - step);
      hero.position.lerpVectors(from, to, soft(hop));
      hero.position.y = lerp(from.y, to.y, soft(hop)) + Math.sin(hop * Math.PI) * 0.85;
      hero.quaternion.copy(flat(0.3)).premultiply(flip.setFromAxisAngle(sideways, soft(hop) * Math.PI * 2));
    }
    const near = small ? 1.25 : 1.55;
    hero.scale.setScalar(lerp(near, 1.04, soft(down)));
    renderer.render(scene, camera);
  };

  const resize: SeatsScene['resize'] = (width, height) => {
    camera.clearViewOffset();
    camera.aspect = width / height;
    // Low or narrow windows: step back so all ten seats stay in the picture.
    camera.fov = small ? 42 * clamp(0.52 / camera.aspect, 1, 1.25) : 30 * clamp(1.75 / camera.aspect, 0.92, 1.5);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
  };
  resize(canvas.clientWidth, canvas.clientHeight);
  // The graphics card prepares its programs and pictures step by step, so nothing stops while the page is scrolled.
  await renderer.compileAsync(scene, camera);
  for (const mesh of [table, ...meshes, hero]) {
    await pause();
    [mesh.material].flat().forEach((material) => material.map && renderer.initTexture(material.map));
  }
  await pause();

  return {
    render,
    resize,
    lighten: () => {
      ratio = 1;
      lamp.shadow.mapSize.setScalar(512);
      lamp.shadow.map?.dispose();
      lamp.shadow.map = null;
      resize(canvas.clientWidth, canvas.clientHeight);
    },
    dispose: () => {
      scene.traverse((thing) => {
        if (!(thing instanceof THREE.Mesh)) return;
        thing.geometry.dispose();
        [thing.material].flat().forEach((material: THREE.MeshStandardMaterial) => {
          material.map?.dispose();
          material.dispose();
        });
      });
      renderer.dispose();
    },
  };
}
