'use client';

import { type CSSProperties, useEffect, useRef } from 'react';

/** Light of each letter, cut from the picture with the sign switched on: place and size in % of the picture, and when it switches on (seconds). */
const lights = [
  { name: 's', left: 0.099, top: 24.33, width: 24.504, height: 75.67, wait: 0.2 },
  { name: 'e', left: 8.532, top: 35.938, width: 26.687, height: 64.063, wait: 0.55 },
  { name: 'o', left: 17.659, top: 38.17, width: 20.635, height: 61.83, wait: 0.9 },
  { name: 'f', left: 25.595, top: 43.08, width: 20.04, height: 56.92, wait: 1.25 },
  { name: 't', left: 46.329, top: 47.545, width: 24.405, height: 52.455, wait: 1.6 },
  { name: 'a', left: 28.869, top: 36.161, width: 41.865, height: 63.839, wait: 2.3 },
];

/**
 * The SEOFAT sign on the hill. The night picture has all letters off; each letter's light lies on top and flickers on
 * when the sign comes into view, the big A last. Pictures instead of a video: sharper, and about 30 times lighter.
 * The flicker is in styles.css (.sign-light).
 */
export function Sign() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current!;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.seen = '';
        observer.disconnect();
      },
      { threshold: 0.55 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={root}
      aria-hidden
      className="sign absolute top-0 -left-[9vw] isolate -z-10 aspect-[2688/1195] w-[165vw] mask-[linear-gradient(transparent,#000_30%,#000_84%,transparent)] xl:top-auto xl:bottom-0 xl:-left-[6vw] xl:w-[106vw]"
    >
      <picture>
        <source media="(max-width: 767px)" srcSet="/assets/images/contact/sign-small.avif" />
        <img src="/assets/images/contact/sign-night.avif" alt="" width={2688} height={1195} loading="lazy" decoding="async" className="h-full w-full max-w-none max-md:w-[70.685%]" />
      </picture>
      {lights.map(({ name, left, top, width, height, wait }) => (
        <img
          key={name}
          src={`/assets/images/contact/light-${name}.avif`}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%`, '--wait': `${wait}s` } as CSSProperties}
          className="sign-light absolute max-w-none mix-blend-screen"
        />
      ))}
    </div>
  );
}
