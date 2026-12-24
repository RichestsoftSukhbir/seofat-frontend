import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type RefObject, useRef, useState } from 'react';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { scrollToY } from '@/site/layout/SmoothScroll';

gsap.registerPlugin(ScrollTrigger);

/**
 * For sections that stay on screen (sticky) for a while: which of `count` steps the scroll has reached. Nothing moves with reduced motion.
 * `passing`: on phones and tablets the section is not held, the steps follow while it scrolls by. Give a part of it (a ref) to follow only that part.
 */
export function useSteps(root: RefObject<HTMLElement | null>, count: number, passing: boolean | RefObject<HTMLElement | null> = false) {
  const [active, setActive] = useState(0);
  const trigger = useRef<ScrollTrigger>(undefined);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const update = ({ progress }: ScrollTrigger) => setActive(Math.min(count - 1, Math.floor(progress * count)));
        const held = !passing || matchMedia('(min-width: 64rem)').matches;
        const part = typeof passing === 'object' ? passing.current : null;
        const range = held ? { trigger: root.current, start: 'top top', end: 'bottom bottom' } : part ? { trigger: part, start: 'top 85%', end: 'bottom 60%' } : { trigger: root.current, start: 'top 45%', end: 'bottom 70%' };
        trigger.current = ScrollTrigger.create({ ...range, onUpdate: update, onRefresh: update });
        return () => (trigger.current = undefined);
      });
    },
    { scope: root },
  );

  /** Scrolls to the middle of a step. */
  const go = (step: number) => {
    const held = trigger.current;
    if (held) scrollToY(held.start + ((step + 0.5) / count) * (held.end - held.start));
  };
  return { active, go };
}
