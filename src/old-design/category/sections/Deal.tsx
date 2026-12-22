'use client';

import { type ReactNode, useRef } from 'react';
import { FatHeading } from '../../FatHeading';
import { segment, useProgress } from '../../useProgress';
import type { Item, Lines } from '../types';
import { wrap } from '../wrap';

const PINNED = '(min-width: 1024px) and (min-height: 700px)';

/** Cards are dealt from one deck to their places while the section is held on screen. */
export function Deal({ title, text, cards }: { title: Lines; text: string; cards: (Item & { icon: ReactNode })[] }) {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useProgress(
    root,
    (p) => {
      const grid = list.current!;
      [...grid.children].forEach((child, i) => {
        const card = child as HTMLElement;
        const t = segment(p, 0.04 + i * 0.11, 0.32 + i * 0.11);
        const x = (grid.offsetWidth - card.offsetWidth) / 2 - card.offsetLeft;
        const y = (grid.offsetHeight - card.offsetHeight) / 2 - card.offsetTop;
        const k = 1 - t;
        const lift = Math.sin(t * Math.PI);
        card.style.zIndex = String(t > 0 && t < 1 ? 20 : t === 1 ? 1 : 10 - i);
        card.style.transform = `translate(${x * k}px, ${y * k - lift * 40}px) rotate(${k * (i * 4 - 9) + lift * 8}deg) scale(${1 + lift * 0.06})`;
      });
    },
    { media: PINNED },
  );

  return (
    <section ref={root} className="bg-(--base) text-white held:h-[300svh]">
      <div className="py-24 held:sticky held:top-0 held:flex held:h-svh held:items-center held:overflow-hidden held:pt-24 held:pb-6">
        <div className={`${wrap} grid w-full gap-12 lg:grid-cols-[0.42fr_1fr] lg:gap-14`}>
          <div className="self-center">
            <FatHeading lines={title} accent="text-lime" max="6.5rem" />
            <p className="mt-6 max-w-[40ch] text-lg">{text}</p>
          </div>
          <ul ref={list} className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map(({ title: name, text: detail, icon }) => (
              <li
                key={name}
                className="relative flex flex-col justify-between rounded-2xl bg-paper p-6 text-ink shadow-[0_14px_30px_-12px_rgb(0_0_0/0.55)] lg:min-h-[min(19.5rem,38svh)]"
              >
                {icon}
                <div className="mt-8">
                  <h3 className="text-xl leading-tight font-bold">{name}</h3>
                  <p className="mt-2 text-slate">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
