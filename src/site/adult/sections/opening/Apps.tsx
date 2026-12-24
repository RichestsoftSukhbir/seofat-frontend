'use client';

import { type RefObject, useEffect, useRef } from 'react';

const folder = '/assets/images/adult/apps/';
const columns = 6;
const rows = 5;
const pictures = 15;

/** A wall of app tiles, tilted away from you. Its columns run past each other; the scroll turns the wall to the front. */
export function Apps({ at }: { at: RefObject<number> }) {
  const wall = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const element = wall.current!;
    let frame = 0;
    let shown = 0;
    const lines = [...element.children] as HTMLElement[];
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      shown += (at.current - shown) * 0.12;
      const turn = 1 - shown;
      element.style.transform = `rotateX(${turn * 34}deg) rotateZ(${turn * -16}deg) translateZ(${shown * 60}px)`;
      // Every column holds its tiles twice, so it can run on forever.
      lines.forEach((line, index) => (line.style.transform = `translateY(${(index % 2 ? -1 : 0) * 50 + (index % 2 ? 1 : -1) * (((now / 900 + shown * 40) * (1 + (index % 3) * 0.25)) % 50)}%)`));
    };
    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    view.observe(element.parentElement!);
    return () => {
      view.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [at]);

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#5a1240,#1b0c1c_60%,#0e0711)] [perspective:80rem]">
      <div ref={wall} className="absolute top-[-32%] left-[-22%] flex w-[144%] gap-[2vw] will-change-transform [transform:rotateX(34deg)_rotateZ(-16deg)] max-lg:left-[-60%] max-lg:w-[220%]">
        {Array.from({ length: columns }, (_, column) => (
          <div key={column} className="flex-1 will-change-transform">
            {Array.from({ length: rows * 2 }, (_, row) => {
              const picture = ((column * 4 + (row % rows) * 7) % pictures) + 1;
              return <img key={row} src={`${folder}tile-${picture}.avif`} alt="" width={320} height={320} decoding="async" className="mb-[2vw] block aspect-square w-full rounded-[24%] object-cover opacity-80 shadow-[0_1.5rem_3rem_rgb(0_0_0/0.5)]" />;
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
