'use client';

import { useRef, useState } from 'react';
import { Icon } from '@/site/ui/Icon';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import type { Of } from '../types';

const perPage = 11;

function Page({ links, number, side, hidden }: { links: Of<'book'>['links']; number: number; side: 'left' | 'right'; hidden: boolean }) {
  return (
    <div
      className={`w-full shrink-0 snap-center bg-[repeating-linear-gradient(#fffaf6_0_2.4rem,#ecd3d8_2.4rem_calc(2.4rem+1px))] px-5 pt-3 pb-9 text-ink max-lg:rounded-r-xl lg:absolute lg:inset-0 lg:px-9 lg:backface-hidden ${hidden ? 'lg:invisible lg:[transition:visibility_0s_0.9s]' : ''} ${side === 'left' ? 'lg:rounded-l-xl lg:[transform:rotateY(180deg)] lg:shadow-[inset_-2.5rem_0_2.5rem_-2rem_rgb(60_10_40/0.35)]' : 'lg:rounded-r-xl lg:shadow-[inset_2.5rem_0_2.5rem_-2rem_rgb(60_10_40/0.35)]'}`}
    >
      <ul>
        {links.map(([label, href]) => (
          <li key={href} className="h-[calc(2.4rem+1px)]">
            <a href={href} title={label} className="block truncate text-[0.9375rem] leading-[2.4rem] font-semibold transition-[color,translate] duration-200 hover:translate-x-1.5 hover:text-[#d81b60] lg:text-base lg:leading-[2.4rem]">
              {label}
            </a>
          </li>
        ))}
      </ul>
      <span aria-hidden className={`absolute bottom-1.5 text-sm font-semibold text-ink/60 max-lg:hidden ${side === 'left' ? 'left-9' : 'right-9'}`}>{number}</span>
    </div>
  );
}

/** The little black book: many links on a few pages. Computers: a book to leaf through. Phones: one page at a time, to swipe. */
export function Book({ title, text, links }: Of<'book'>) {
  const strip = useRef<HTMLDivElement>(null);
  const [turned, setTurned] = useState(1);
  const pages = Array.from({ length: Math.ceil(links.length / perPage) }, (_, page) => links.slice(page * perPage, (page + 1) * perPage));
  // A leaf has two sides: its front lies on the right, its back on the left once it is turned. The first front is the inside of the cover.
  const leaves = Array.from({ length: Math.floor(pages.length / 2) + 1 }, (_, leaf) => [leaf ? pages[leaf * 2 - 1] : undefined, pages[leaf * 2]]);

  const turn = (by: number) => {
    setTurned((now) => Math.min(leaves.length - (pages.length % 2 ? 0 : 1), Math.max(1, now + by)));
    strip.current?.scrollBy({ left: by * strip.current.clientWidth, behavior: 'smooth' });
  };
  const arrow = 'grid size-13 cursor-pointer place-items-center rounded-full bg-lime text-ink transition-[scale,opacity] duration-300 hover:scale-110 active:scale-95 lg:disabled:cursor-default lg:disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

  return (
    <section className="overflow-clip bg-[linear-gradient(var(--color-plum),#3a0f2c)] px-3 pt-16 pb-16 text-white md:px-12 lg:pt-24 lg:pb-20 short:pt-20">
      <div className="px-2 text-center md:px-0">
        <RevealHeadline size="heading" accent="text-rose" lines={[title]} className="text-balance" />
        <p className="mx-auto mt-3 max-w-[78ch] text-white/80">{text}</p>
      </div>
      <div className="mx-auto mt-7 max-w-[70rem] rounded-2xl bg-[linear-gradient(120deg,#0a060b,#2a222c_40%,#0a060b)] p-2.5 shadow-[0_2.5rem_5rem_rgb(0_0_0/0.55)] lg:mt-9 lg:p-4">
        <div ref={strip} className="relative flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto rounded-xl lg:h-[31rem] lg:overflow-visible lg:[perspective:120rem]">
          {leaves.map(([front, back], leaf) => {
            const over = leaf < turned;
            return (
              <div
                key={leaf}
                style={{ '--over': leaf, '--under': leaves.length - leaf } as React.CSSProperties}
                className={`contents lg:absolute lg:inset-y-0 lg:right-0 lg:block lg:w-1/2 lg:origin-left lg:[transition:transform_0.9s_cubic-bezier(0.6,0,0.4,1),z-index_0s_0.45s] lg:[transform-style:preserve-3d] motion-reduce:[transition:none] ${over ? 'lg:z-(--over) lg:[transform:rotateY(-180deg)]' : 'lg:z-(--under)'}`}
              >
                {front && <Page links={front} number={leaf * 2} side="right" hidden={leaf !== turned} />}
                {back && <Page links={back} number={leaf * 2 + 1} side="left" hidden={leaf !== turned - 1} />}
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-6 flex justify-center gap-4">
        <button type="button" aria-label="Previous page" disabled={turned <= 1} onClick={() => turn(-1)} className={arrow}>
          <Icon name="arrow-up-right-01" className="size-6 -rotate-135" />
        </button>
        <button type="button" aria-label="Next page" disabled={turned >= leaves.length - (pages.length % 2 ? 0 : 1)} onClick={() => turn(1)} className={arrow}>
          <Icon name="arrow-up-right-01" className="size-6 rotate-45" />
        </button>
      </div>
    </section>
  );
}
