'use client';

import { type PointerEvent, useEffect, useRef, useState } from 'react';

export type Review = { quote: string; name: string; role: string; /** Shows the client's field, never a person. */ image?: string };

/** Place of a card in the fan by its distance from the middle. The rest wait behind the middle card. */
const places = [
  'z-30 bg-lime text-ink',
  'z-20 bg-white text-ink max-lg:[--x:9%] [--x:47%] [--y:5%] max-lg:[--y:2%] [--turn:7deg] max-lg:[--turn:5deg]',
  'z-10 bg-[#232938] text-white/45 max-lg:[--x:15%] [--x:78%] [--y:15%] max-lg:[--y:4%] [--turn:14deg] max-lg:[--turn:9deg]',
];
const waiting = 'z-0 bg-[#232938] text-white/45 opacity-0 [--y:12%]';

/**
 * Reviews as a hand of cards: the one in the middle is lime, its neighbors lean behind it. Arrows, a swipe or a click on a neighbor turn to the next;
 * without any of that it goes on by itself while it is on the screen. It opens when you arrive.
 */
export function ReviewFan({ items }: { items: Review[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [still, setStill] = useState(false);
  const [touched, setTouched] = useState(false);
  const swipe = useRef<number | null>(null);
  const count = items.length;

  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => {
      setSeen(entry.isIntersecting);
      if (entry.isIntersecting) setOpen(true);
    }, { threshold: 0.35 });
    watch.observe(root.current!);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || still || touched || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setActive((now) => (now + 1) % count), 4500);
    return () => clearInterval(timer);
  }, [seen, still, touched, count]);

  const go = (step: number) => {
    setTouched(true);
    setActive((now) => (now + step + count) % count);
  };
  const down = (event: PointerEvent) => (swipe.current = event.clientX);
  const up = (event: PointerEvent) => {
    const way = swipe.current === null ? 0 : event.clientX - swipe.current;
    swipe.current = null;
    if (Math.abs(way) > 40) go(way < 0 ? 1 : -1);
  };

  return (
    <div ref={root} onPointerEnter={(event) => event.pointerType === 'mouse' && setStill(true)} onPointerLeave={() => setStill(false)} onFocus={() => setStill(true)} onBlur={() => setStill(false)}>
      <ul onPointerDown={down} onPointerUp={up} onPointerCancel={() => (swipe.current = null)} className="relative mx-auto grid w-[min(76vw,26rem)] touch-pan-y select-none lg:w-[min(31rem,31vw)]">
        {items.map(({ quote, name, role, image }, index) => {
          // Shortest way around: -2, -1, 0, 1, 2 are visible.
          const off = ((index - active + count + Math.floor(count / 2)) % count) - Math.floor(count / 2);
          const far = Math.abs(off);
          return (
            <li
              key={`${name}${index}`}
              onClick={() => far === 1 && go(off)}
              style={{ transform: open ? `translate(calc(var(--x,0%) * ${Math.sign(off)}), var(--y,0%)) rotate(calc(var(--turn,0deg) * ${Math.sign(off)}))` : 'none' }}
              className={`col-start-1 row-start-1 flex min-h-[21rem] flex-col justify-between rounded-[1.5rem] p-6 transition-[transform,background-color,color,opacity] duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:min-h-[min(29rem,52svh)] lg:p-8 short:p-7 ${places[far] ?? waiting} ${far === 1 ? 'cursor-pointer' : ''}`}
            >
              {image && <img src={image} alt="" width={720} height={300} loading="lazy" decoding="async" draggable={false} className={`mb-5 aspect-[12/5] short:mb-4 short:aspect-[3/1] w-full rounded-xl object-cover transition-opacity duration-500 ${far > 1 ? 'opacity-30' : ''}`} />}
              <blockquote className="text-[1.25rem] leading-snug font-semibold lg:text-[min(1.65rem,1.6vw)] short:text-[min(1.4rem,1.55vw)]">{quote}</blockquote>
              <p className="mt-6">
                <strong className="block text-lead">{name}</strong>
                <span className="opacity-80">{role}</span>
              </p>
            </li>
          );
        })}
      </ul>
      <div className="mt-18 flex items-center justify-center gap-5 lg:mt-[min(5rem,10svh)]">
        <Arrow label="Previous review" flip onClick={() => go(-1)} />
        <span aria-hidden className="min-w-14 text-center font-semibold text-white tabular-nums">
          {active + 1} / {count}
        </span>
        <Arrow label="Next review" onClick={() => go(1)} />
      </div>
    </div>
  );
}

function Arrow({ label, flip, onClick }: { label: string; flip?: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="grid size-13 cursor-pointer place-items-center rounded-full border border-white/40 text-white transition duration-300 hover:border-lime hover:bg-lime hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime active:scale-95">
      <svg aria-hidden viewBox="0 0 24 24" className={`size-5 ${flip ? '-scale-x-100' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}
