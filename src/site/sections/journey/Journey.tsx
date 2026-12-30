'use client';

import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { type JourneyContent, journey as homeJourney } from '@/site/content/journey';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { StepBar } from './StepBar';

gsap.registerPlugin(ScrollTrigger);

/** The way from search to sale in one block. One bar is always open, so the section keeps its height and the page never jumps. */
export function Journey({ journey = homeJourney }: { journey?: JourneyContent }) {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-step]', root.current).forEach((step, index) => {
          const find = gsap.utils.selector(step);
          // The bars come in one after the other, each from its own step on the left.
          gsap
            .timeline({ delay: index * 0.12, defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: '[data-steps]', start: 'top 80%' } })
            .from(find('p')[0], { autoAlpha: 0, duration: 0.6 }, 0)
            .from(find('[data-line]'), { scaleX: 0, duration: 0.8 }, 0)
            .from(find('[data-bar]'), { x: () => -innerWidth * 0.12, autoAlpha: 0, duration: 1 }, 0.1);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-x-clip bg-ink px-5 py-24 text-white [--bar:#282b35] [--fat:32rem] [--thin:5rem] md:px-12 md:[--fat:27rem] lg:py-32 xl:[--fat:clamp(25rem,24vw,32rem)] xl:[--thin:5.5rem]">
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
        <RevealHeadline lines={journey.title} />
        <p className="mt-6 max-w-[44ch] text-lead text-white/80 lg:mt-0 lg:pb-3">{journey.lead}</p>
      </div>
      <ol data-steps className="mt-12 grid gap-5 lg:mt-16 xl:gap-3">
        {journey.steps.map((step, index) => (
          <StepBar key={step.title} step={step} index={index} indent={(index * 21) / (journey.steps.length - 1)} open={open === index} onOpen={() => setOpen(index)} />
        ))}
      </ol>
    </section>
  );
}
