'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Every motion gets the photo of the hero: its address, the color at its edge and the part that must stay visible on phones (0 left, 1 right). */
export type HeroMotion = { image: string; color: string; middle: number };

const scrub = (root: Element) => ({ trigger: root.closest('section'), start: 'top top', end: 'bottom bottom', scrub: 0.6 });

/** The motion of a hero as a timeline from 0 (top) to 1 (end of the hero). The words of the hero are gone at about 0.38. Not with reduced motion. */
export function useHeroMotion(build: (motion: gsap.core.Timeline, find: (name: string) => HTMLElement[]) => void) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const motion = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: scrub(root.current!) });
        build(motion, (name) => gsap.utils.toArray<HTMLElement>(`[data-${name}]`, root.current));
        motion.set({}, {}, 1);
      });
    },
    { scope: root },
  );
  return root;
}

/** The same for a canvas over the whole hero. `draw` gets the scroll (0 to 1) and the seconds; it only runs while the hero is on screen. */
export function useHeroCanvas(canvas: RefObject<HTMLCanvasElement | null>, make: (context: CanvasRenderingContext2D, width: number, height: number) => (scroll: number, time: number) => void) {
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const view = canvas.current!;
      const context = view.getContext('2d')!;
      let draw: ReturnType<typeof make>;
      const resize = () => {
        const sharp = Math.min(devicePixelRatio, 1.5);
        const [width, height] = [view.clientWidth, view.clientHeight];
        view.width = width * sharp;
        view.height = height * sharp;
        context.scale(sharp, sharp);
        draw = make(context, width, height);
      };
      resize();
      let scroll = 0;
      const frame = (time: number) => {
        // The trigger also covers the way out; the motion is over when the hero starts to leave.
        const whole = trigger.end - trigger.start;
        scroll += (Math.min(1, (trigger.progress * whole) / (whole - innerHeight)) - scroll) * 0.14;
        draw(scroll, time);
      };
      const trigger = ScrollTrigger.create({
        ...scrub(view),
        scrub: undefined,
        end: 'bottom top',
        onToggle: ({ isActive }) => (isActive ? gsap.ticker.add(frame) : gsap.ticker.remove(frame)),
      });
      gsap.ticker.add(frame);
      // The bar of a phone browser changes the height all the time: only a new width counts.
      let width = innerWidth;
      const watch = () => width !== innerWidth && ((width = innerWidth), resize());
      addEventListener('resize', watch);
      return () => {
        gsap.ticker.remove(frame);
        removeEventListener('resize', watch);
      };
    });
  });
}

/** The box of the photo: the whole screen, on phones the lower part. */
export const photoBox = 'absolute inset-x-0 bottom-0 h-[min(62%,calc(100svh-23rem))] [container-type:size] lg:h-full';
const photoPlace = (middle: number): CSSProperties => ({ position: 'absolute', top: 0, width: 'max(100cqw,150cqh)', aspectRatio: '3/2', left: `calc((100cqw - max(100cqw, 150cqh)) * ${middle})` });

/** Things that belong to a place in the photo. Left and top in % are those of the photo (1536 x 1024). `light`: everything in it is light that falls on the photo. */
export function OnPhoto({ middle, light, children }: { middle: number; light?: boolean; children: ReactNode }) {
  return (
    <div className={`${photoBox} ${light ? 'mix-blend-screen' : ''}`}>
      <div style={photoPlace(middle)}>{children}</div>
    </div>
  );
}

/** The photo of the hero once more, for motions that take it apart. As large as the hero (put it in a box that is). */
export function Photo({ image, middle, className = '' }: { image: string; middle: number; className?: string }) {
  return (
    <div className={`${photoBox} overflow-hidden max-lg:[mask-image:linear-gradient(transparent,#000_26%)] ${className}`}>
      <picture>
        <source media="(max-width: 767px)" srcSet={image.replace('.avif', '-small.avif')} />
        <img src={image} alt="" className="max-w-none" style={photoPlace(middle)} />
      </picture>
    </div>
  );
}

/** Draws lines (svg paths with pathLength 1) one after the other. */
export const drawn = { strokeDasharray: '1 1', strokeDashoffset: 1 };
