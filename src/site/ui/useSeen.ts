import { type RefObject, useEffect } from 'react';

/** Sets `data-seen` on the element the first time that much of it (0 to 1) is on screen. The motion itself is in styles.css. */
export function useSeen(root: RefObject<HTMLElement | null>, amount: number) {
  useEffect(() => {
    const element = root.current!;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.seen = '';
        observer.disconnect();
      },
      { threshold: amount },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [root, amount]);
}
