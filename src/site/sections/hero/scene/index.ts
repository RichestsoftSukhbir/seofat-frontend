import * as THREE from 'three';
import { createMan, PHOTO, PUPIL } from './man';
import { createStorm, DISTANCE, FOV } from './storm';

export type HeroScene = {
  /** progress: hero scroll, 0 to 1. flight: way into the eye, 0 to 1. picture: where the photo is on the canvas, in CSS pixels. */
  render: (state: { progress: number; flight: number; time: number; picture: DOMRect; zoom: number; pointer: { x: number; y: number; moved: number } }) => void;
  resize: (width: number, height: number) => void;
  /** Fewer cards and fewer pixels, for devices that can't keep up. */
  lighten: () => void;
  dispose: () => void;
};

/** Everything that moves in the hero, drawn on one canvas: the man (man.ts) and the paper cards (storm.ts). */
export async function createHeroScene(canvas: HTMLCanvasElement, small: boolean): Promise<HeroScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true, powerPreference: 'high-performance' });
  let ratio = Math.min(devicePixelRatio, 1.5);
  renderer.setPixelRatio(ratio);
  // Asking for shader errors makes the page wait for the graphics card.
  renderer.debug.checkShaderErrors = process.env.NODE_ENV === 'development';
  const man = await createMan(small);
  const storm = await createStorm(small ? 70 : 105, man.mask);
  const scene = new THREE.Scene();
  scene.add(man.mesh, storm.mesh);
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60);
  camera.position.z = DISTANCE;
  let width = 1;
  let height = 1;

  // The heavy work happens before the first frame, in small steps: the graphics card builds the shaders on its own time, then one picture per frame goes over.
  await renderer.compileAsync(scene, camera);
  for (const texture of [...man.textures, storm.sheet]) {
    await new Promise(requestAnimationFrame);
    renderer.initTexture(texture);
  }

  return {
    render({ progress, flight, time, picture, zoom, pointer }) {
      const scale = picture.width / PHOTO.width;
      const eye = { x: picture.left + PUPIL.x * scale, y: picture.top + PUPIL.y * scale };
      const sway = man.update({ eye, scale, zoom, flight, progress, pointer, width, height, time, ratio });
      const body = new DOMRect(picture.x + sway.x * scale, picture.y + sway.y * scale, picture.width, picture.height);
      storm.update({ progress, time, picture: body, lean: (pointer.x / width) * 2 - 1, width, height, ratio });
      renderer.render(scene, camera);
    },
    resize(w, h) {
      width = w;
      height = h;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    },
    lighten() {
      ratio = Math.min(ratio, 1) * 0.8;
      renderer.setPixelRatio(ratio);
      storm.lighten();
    },
    dispose() {
      man.dispose();
      storm.dispose();
      renderer.dispose();
    },
  };
}
