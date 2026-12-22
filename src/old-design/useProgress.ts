'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type RefObject, useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

type Options = { start?: string; end?: string; media?: string };

/** Calls onChange with 0..1 while the element scrolls between start and end. Not called with reduced motion. */
export function useProgress(
  ref: RefObject<HTMLElement | null>,
  onChange: (progress: number) => void,
  { start = 'top top', end = 'bottom bottom', media = 'all' }: Options = {},
) {
  const callback = useRef(onChange);
  useEffect(() => {
    callback.current = onChange;
  });
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(`${media} and (prefers-reduced-motion: no-preference)`, () => {
      const update = (self: ScrollTrigger) => callback.current(self.progress);
      const trigger = ScrollTrigger.create({ trigger: ref.current, start, end, onUpdate: update, onRefresh: update });
      return () => trigger.kill();
    });
    return () => mm.revert();
  }, [ref, start, end, media]);
}

/** Part of a 0..1 progress as its own eased 0..1. */
export const segment = (progress: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (progress - from) / (to - from)));
  return t * t * (3 - 2 * t);
};
