'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, type CSSProperties } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { CleanOf, OpeningShape } from '../types';

gsap.registerPlugin(ScrollTrigger);

type Shape = { small: gsap.TweenVars; phone?: gsap.TweenVars; open: gsap.TweenVars; mask?: string };

/** How the picture looks before it opens (on phones, too, where `phone` is missing) and when it is open. */
const shapes: Record<OpeningShape, Shape> = {
  circle: { small: { clipPath: 'circle(19% at 79% 46%)' }, phone: { clipPath: 'circle(30% at 58% 52%)' }, open: { clipPath: 'circle(125% at 79% 46%)' } },
  door: { small: { clipPath: 'inset(13% 7% 0% 62% round 20vw 20vw 0vw 0vw)' }, phone: { clipPath: 'inset(6% 18% 0% 22% round 40vw 40vw 0vw 0vw)' }, open: { clipPath: 'inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)' } },
  phone: { small: { clipPath: 'inset(13% 13% 8% 66% round 2.6rem)' }, phone: { clipPath: 'inset(4% 26% 4% 26% round 2rem)' }, open: { clipPath: 'inset(0% 0% 0% 0% round 0rem)' } },
  tape: { small: { clipPath: 'inset(34% 0% 34% 58% round 1.6rem 0rem 0rem 1.6rem)' }, phone: { clipPath: 'inset(36% 0% 34% 12% round 1rem 0rem 0rem 1rem)' }, open: { clipPath: 'inset(0% 0% 0% 0% round 0rem 0rem 0rem 0rem)' } },
  binoculars: {
    small: { '--size': '11vw' },
    phone: { '--size': '23vw' },
    open: { '--size': '125vw' },
    mask: 'radial-gradient(circle at var(--one) 44%, #000 var(--size), transparent calc(var(--size) + 1px)), radial-gradient(circle at var(--two) 44%, #000 var(--size), transparent calc(var(--size) + 1px))',
  },
  fan: { small: { '--turn': '58deg' }, open: { '--turn': '361deg' }, mask: 'conic-gradient(from 200deg at 96% 50%, #000 var(--turn), transparent calc(var(--turn) + 0.2deg))' },
};

/**
 * One picture that opens from a small `shape` until it covers the screen. Then the points fold up on its empty wall, one after the other, and all of them stay.
 * On phones the picture opens between the title and the points, and nothing is held.
 */
export function Opening({ shape, image, color, base, accent, light, title, text, items, end, action }: CleanOf<'opening'>) {
  const root = useRef<HTMLElement>(null);
  const { small, phone, open, mask } = shapes[shape];
  const long = typeof items[0] !== 'string';

  useSectionMotion(
    () => {
      const [picture] = gsap.utils.toArray<HTMLElement>('[data-picture]', root.current);
      const points = gsap.utils.toArray<HTMLElement>('[data-point]', root.current);
      const folded = { rotationX: -75, y: 30, autoAlpha: 0, transformPerspective: 700, transformOrigin: '50% 0%' };
      const media = gsap.matchMedia();
      media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        if (mask) gsap.set(picture, { maskImage: mask });
        const held = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 } });
        held
          .fromTo(picture, small, { ...open, duration: 0.44, ease: 'power2.in' }, 0.02)
          .from('[data-title]', { y: () => innerHeight * 0.24, duration: 0.36, ease: 'power2.inOut' }, 0.1)
          .from(points, { ...folded, duration: 0.12, stagger: 0.36 / points.length, ease: 'power2.out' }, 0.44)
          .from('[data-line]', { scaleX: 0, duration: 0.12, stagger: 0.36 / points.length, ease: 'power2.out' }, 0.44)
          .set({}, {}, 1);
      });
      media.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        if (mask) gsap.set(picture, { maskImage: mask });
        gsap.fromTo(picture, phone ?? small, { ...open, ease: 'power1.in', scrollTrigger: { trigger: picture, start: 'top 82%', end: 'top 18%', scrub: 0.6 } });
        points.forEach((point) => gsap.from(point, { ...folded, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: point, start: 'top 94%' } }));
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} data-opening style={{ '--wall': color, '--base': base, '--accent': accent } as CSSProperties} className={`bg-(--wall) lg:bg-(--base) lg:motion-safe:h-[260svh] ${light ? 'text-ink' : 'text-white'}`}>
      <div className="relative isolate overflow-clip px-5 pt-16 pb-14 md:px-12 lg:flex lg:h-svh lg:min-h-[40rem] lg:flex-col lg:justify-center lg:pt-22 lg:pb-6 lg:motion-safe:sticky lg:motion-safe:top-0">
        {/* Six points with a closing line need the height: the title stays on one line there. */}
        <div data-title className={long && end ? '' : title.length > 50 ? 'lg:max-w-[59vw]' : 'lg:max-w-[50vw]'}>
          <RevealHeadline size="heading" accent="text-(--accent)" lines={[title]} className="text-balance max-lg:text-[clamp(2.4rem,10.6vw,5rem)] lg:text-[min(4.1vw,8svh)]" />
          {text && <p className="mt-3 max-w-[62ch] text-base font-medium lg:text-lead short:text-base">{text}</p>}
        </div>
        <div data-picture aria-hidden className="overflow-hidden bg-(--wall) max-lg:relative max-lg:-mx-5 max-lg:mt-2 max-lg:aspect-[6/5] md:max-lg:-mx-12 md:max-lg:aspect-[16/9] lg:absolute lg:inset-0 lg:-z-10 [--one:32%] [--two:72%] lg:[--one:68%] lg:[--two:86%]">
          {/* A little further to the right than the screen, so the wall has more room for words. */}
          <img src={image} alt="" loading="lazy" decoding="async" className={`absolute inset-0 size-full object-cover object-[88%_0%] max-lg:[mask-image:linear-gradient(transparent,#000_16%,#000_84%,transparent)] ${long ? 'lg:left-[17%]' : 'lg:left-[10%]'} lg:max-w-none lg:[mask-image:linear-gradient(90deg,transparent,#000_18%)]`} />
        </div>
        <ol className={`max-lg:mt-4 lg:mt-[min(2rem,3svh)] ${long ? 'grid gap-x-[2.4vw] gap-y-5 md:grid-cols-2 lg:max-w-[52vw] lg:gap-y-[min(1.6rem,2.2svh)]' : 'lg:max-w-[47vw]'}`}>
          {items.map((item, index) => {
            const { title: name, text: more } = typeof item === 'string' ? { title: item, text: '' } : item;
            return (
              <li key={name} className="relative">
                <span data-line aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-current opacity-35" />
                <div data-point className={`flex gap-4 ${long ? 'pt-3' : 'items-baseline py-3 lg:py-[min(0.85rem,1.2svh)]'}`}>
                  <span aria-hidden className={`w-[1.1em] shrink-0 font-display leading-[1.1] text-(--accent) ${long ? 'text-[1.9rem] lg:text-[min(2.3vw,4.4svh)]' : 'text-[1.7rem] lg:text-[min(2vw,4svh)]'}`}>{index + 1}</span>
                  {more ? (
                    <div>
                      <h3 className="text-lead leading-[1.25] font-bold short:text-[1.05rem]">{name.replace(/^\d+\. /, '')}</h3>
                      <p className="mt-1 text-base leading-[1.45] short:text-[0.9375rem] short:leading-[1.4]">{more}</p>
                    </div>
                  ) : (
                    <p className="text-lead leading-[1.3] font-semibold">{name}</p>
                  )}
                </div>
              </li>
            );
          })}
          {long && action && !end && (
            <li data-point className="self-center">
              <Button href={action.href} tone={light ? 'ink' : 'lime'}>{action.label}</Button>
            </li>
          )}
        </ol>
        {(end || (!long && action)) && (
          <div data-point className={`mt-5 lg:mt-[min(1.4rem,2svh)] lg:flex lg:flex-row-reverse lg:items-center lg:justify-end lg:gap-6 ${action ? 'lg:max-w-[60vw]' : 'lg:max-w-[47vw]'}`}>
            {end && <p className="text-lead font-semibold short:text-[0.9375rem] short:leading-snug">{end}</p>}
            {action && <Button href={action.href} tone={light ? 'ink' : 'lime'} className="mt-4 lg:mt-0 lg:shrink-0">{action.label}</Button>}
          </div>
        )}
      </div>
    </section>
  );
}
