'use client';

import { useRef } from 'react';
import { segment, useProgress } from '../useProgress';

const lines = [
  ['Thin pages', 'get skipped.'],
  ['Thin links', 'get ignored.'],
  ['Thin reports', 'hide the truth.'],
];

function Line({ start, end }: { start: string; end: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useProgress(ref, (p) => ref.current!.style.setProperty('--f', segment(p, 0, 1).toFixed(3)), {
    start: 'top 90%',
    end: 'top 35%',
  });
  return (
    <span ref={ref} className="block text-[min(10.8vw,8.5rem)] leading-[0.95] whitespace-nowrap uppercase">
      <span className="font-[200] [font-stretch:50%]">{start} </span>
      <span className="[font-stretch:calc(50%+30%*var(--f,1))] [font-weight:calc(200+700*var(--f,1))]">{end}</span>{' '}
    </span>
  );
}

export function Thin() {
  return (
    <section className="overflow-hidden bg-paper py-28 md:py-44">
      <div className="px-4 md:px-8">
        <h2 className="[font-family:var(--font-anybody)]">
          {lines.map(([start, end]) => (
            <Line key={start} start={start} end={end} />
          ))}
        </h2>
        <p className="mt-10 ml-auto max-w-[44ch] text-xl md:mt-16 md:text-2xl md:leading-snug">
          Most sites aren’t invisible because they’re bad. They’re invisible because there isn’t enough to them. We find
          the thin parts and add the weight.
        </p>
      </div>
    </section>
  );
}
