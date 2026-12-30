'use client';

import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, type PointerEvent, useEffect, useRef, useState } from 'react';
import type { Review } from '@/site/ui/ReviewFan';
import { ReviewCard } from './ReviewCard';

gsap.registerPlugin(ScrollTrigger);

/** How far each card is turned, in the pile and later in the row. */
const PILE = [-7, 5, -2, 9, -11, 3];
const ROW = [-2, 1.5, -1, 2, -1.5, 1];
/** Speed of the row in pixels per second. */
const SPEED = 55;
/** The row is repeated so it never ends, also on very wide screens. */
const COPIES = 4;

/**
 * GSAP first puts the cards in the middle as a pile and lets them slide to their own place when the pile is in view.
 * After that the row keeps moving. It stops under the mouse, during a swipe and for keyboard users.
 */
export function ReviewStack({ items }: { items: Review[] }) {
  const count = items.length;
  const root = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLUListElement>(null);
  /** `x` is how far the row has moved, `pace` goes from 0 (still) to 1 (full speed). */
  const motion = useRef({ x: 0, pace: 0, running: false, held: false, dragFrom: null as number | null });
  // The copies are added in the browser, so search engines read every review once.
  const [copies, setCopies] = useState(1);
  useEffect(() => setCopies(COPIES), []);

  /** Puts the row at `x`. After two rounds it jumps back one round, which nobody can see. */
  const place = () => {
    const cards = row.current!.children as unknown as HTMLElement[];
    if (cards.length <= count) return;
    const round = cards[count].offsetLeft - cards[0].offsetLeft;
    const state = motion.current;
    if (state.x >= round * 2) state.x -= round;
    if (state.x < 0) state.x += round;
    gsap.set(row.current, { x: -state.x });
  };

  const setPace = () => {
    const state = motion.current;
    gsap.to(state, { pace: state.running && !state.held ? 1 : 0, duration: 0.5, ease: 'power2.out', overwrite: 'auto' });
  };
  const hold = (held: boolean) => {
    motion.current.held = held;
    setPace();
  };

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const list = row.current!;
        const cards = [...list.children].slice(0, count);
        const state = motion.current;
        let opened = false;

        const pile = () => {
          if (opened) return;
          gsap.set(cards, {
            x: (_, card: HTMLElement) => root.current!.clientWidth / 2 - card.offsetLeft - card.offsetWidth / 2,
            rotation: (i) => PILE[i % PILE.length],
          });
        };
        const open = () => {
          if (opened) return;
          opened = true;
          gsap.to(cards, {
            x: 0,
            rotation: (i) => ROW[i % ROW.length],
            duration: 1.3,
            ease: 'expo.inOut',
            stagger: 0.05,
            onComplete: () => {
              list.dataset.open = '';
              state.running = true;
              setPace();
            },
          });
        };
        pile();
        // A new screen size moves the middle, so the pile is placed again while it is still closed.
        ScrollTrigger.create({ trigger: root.current, start: 'center 70%', onRefresh: pile, onEnter: open });

        const tick = (_: number, delta: number) => {
          if (!state.pace) return;
          state.x += (SPEED * state.pace * Math.min(delta, 50)) / 1000;
          place();
        };
        // Only works while the reviews are on screen.
        ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom top', onToggle: ({ isActive }) => (isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)) });
        return () => gsap.ticker.remove(tick);
      });
    },
    { scope: root },
  );

  const step = (direction: 1 | -1) => {
    const [first, second] = row.current!.children as unknown as HTMLElement[];
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let last = 0;
    const way = { done: 0 };
    gsap.to(way, {
      done: direction * (second.offsetLeft - first.offsetLeft),
      duration: calm ? 0 : 0.7,
      ease: 'power3.out',
      onUpdate: () => {
        motion.current.x += way.done - last;
        last = way.done;
        place();
      },
    });
  };

  const drag = {
    onPointerDown: (event: PointerEvent) => {
      motion.current.dragFrom = event.clientX;
      event.currentTarget.setPointerCapture(event.pointerId);
      hold(true);
    },
    onPointerMove: (event: PointerEvent) => {
      const state = motion.current;
      if (state.dragFrom === null) return;
      state.x += state.dragFrom - event.clientX;
      state.dragFrom = event.clientX;
      place();
    },
    onPointerUp: (event: PointerEvent) => release(event),
    onPointerCancel: (event: PointerEvent) => release(event),
  };
  const release = (event: PointerEvent) => {
    motion.current.dragFrom = null;
    // The mouse is still over the cards after a drag; a finger is gone.
    if (event.pointerType !== 'mouse') hold(false);
  };

  return (
    <div
      ref={root}
      onPointerEnter={(event) => event.pointerType === 'mouse' && hold(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && hold(false)}
      onFocus={(event) => event.target.matches(':focus-visible') && hold(true)}
      onBlur={() => hold(false)}
    >
      <ul ref={row} {...drag} aria-label="Client reviews" className="group relative flex w-max cursor-grab touch-pan-y gap-5 px-5 py-14 select-none active:cursor-grabbing md:gap-8 md:px-12">
        {Array.from({ length: copies }, (_, copy) =>
          items.map((review, index) => {
            const turn = ROW[index % ROW.length];
            return (
              <li
                key={`${copy}-${index}`}
                aria-hidden={copy > 0 || undefined}
                className={`relative shrink-0 ${copy ? 'motion-safe:opacity-0 motion-safe:transition-opacity motion-safe:duration-300 motion-safe:group-data-open:opacity-100' : ''}`}
                style={{ zIndex: copy ? 0 : count - index, transform: copy ? `rotate(${turn}deg)` : undefined, '--straight': `${-turn}deg` } as CSSProperties}
              >
                <ReviewCard review={review} tone={index % 3} />
              </li>
            );
          }),
        )}
      </ul>
      <div className="flex justify-center gap-3">
        <Arrow label="Previous review" flip onClick={() => step(-1)} />
        <Arrow label="Next review" onClick={() => step(1)} />
      </div>
    </div>
  );
}

function Arrow({ label, flip, onClick }: { label: string; flip?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-14 cursor-pointer place-items-center rounded-full bg-white text-ink transition duration-300 hover:bg-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime active:scale-95"
    >
      <svg aria-hidden viewBox="0 0 24 24" className={`size-6 ${flip ? '-scale-x-100' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}
