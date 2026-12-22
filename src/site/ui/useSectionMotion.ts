import { type ContextSafeFunc, useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { type RefObject, useEffect } from 'react';

type Setup = (context: gsap.Context, contextSafe: ContextSafeFunc) => void | (() => void);

/** Sections waiting to start, in page order. */
const waiting: (() => void)[] = [];
let running = false;

const next = () => {
  waiting.shift()?.();
  running = waiting.length > 0;
  if (running) setTimeout(next);
};

/**
 * useGSAP for sections below the first screen: they start one after the other, with room in between for taps and scrolling.
 * All at once would freeze a phone for half a second. The first screen itself uses useGSAP.
 */
export function useSectionMotion(setup: Setup, { scope }: { scope: RefObject<HTMLElement | null> }) {
  const { context, contextSafe } = useGSAP({ scope });

  useEffect(() => {
    const start = () => context.add(setup as gsap.ContextFunc, scope);
    waiting.push(start);
    if (!running) {
      running = true;
      setTimeout(next);
    }
    return () => {
      const place = waiting.indexOf(start);
      if (place >= 0) waiting.splice(place, 1);
    };
    // Like useGSAP: the setup runs once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { contextSafe };
}
