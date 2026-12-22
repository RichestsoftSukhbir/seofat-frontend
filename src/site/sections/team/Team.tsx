'use client';

import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { team } from '@/site/content/team';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';

gsap.registerPlugin(ScrollTrigger);

/** The whole team in a studio light. The team rises in front of the headline while the light goes from thin to fat. */
export function Team() {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '[data-stage]', start: 'top bottom', end: 'center 52%', scrub: 0.4 } })
          .fromTo('[data-people]', { yPercent: 28 }, { yPercent: 0 }, 0)
          .fromTo('[data-light]', { scaleX: 0.2, opacity: 0.3 }, { scaleX: 1, opacity: 1 }, 0);
        gsap.from('[data-lead] > *', { y: 48, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, scrollTrigger: { trigger: '[data-lead]', start: 'top 92%' } });
      });
      // On a phone the photo is wider than the screen, so scrolling walks along the team.
      media.add('(prefers-reduced-motion: no-preference) and (max-width: 47.99rem)', () => {
        const photo = root.current!.querySelector<HTMLElement>('[data-photo]')!;
        gsap.fromTo(photo, { x: 0 }, { x: () => innerWidth - photo.offsetWidth, ease: 'none', scrollTrigger: { trigger: '[data-stage]', start: 'top 75%', end: 'bottom 25%', scrub: 0.4, invalidateOnRefresh: true } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-ink pt-24 pb-24 text-white lg:pt-28">
      {/* Studio light on the wall behind the team. */}
      <div data-light aria-hidden className="absolute inset-x-0 top-[12%] h-[70%] bg-[radial-gradient(50%_50%_at_50%_50%,#46506a_0%,rgb(70_80_106/0.45)_45%,transparent_100%)]" />

      <RevealHeadline size="mega" lines={team.title} className="relative px-5 text-center max-md:text-title md:px-12" />

      <div data-stage className="relative -mt-2 md:-mt-[4vw]">
        <div data-people>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-photo
            src={team.image.src}
            alt={team.image.alt}
            width={team.image.width}
            height={team.image.height}
            loading="lazy"
            decoding="async"
            className="mx-auto h-auto w-[230%] max-w-none motion-reduce:w-full md:w-[92%] md:max-w-[2300px] md:motion-reduce:w-[92%]"
          />
        </div>
      </div>

      <div data-lead className="relative mt-6 flex flex-col items-start gap-8 px-5 md:px-12 lg:-mt-[3vw] lg:flex-row lg:items-end lg:justify-between lg:gap-20">
        <p className="max-w-[62ch] text-lead text-white/85">{team.lead}</p>
        <div className="shrink-0">
          <Button href="/contact-us/">{team.button}</Button>
        </div>
      </div>
    </section>
  );
}
