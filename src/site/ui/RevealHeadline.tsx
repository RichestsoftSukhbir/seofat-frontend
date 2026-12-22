'use client';

import { useEffect, useRef } from 'react';
import { Headline, type HeadlineProps } from './Headline';

/** Headline whose letters rise one after the other the first time it can be seen. The motion is in styles.css (.letters). */
export function RevealHeadline(props: HeadlineProps) {
  const root = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const element = root.current!;
    let frame = 0;
    const play = () => {
      // Some headlines are on screen but still see-through, because the scroll has not brought them in yet.
      if (element.checkVisibility?.({ opacityProperty: true }) === false) {
        frame = requestAnimationFrame(play);
        return;
      }
      element.dataset.seen = '';
      observer.disconnect();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) play();
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return <Headline ref={root} {...props} letters />;
}
