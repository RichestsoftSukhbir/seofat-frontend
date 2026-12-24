'use client';

import { type RefObject, useEffect, useRef } from 'react';

const folder = '/assets/images/adult/';
/** The parts of the website, from back to front: place in percent, and how far they float in front of the page. */
const parts = [
  { box: 'inset-0', lift: 0, image: 'candle-dinner' },
  { box: 'left-[6%] top-[70%] h-[22%] w-[27%]', lift: 150, image: 'cocktail-cheers' },
  { box: 'left-[36.5%] top-[70%] h-[22%] w-[27%]', lift: 230, image: 'guitar-night' },
  { box: 'left-[67%] top-[70%] h-[22%] w-[27%]', lift: 310, image: 'canal-night' },
];

/** A website in its parts, floating above each other. The scroll puts them together and turns the page to the front. */
export function Layers({ at }: { at: RefObject<number> }) {
  const page = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const element = page.current!;
    let frame = 0;
    let shown = 0;
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      shown += (at.current - shown) * 0.12;
      const apart = 1 - Math.min(1, shown * 1.15);
      const sway = Math.sin(now / 1700);
      element.style.setProperty('--apart', String(apart));
      element.style.transform = `rotateX(${apart * (50 + sway * 2)}deg) rotateZ(${apart * (-34 + sway * 3)}deg)`;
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

  const part = 'absolute overflow-hidden shadow-[0_1.5rem_3rem_rgb(0_0_0/0.45)] will-change-transform [transform:translateZ(calc(var(--lift)*var(--apart)*0.055vw))]';
  const lift = (value: number) => ({ '--lift': value }) as React.CSSProperties;
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-[radial-gradient(60%_70%_at_74%_42%,#6d1645,#2a0d26_55%,#0e0711)] [perspective:110rem]">
      <div ref={page} style={{ '--apart': 1 } as React.CSSProperties} className="absolute top-[13%] left-[7%] aspect-[1.45] w-[86%] transform-3d [transform:rotateX(50deg)_rotateZ(-34deg)] lg:top-[24%] lg:left-[54%] lg:w-[min(42vw,82svh)]">
        {parts.map(({ box, lift: value, image }) => (
          <div key={image} className={`${part} rounded-xl lg:rounded-2xl ${box}`} style={lift(value)}>
            <img src={`${folder}${image}.avif`} alt="" className="size-full object-cover" />
          </div>
        ))}
        {/* The bar at the top, the headline and the button of the page */}
        <div className={`${part} inset-x-[3%] top-[5%] flex h-[9%] items-center gap-[4%] rounded-full bg-white/95 px-[4%]`} style={lift(260)}>
          <img src="/assets/images/seo-fat.svg" alt="" className="h-[62%] brightness-0" />
          <i className="ml-auto h-[16%] w-[9%] rounded-full bg-ink/70" />
          <i className="h-[16%] w-[9%] rounded-full bg-ink/70" />
          <i className="h-[16%] w-[9%] rounded-full bg-ink/70" />
        </div>
        <div className={`${part} top-[24%] left-[6%] grid h-[26%] w-[50%] content-center gap-[12%] rounded-xl bg-plum/85 px-[4%] lg:rounded-2xl`} style={lift(380)}>
          <i className="h-3 w-[92%] rounded-full bg-white lg:h-[1.5vw]" />
          <i className="h-3 w-[64%] rounded-full bg-rose lg:h-[1.5vw]" />
        </div>
        <div className={`${part} top-[54%] left-[6%] h-[10%] w-[21%] rounded-full bg-lime`} style={lift(480)} />
      </div>
    </div>
  );
}
