import { createChipScene } from '../../src/old-design/category/scenes/chip-scene';

/** Casino banners: the hero scene, finished and mid-fall. */
export function chips(canvas: HTMLCanvasElement, columns: number[], progress: number, time: number) {
  const scene = createChipScene(canvas, columns);
  scene.resize(2400, 1700);
  scene.render(progress, time);
}
