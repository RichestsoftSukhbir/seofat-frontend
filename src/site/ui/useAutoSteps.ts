import { type PointerEvent, type RefObject, useEffect, useState, useSyncExternalStore } from 'react';

const calm = '(prefers-reduced-motion: reduce)';
const listen = (change: () => void) => {
  const query = matchMedia(calm);
  query.addEventListener('change', change);
  return () => query.removeEventListener('change', change);
};

/**
 * For sections that run by themselves: goes from step to step without end. `stay`: how long every step stays, in milliseconds (write it outside of the component).
 * It waits off screen, under the mouse and while the keyboard is in it. `choose` shows one step and stops there.
 * `still`: the visitor wants no motion, nothing runs. Spread `hold` on the element that stops it.
 */
export function useAutoSteps(root: RefObject<HTMLElement | null>, stay: number[]) {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);
  const still = useSyncExternalStore(listen, () => matchMedia(calm).matches, () => false);
  const running = seen && !held && !stopped && !still;

  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.35 });
    watch.observe(root.current!);
    return () => watch.disconnect();
  }, [root]);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive((active + 1) % stay.length), stay[active]);
    return () => clearTimeout(timer);
  }, [active, running, stay]);

  const choose = (step: number) => {
    setStopped(true);
    setActive(step);
  };
  const hold = {
    onPointerEnter: (event: PointerEvent) => event.pointerType === 'mouse' && setHeld(true),
    onPointerLeave: () => setHeld(false),
  };
  return { active, running, stopped, still, seen, choose, hold };
}
