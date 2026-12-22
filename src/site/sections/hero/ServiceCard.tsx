'use client';

import { useInView, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from 'motion/react';
import * as m from 'motion/react-m';
import { type PointerEvent, useEffect, useRef, useState } from 'react';
import { Icon } from '@/site/ui/Icon';
import { ServicePicture, type ServicePictureName } from '@/site/ui/ServicePicture';

const colors = { white: 'bg-white', lime: 'bg-lime', coral: 'bg-coral', sun: 'bg-sun', sky: 'bg-sky' };
const soft = { stiffness: 260, damping: 20 };

export type ServiceCardData = {
  /** Two words or more: the first one is set big. */
  name: string;
  picture: ServicePictureName;
  big: number;
  href: string;
  color: keyof typeof colors;
  left: number;
  size: number;
  start: number;
  time: number;
  /** Rotation in degrees when it enters and when it leaves. */
  turn: [number, number];
  /** Sideways drift in pixels on the way up. */
  sway: number;
};

/**
 * A sheet of paper with a real service on it. It tilts toward the mouse, its picture plays, and it can be grabbed and thrown: it springs back to its path.
 * On touch screens the picture plays by itself and the card can be pulled sideways, so scrolling keeps working.
 */
export function ServiceCard({ card }: { card: ServiceCardData }) {
  const ref = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const still = useReducedMotion();
  const visible = useInView(ref, { amount: 0.8 });
  const [touch, setTouch] = useState(false);
  const [held, setHeld] = useState(false);
  useEffect(() => setTouch(matchMedia('(hover: none)').matches), []);

  const rotateX = useSpring(0, soft);
  const rotateY = useSpring(0, soft);
  const front = { x: useTransform(rotateY, (v) => v * 0.45), y: useTransform(rotateX, (v) => v * -0.45) };
  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (still || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - box.x) / box.width - 0.5) * 28);
    rotateX.set(((event.clientY - box.y) / box.height - 0.5) * -28);
  };
  const flatten = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  // Swings behind the hand while it is pulled.
  const x = useMotionValue(0);
  const swing = useSpring(useTransform(useVelocity(x), [-1800, 1800], [-22, 22]), { stiffness: 180, damping: 14 });

  const [first, ...rest] = card.name.split(' ');

  return (
    <m.div
      ref={ref}
      drag={touch ? 'x' : true}
      dragSnapToOrigin
      dragElastic={0.9}
      dragTransition={{ bounceStiffness: 170, bounceDamping: 13 }}
      onPointerDownCapture={() => (dragged.current = false)}
      onDragStart={() => {
        dragged.current = true;
        setHeld(true);
      }}
      onDragEnd={() => setHeld(false)}
      data-held={held || undefined}
      style={{ x, rotate: still ? 0 : swing }}
      className="cursor-grab active:cursor-grabbing"
    >
      <div data-card-turn>
        <m.a
          href={card.href}
          draggable={false}
          onClick={(event) => dragged.current && event.preventDefault()}
          initial="rest"
          animate={held ? ['active', 'lifted'] : touch && visible ? 'active' : 'rest'}
          whileHover={['active', 'lifted']}
          whileFocus={['active', 'lifted']}
          variants={{ rest: { scale: 1, y: 0 }, lifted: { scale: 1.07, y: -8 } }}
          onPointerMove={tilt}
          onPointerLeave={flatten}
          style={{ rotateX, rotateY, transformPerspective: 700 }}
          className="group relative flex aspect-[5/6] w-full cursor-[inherit] flex-col rounded-[calc(var(--card)*0.04)] p-[8.5%] text-ink shadow-[0_1.75rem_2.5rem_-1rem_rgb(0_0_0/0.5)] select-none [--fold:calc(var(--card)*0.15)] hover:[--fold:calc(var(--card)*0.2)]"
        >
          {/* The paper, with one corner folded over */}
          <span
            aria-hidden
            className={`absolute inset-0 rounded-[inherit] bg-linear-to-br from-white/35 via-transparent via-45% to-ink/15 [clip-path:polygon(0_0,calc(100%-var(--fold))_0,100%_var(--fold),100%_100%,0_100%)] ${colors[card.color]}`}
          />
          <span aria-hidden className="absolute top-0 right-0 size-(--fold) rounded-bl-[calc(var(--card)*0.035)] bg-linear-to-tr from-white from-10% to-[#c3c8d2] to-50% shadow-[-3px_4px_6px_rgb(0_0_0/0.22)] [clip-path:polygon(-20%_-20%,100%_100%,100%_120%,-20%_120%)]" />

          <ServicePicture name={card.picture} front={front} className="relative min-h-0 w-full flex-1" />
          <span className="relative mt-[7%] block font-display leading-[1.02] uppercase" style={{ fontSize: `calc(var(--card) * ${card.big})` }}>
            {first}
          </span>{' '}
          <span className="relative mt-[2%] flex items-center justify-between border-t-2 border-ink pt-[4%]">
            <span className="font-display text-[length:calc(var(--card)*0.1)] leading-none uppercase">{rest.join(' ')}</span>
            <Icon name="arrow-up-right-01" className="size-[calc(var(--card)*0.13)] transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </m.a>
      </div>
    </m.div>
  );
}
