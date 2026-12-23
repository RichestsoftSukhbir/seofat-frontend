'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useRef } from 'react';
import { hero, heroCards } from '@/site/content/home';
import { Button } from '@/site/ui/Button';
import { Headline } from '@/site/ui/Headline';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { ServiceCard } from './ServiceCard';
import { HeroCanvas } from './HeroCanvas';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Center of the pupil in the hero picture, in % of the picture. The camera flies into this point. */
const PUPIL = { left: '64.21%', top: '34.19%' };

/** The flight into the eye: when it starts and how long it takes (hero scroll, 0 to 1), and how far it zooms. */
const FLIGHT = { start: 0.48, time: 0.38, from: 1.14, to: 66 };
/** Zooms by the same factor every moment, which feels like flying at a steady speed. */
const fly = (t: number) => ((FLIGHT.to / FLIGHT.from) ** (t ** 1.35) - 1) / (FLIGHT.to / FLIGHT.from - 1);

/**
 * The picture covers the screen (16:9) and slides sideways on narrow screens to keep the face in view.
 */
const stage =
  'absolute top-[calc((100svh-var(--w)*0.5625)*0.35)] left-[clamp(100vw-var(--w),50vw-var(--w)*0.66,0px)] aspect-video w-(--w)';

/**
 * Held on screen for a few scrolls: a storm of paper spins around the man and blows away past the camera,
 * service cards fly up at different speeds and sizes, then the camera flies through the magnifying glass into his pupil, where the closing headline waits.
 * The photo is only the first frame and the fallback: HeroCanvas draws the living version on top of it.
 * With reduced motion it is a normal section: picture, cards, closing headline.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const scroll = useRef({ progress: 0, flight: 0 });

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const select = gsap.utils.selector(root);
        const [picture] = select('[data-picture]') as HTMLElement[];
        const toCenter = (axis: 'x' | 'y') => () => {
          // offset* values ignore transforms, so this stays right after a resize halfway through.
          const box = picture.closest<HTMLElement>('[data-stage]')!;
          return axis === 'x'
            ? innerWidth / 2 - box.offsetLeft - box.offsetWidth * (parseFloat(PUPIL.left) / 100)
            : innerHeight / 2 - box.offsetTop - box.offsetHeight * (parseFloat(PUPIL.top) / 100);
        };

        const turn = select('[data-turn] h2 > span, [data-turn] > p');
        gsap.set(turn, { yPercent: 60, autoAlpha: 0 });

        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true },
          onUpdate: () => {
            const progress = timeline.progress();
            scroll.current = { progress, flight: gsap.utils.clamp(0, 1, (progress - FLIGHT.start) / FLIGHT.time) };
          },
        });

        timeline
          .to(select('[data-copy]'), { yPercent: -45, autoAlpha: 0, duration: 0.14, ease: 'power1.in' }, 0.07)
          .to(select('[data-shade]'), { opacity: 0, duration: 0.16 }, 0.08)
          .to(picture, { scale: FLIGHT.from, duration: FLIGHT.start }, 0)
          .to(picture, { scale: FLIGHT.to, duration: FLIGHT.time, ease: fly }, FLIGHT.start)
          .to(select('[data-stage]'), { x: toCenter('x'), y: toCenter('y'), duration: 0.22, ease: 'power1.inOut' }, FLIGHT.start)
          .to(select('[data-dark]'), { opacity: 1, duration: 0.14 }, 0.68)
          .to(turn, { yPercent: 0, autoAlpha: 1, duration: 0.06, stagger: 0.018, ease: 'power2.out' }, 0.86)
          .to({}, { duration: 0.02 }, 0.98);

        select('[data-card]').forEach((element, index) => {
          const card = heroCards[index];
          timeline
            .fromTo(
              element,
              { y: 0 },
              { y: () => -(innerHeight * 1.12 + element.offsetHeight * 1.2), duration: card.time },
              card.start,
            )
            .fromTo(element.querySelector('[data-card-turn]'), { rotation: card.turn[0] }, { rotation: card.turn[1], duration: card.time }, card.start)
            .fromTo(element, { x: 0 }, { x: () => card.sway * Math.min(1, innerWidth / 1440), duration: card.time / 2, ease: 'sine.inOut', yoyo: true, repeat: 1 }, card.start);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-ink text-white [--w:max(100vw,177.78svh)] motion-safe:h-[370svh] motion-safe:md:h-[560svh]">
      <div className="motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:overflow-hidden">
        <div className="relative h-svh overflow-hidden">
          <div data-stage className={stage}>
            <picture>
              <source media="(max-width: 767px)" srcSet="/assets/images/home/hero-small.avif" />
              <img
                ref={photo}
                data-picture
                src="/assets/images/home/hero-photo.avif"
                alt="Man in a lime suit looking through a large magnifying glass"
                width={2688}
                height={1512}
                fetchPriority="high"
                style={{ transformOrigin: `${PUPIL.left} ${PUPIL.top}` }}
                className="size-full max-w-none will-change-transform"
              />
            </picture>
          </div>

          {/* These two are under the canvas, so only seen before it loads or on devices without 3D. */}
          <div data-shade aria-hidden className="absolute inset-0 bg-linear-to-r from-[#07334f]/85 to-transparent to-62% max-md:hidden" />
          <div data-dark aria-hidden className="absolute inset-0 bg-ink opacity-0" />
          <HeroCanvas scroll={scroll} picture={photo} />

          {/* Phones only: the text stands on the photo there. On wide screens the sky itself is calm behind it. */}
          <div data-shade aria-hidden className="absolute inset-0 bg-linear-to-t from-ink from-15% via-ink/45 via-45% to-transparent to-62% md:hidden" />

          <div data-copy className="absolute inset-x-0 bottom-0 px-5 pb-8 md:inset-y-0 md:right-auto md:flex md:w-3/5 md:flex-col md:justify-between md:px-12 md:pt-32 md:pb-12">
            <Headline as="h1" size="hero" lines={hero.title} className="rise md:whitespace-nowrap" />
            <div className="mt-5 max-w-md md:mt-0">
              <p className="text-lead">{hero.lead}</p>
              <Button href="/contact-us/" className="mt-6">
                {hero.button}
              </Button>
            </div>
          </div>
        </div>

        <ul className="flex flex-wrap justify-center gap-5 px-5 py-16 motion-safe:pointer-events-none motion-safe:absolute motion-safe:inset-0 motion-safe:p-0">
          {heroCards.map((card) => (
            <li
              key={card.name}
              data-card
              style={{ '--size': card.size, '--left': `${card.left}%` } as CSSProperties}
              className="w-(--card) hover:z-10 focus-within:z-10 has-[[data-held]]:z-20 [--card:calc(clamp(7.5rem,13vw,13.5rem)*var(--size))] motion-safe:pointer-events-auto motion-safe:absolute motion-safe:top-[106%] motion-safe:left-[min(var(--left),100%-var(--card)-0.75rem)] motion-safe:will-change-transform"
            >
              <ServiceCard card={card} />
            </li>
          ))}
        </ul>

        <div data-turn className="px-5 pb-24 text-center motion-safe:pointer-events-none motion-safe:absolute motion-safe:inset-0 motion-safe:grid motion-safe:content-center motion-safe:justify-items-center motion-safe:pb-0">
          <RevealHeadline size="hero" lines={hero.turn.title} />
          <p className="mx-auto mt-6 max-w-[44ch] text-lead text-white/80 motion-safe:invisible motion-safe:opacity-0 md:mt-8">{hero.turn.text}</p>
        </div>
      </div>
    </section>
  );
}
