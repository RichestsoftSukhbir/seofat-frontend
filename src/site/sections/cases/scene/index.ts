import { gsap } from 'gsap';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createCards, type RingCard } from './cards';
import { createDust } from './dust';
import { type Figure, figureMakers } from './figures';
import { pause } from '@/site/ui/pause';

/** Seconds for one full turn of the figure. */
const ROUND = 14;

export type RingScene = {
  /** Turns one figure into another. */
  show: (index: number) => void;
  /** Draws only while this is on. */
  run: (on: boolean) => void;
  /** For reduced motion: one new picture. */
  refresh: () => void;
  /** The card at this place of the window. */
  pick: (x: number, y: number) => number | null;
  stop: () => void;
};

type Options = { stopped: () => boolean; cards: RingCard[]; first: number; turn: () => number; fonts: { display: string; text: string } };

/** The hall of fame as one 3D room: bent cards on a ring, and in the middle a figure that dissolves into the next one. */
export async function createRing(canvas: HTMLCanvasElement, { cards: list, first, turn, fonts, stopped: given }: Options): Promise<RingScene | null> {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 47.99rem)').matches;
  /** A wide ring for wide screens, a narrow one for phones. */
  const radius = small ? 2.95 : 4.1;
  /** On wide screens the camera stands far back, so the side cards turn towards the viewer. */
  const view = small ? { fov: 28, tall: 5.3, up: 0.16, look: 0.02 } : { fov: 17, tall: 5.55, up: 0.17, look: -0.2 };
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.debug.checkShaderErrors = process.env.NODE_ENV === 'development';
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.9;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(view.fov, 1, 0.5, 60);
  await pause();
  const studio = new THREE.PMREMGenerator(renderer);
  const light = studio.fromScene(new RoomEnvironment(), 0.03);
  scene.environment = light.texture;
  scene.environmentIntensity = 0.5;
  const key = new THREE.DirectionalLight('#fff3e0', 1.9);
  key.position.set(-3, 5, 6);
  const rim = new THREE.DirectionalLight('#9db8ff', 0.9);
  rim.position.set(4, 2, -5);
  scene.add(key, rim);

  await pause();
  const cards = createCards(list, radius, fonts);
  const figures: Figure[] = [];
  for (const make of figureMakers) {
    await pause();
    figures.push(make(fonts.display));
  }
  const middle = new THREE.Group();
  middle.position.y = 0.72;
  middle.scale.setScalar(1.12);
  const dust = await createDust(figures.map(({ group }) => group), small ? 2600 : 5200);
  middle.add(dust.mesh, ...figures.map(({ group }) => group));
  figures.forEach(({ group, gone }, index) => {
    group.visible = index === first;
    gone.value = index === first ? 0 : 1;
  });
  scene.add(cards.group, middle);
  // The graphics card prepares its programs in the background.
  await renderer.compileAsync(scene, camera);
  await pause();
  if (given()) {
    renderer.dispose();
    return null;
  }

  const homes = figures.map(({ float }) => float.map((part) => part.position.y));
  let [shown, wanted, changing, running, stopped, lean, last] = [first, first, false, false, false, 0, turn()];
  let clock = 0;

  const draw = () => {
    const now = turn();
    cards.turn(now);
    // The figure is pulled along by a fast ring for a moment.
    lean += (gsap.utils.clamp(-0.5, 0.5, (now - last) * 6) - lean) * 0.08;
    last = now;
    middle.rotation.y = still ? -0.35 : (clock / ROUND) * Math.PI * 2 - lean;
    figures.forEach(({ float, group }, index) => {
      if (group.visible) float.forEach((part, i) => (part.position.y = homes[index][i] + Math.sin(clock * 1.3 + i * 2.1) * 0.05));
    });
    renderer.render(scene, camera);
  };
  const tick = (_: number, delta: number) => {
    clock += Math.min(delta, 50) / 1000;
    draw();
  };
  /** Without motion one picture is enough. It is drawn when the browser is ready to show it. */
  const refresh = () => {
    if (!running || still) requestAnimationFrame(() => requestAnimationFrame(() => stopped || draw()));
  };

  const change = () => {
    if (changing || shown === wanted || stopped) return;
    const [old, next] = [figures[shown], figures[wanted]];
    dust.between(shown, wanted);
    shown = wanted;
    next.group.visible = true;
    if (still) {
      old.group.visible = false;
      next.gone.value = 0;
      return refresh();
    }
    changing = true;
    dust.mesh.visible = true;
    gsap
      .timeline({
        onComplete: () => {
          changing = false;
          old.group.visible = dust.mesh.visible = false;
          // Chosen while the grains were still flying.
          change();
        },
      })
      .fromTo(old.gone, { value: 0 }, { value: 1, duration: 0.75, ease: 'none' }, 0)
      .fromTo(dust.change, { value: 0 }, { value: 1, duration: 1.7, ease: 'none' }, 0)
      .fromTo(next.gone, { value: 1 }, { value: 0, duration: 0.8, ease: 'none' }, 1);
  };

  const resize = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // The whole ring always fits: by its height on wide screens, by its width on phones.
    const tall = Math.max(view.tall, (radius * 2.12) / camera.aspect);
    const away = tall / 2 / Math.tan((view.fov * Math.PI) / 360) + radius * 0.35;
    camera.position.set(0, view.look + away * view.up, away);
    camera.lookAt(0, view.look, 0);
    camera.updateProjectionMatrix();
    draw();
  });
  resize.observe(canvas);

  cards.load(
    renderer,
    small ? 720 : 1120,
    (ready) => {
      if (still) {
        ready.value = 1;
        refresh();
      } else gsap.to(ready, { value: 1, duration: 0.5 });
    },
    () => stopped,
  );

  const ray = new THREE.Raycaster();
  return {
    show(index) {
      wanted = index;
      change();
    },
    run(on) {
      if (on === running) return;
      running = on;
      if (still) return void (on && refresh());
      if (on) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
    },
    refresh,
    pick(x, y) {
      const box = canvas.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((x - box.left) / box.width) * 2 - 1, 1 - ((y - box.top) / box.height) * 2), camera);
      return cards.pick(ray.ray);
    },
    stop() {
      stopped = true;
      gsap.ticker.remove(tick);
      resize.disconnect();
      cards.dispose();
      dust.dispose();
      figures.forEach(({ group, gone }) => {
        gsap.killTweensOf(gone);
        group.traverse((part) => {
          if (!(part instanceof THREE.Mesh)) return;
          part.geometry.dispose();
          (part.material as THREE.MeshStandardMaterial).map?.dispose();
          (part.material as THREE.Material).dispose();
        });
      });
      gsap.killTweensOf(dust.change);
      light.dispose();
      studio.dispose();
      renderer.dispose();
    },
  };
}
