'use client';

import { useRef } from 'react';
import { FatHeading } from '../../FatHeading';
import { segment, useProgress } from '../../useProgress';
import type { Section } from '../types';
import { wrap } from '../wrap';

type Data = Extract<Section, { type: 'versus' }>;

function Row({ row, before, after }: { row: Data['rows'][number]; before: string; after: string }) {
  const ref = useRef<HTMLLIElement>(null);
  useProgress(ref, (p) => ref.current!.style.setProperty('--p', segment(p, 0, 1).toFixed(3)), {
    start: 'top 85%',
    end: 'top 40%',
  });
  return (
    <li ref={ref} className="border-t border-white/20 py-6 md:py-8">
      <h3 className="text-lg font-semibold text-mist">{row.label}</h3>
      <div className="mt-3 grid gap-3 md:grid-cols-[1fr_1.35fr] md:gap-8">
        <p className="self-center text-lg md:text-xl">
          <span className="sr-only">{before}: </span>
          {/* The line is drawn through the text as the row scrolls in */}
          <span className="bg-[linear-gradient(var(--pop),var(--pop))] bg-[length:calc(100%*var(--p,1))_3px] bg-[position:0_55%] bg-no-repeat box-decoration-clone">
            {row.before}
          </span>
        </p>
        <p className="relative p-5 text-xl leading-snug font-semibold text-ink md:p-7 md:text-3xl">
          <span
            aria-hidden
            className="absolute inset-0 origin-left scale-x-[calc(0.02+0.98*var(--p,1))] rounded-2xl bg-lime"
          />
          <span className="sr-only">{after}: </span>
          <span className="relative [opacity:var(--p,1)]">{row.after}</span>
        </p>
      </div>
    </li>
  );
}

export function Versus({ title, text, before, after, rows }: Data) {
  return (
    <section className="bg-ink py-24 text-white md:py-36">
      <div className={wrap}>
        <FatHeading lines={title} accent="text-(--pop)" max="9rem" />
        <p className="mt-8 max-w-[58ch] text-lg text-mist md:text-xl">{text}</p>
        <div className="mt-16 hidden grid-cols-[1fr_1.35fr] gap-8 pb-5 text-2xl font-semibold md:grid" aria-hidden>
          <p className="text-(--pop)">{before}</p>
          <p className="text-lime">{after}</p>
        </div>
        <ul className="mt-12 md:mt-0">
          {rows.map((row) => (
            <Row key={row.label} row={row} before={before} after={after} />
          ))}
        </ul>
      </div>
    </section>
  );
}
