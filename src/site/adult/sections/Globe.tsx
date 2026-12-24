'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/site/ui/Icon';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Earth } from '../parts/Earth';
import type { Of } from '../types';

const perPage = 8;

/** The earth at night turns to the place of each guide. The list goes on by itself, one guide after the other, and waits while somebody points at it. */
export function Globe({ title, text, links }: Of<'globe'>) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const waits = useRef(false);
  const pages = Math.ceil(links.length / perPage);
  const page = Math.floor(active / perPage);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let seen = false;
    const view = new IntersectionObserver(([entry]) => (seen = entry.isIntersecting), { threshold: 0.3 });
    view.observe(root.current!);
    const timer = setInterval(() => {
      if (seen && !waits.current && !document.hidden) setActive((now) => (now + 1) % links.length);
    }, 3200);
    return () => {
      view.disconnect();
      clearInterval(timer);
    };
  }, [links.length]);

  const wait = (on: boolean) => () => void (waits.current = on);
  const arrow = 'grid size-13 cursor-pointer place-items-center rounded-full bg-white/10 transition-[background-color,color,scale] duration-300 hover:bg-lime hover:text-ink active:scale-95 focus-visible:outline-2 focus-visible:outline-white';

  return (
    <section ref={root} className="relative isolate overflow-clip bg-ink px-3 pt-16 pb-16 text-white md:px-12 lg:flex lg:min-h-svh lg:items-center lg:pt-28 lg:pb-14 short:pt-24 short:pb-8">
      <div className="lg:w-[48%]">
        <RevealHeadline size="heading" accent="text-rose" lines={[title]} className="px-2 text-balance md:px-0 max-lg:text-[clamp(2.75rem,11vw,5rem)] lg:text-[min(3.6vw,6.8svh)]" />
        <p className="mt-4 max-w-[60ch] px-2 text-white/80 md:px-0 lg:text-lead short:mt-3 short:text-base">{text}</p>
        <Earth place={links[active][2]} className="mx-auto mt-6 aspect-square w-[min(92vw,30rem)] lg:absolute lg:top-1/2 lg:right-[-3vw] lg:-z-10 lg:mt-0 lg:w-[min(54vw,104svh)] lg:-translate-y-[46%]" />
        <nav aria-label={title.replaceAll('*', '')} onPointerEnter={wait(true)} onPointerLeave={wait(false)} onFocus={wait(true)} onBlur={wait(false)} className="mt-4 lg:mt-7 short:mt-4">
          {Array.from({ length: pages }, (_, part) => (
            <ul key={part} hidden={part !== page} className="lg:min-h-[calc(var(--row)*8)] [--row:3rem] short:[--row:2.3rem]">
              {links.slice(part * perPage, (part + 1) * perPage).map(([label, href], index) => {
                const place = part * perPage + index;
                const on = place === active;
                return (
                  <li key={href} style={{ animationDelay: `${index * 45}ms` }} className="relative border-b border-white/12 motion-safe:animate-[line-in_0.6s_cubic-bezier(0.16,1,0.3,1)_backwards]">
                    <a href={href} onPointerEnter={() => setActive(place)} onFocus={() => setActive(place)} className="group flex h-(--row) items-center justify-between gap-4 px-2 lg:pl-0">
                      <span className={`truncate font-semibold short:text-base transition-[color,translate] duration-400 max-lg:text-base ${on ? 'translate-x-2 text-lime' : 'text-white/75'}`}>{label}</span>
                      <Icon name="arrow-up-right-01" className={`size-5 shrink-0 transition-[color,rotate,opacity] duration-400 group-hover:rotate-45 ${on ? 'text-lime' : 'opacity-40'}`} />
                    </a>
                    <span aria-hidden className={`absolute inset-x-0 -bottom-px h-px origin-left bg-lime transition-transform duration-600 ${on ? '' : 'scale-x-0'}`} />
                  </li>
                );
              })}
            </ul>
          ))}
          <div className="mt-5 flex items-center gap-3 px-2 md:px-0 short:mt-3">
            <button type="button" aria-label="Previous guides" onClick={() => setActive(((page + pages - 1) % pages) * perPage)} className={arrow}>
              <Icon name="arrow-up-right-01" className="size-6 -rotate-135" />
            </button>
            <button type="button" aria-label="Next guides" onClick={() => setActive(((page + 1) % pages) * perPage)} className={arrow}>
              <Icon name="arrow-up-right-01" className="size-6 rotate-45" />
            </button>
            <span aria-hidden className="ml-2 h-1 w-32 overflow-hidden rounded-full bg-white/12">
              <span className="block h-full origin-left rounded-full bg-lime transition-transform duration-500" style={{ transform: `scaleX(${(page + 1) / pages})` }} />
            </span>
          </div>
        </nav>
      </div>
    </section>
  );
}
