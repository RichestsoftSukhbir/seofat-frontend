'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { LitText, lightUp } from '../../parts/LitText';

gsap.registerPlugin(ScrollTrigger);

/** The rest of the introduction, below the first screen: large lines that light up while you read. */
export function Reading({ texts }: { texts: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('p', root.current).forEach((text) => void lightUp(text));
      });
    },
    { scope: root },
  );
  return (
    <div ref={root} className="mx-auto grid max-w-[68rem] gap-7 px-5 py-16 text-[1.3rem] leading-[1.45] font-medium md:px-12 lg:gap-9 lg:py-24 lg:text-[clamp(1.5rem,2vw,2.25rem)]">
      {texts.map((text) => (
        <p key={text}>
          <LitText text={text} />
        </p>
      ))}
    </div>
  );
}
