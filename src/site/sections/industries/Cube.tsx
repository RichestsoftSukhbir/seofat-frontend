'use client';

import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { gsap } from 'gsap';
import { useRef } from 'react';


/** Where each photo sits on the cube, in the order of TURNS. */
const SIDES = ['', 'rotateX(90deg)', 'rotateY(90deg)', 'rotateY(90deg) rotateX(-90deg)', 'rotateY(180deg)', 'rotateY(270deg)'];

/** How the cube stands when side 1 to 6 faces the visitor: down, across, up, across, sideways. */
export const TURNS = [
  { x: 0, y: 0 },
  { x: -90, y: 0 },
  { x: 0, y: -90 },
  { x: 90, y: -90 },
  { x: 0, y: -180 },
  { x: 0, y: -270 },
];

/** Which way each photo looks when the cube is not turned: [right, down, towards the visitor]. */
const LOOKS = [
  [0, 0, 1],
  [0, -1, 0],
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, -1],
  [-1, 0, 0],
];

const turn = (a: number, b: number, degrees: number) => {
  const [sin, cos] = [Math.sin((degrees * Math.PI) / 180), Math.cos((degrees * Math.PI) / 180)];
  return [a * cos - b * sin, a * sin + b * cos];
};

/**
 * A cube of six photos. Industries.tsx turns [data-turn-x] and [data-turn-y] with the scroll;
 * here it can be grabbed and spun. It never moves with the mouse alone.
 */
export function Cube({ images }: { images: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useSectionMotion(
    (_, contextSafe) => {
      const lean = root.current!.querySelector('[data-lean]')!;
      const leanX = gsap.quickTo(lean, 'rotationX', { duration: 0.7, ease: 'power3' });
      const leanY = gsap.quickTo(lean, 'rotationY', { duration: 0.7, ease: 'power3' });

      // Darkens the sides that turn away, so the cube looks solid. Follows the scroll and the hand.
      const shades = gsap.utils.toArray<HTMLElement>('[data-shade]', root.current);
      const turnX = root.current!.querySelector('[data-turn-x]')!;
      const turnY = root.current!.querySelector('[data-turn-y]')!;
      let before = '';
      const shade = () => {
        const angles = [
          gsap.getProperty(turnY, 'rotationY'),
          gsap.getProperty(turnX, 'rotationX'),
          gsap.getProperty(lean, 'rotationX'),
          gsap.getProperty(lean, 'rotationY'),
        ].map(Number);
        const now = angles.map((angle) => angle.toFixed(1)).join();
        if (now === before) return;
        before = now;
        shades.forEach((element, index) => {
          let [right, down, front] = LOOKS[index];
          [front, right] = turn(front, right, angles[0]);
          [down, front] = turn(down, front, angles[1]);
          [down, front] = turn(down, front, angles[2]);
          [front, right] = turn(front, right, angles[3]);
          element.style.opacity = String(0.7 * (1 - Math.max(0, front)));
        });
      };
      gsap.ticker.add(shade);
      let grab: { id: number; x: number; y: number } | null = null;

      const down = contextSafe!((event: PointerEvent) => {
        grab = { id: event.pointerId, x: event.clientX, y: event.clientY };
        root.current!.setPointerCapture(event.pointerId);
      });
      const move = contextSafe!((event: PointerEvent) => {
        if (event.pointerId !== grab?.id) return;
        leanY((event.clientX - grab.x) * 0.5);
        leanX((grab.y - event.clientY) * 0.5);
      });
      const release = contextSafe!(() => {
        if (!grab) return;
        grab = null;
        leanX(0);
        leanY(0);
      });

      const cube = root.current!;
      cube.addEventListener('pointerdown', down);
      cube.addEventListener('pointermove', move);
      cube.addEventListener('lostpointercapture', release);
      return () => {
        gsap.ticker.remove(shade);
        cube.removeEventListener('pointerdown', down);
        cube.removeEventListener('pointermove', move);
        cube.removeEventListener('lostpointercapture', release);
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden className="size-(--cube) cursor-grab touch-pan-y select-none perspective-[calc(var(--cube)*3)] active:cursor-grabbing">
      <div data-lean className="size-full transform-3d">
        <div data-turn-x className="size-full transform-3d">
          <div data-turn-y className="relative size-full transform-3d">
            {images.map((image, index) => (
              <div key={image} className="absolute inset-0 backface-hidden" style={{ transform: `${SIDES[index]} translateZ(calc(var(--cube) / 2))` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt="" loading="lazy" decoding="async" draggable={false} className="size-full object-cover" />
                <span data-shade className="absolute inset-0 bg-ink opacity-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
