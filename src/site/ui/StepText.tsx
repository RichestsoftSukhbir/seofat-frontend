'use client';

import { useRef } from 'react';
import { SwapText, type SwapState, useSwap } from '@/site/ui/SwapText';
type Item = { title: string; text: string };

export const stateOf = (index: number, active: number): SwapState => (index === active ? 'in' : index < active ? 'out' : 'wait');

/** One of several texts in the same place: the title changes letter by letter, the text line by line. With reduced motion they simply stand below each other. */
export function StepText({ item, state, className = '', titleClass = '' }: { item: Item; state: SwapState; className?: string; titleClass?: string }) {
  const root = useRef<HTMLElement>(null);
  useSwap(root, state);
  return (
    <article ref={root} data-swap="wait" className={`motion-safe:col-start-1 motion-safe:row-start-1 motion-reduce:visible! motion-reduce:py-4 ${className}`}>
      <h3 className={titleClass}>
        <SwapText by="letter" text={item.title} start={0.2} />
      </h3>
      <p className="mt-3">
        <SwapText by="line" text={item.text} start={0.35} />
      </p>
    </article>
  );
}
