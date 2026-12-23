'use client';

import { gsap } from 'gsap';
import { useEffect, useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { StepText, stateOf } from '../parts/StepText';
import { useSteps } from '../parts/useProgress';
import { WheelDrawing } from '../parts/WheelDrawing';
import type { Of } from '../types';

/** The wheel spins on with every step and the ball lands on the number of the service. Computers: wheel on the left. Phones: above the text. */
export function Wheel({ title, text, items, action }: Of<'wheel'>) {
  const hold = useRef<HTMLDivElement>(null);
  const wheel = useRef<HTMLDivElement>(null);
  const ball = useRef<HTMLDivElement>(null);
  const { active, go } = useSteps(hold, items.length);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // The wheel turns one way, the ball runs the other way and falls into its pocket.
    const spin = gsap
      .timeline()
      .to(wheel.current, { rotation: -active * (360 + 60), duration: 1.7, ease: 'power3.out' }, 0)
      .to(ball.current, { rotation: active * 720, duration: 1.7, ease: 'power3.out' }, 0)
      .to(ball.current!.firstElementChild, { keyframes: { xPercent: [0, 170, 170, 40, 0], easeEach: 'power1.inOut' }, duration: 1.7 }, 0);
    return () => void spin.kill();
  }, [active]);

  return (
    <section className="bg-ink text-white">
      <div ref={hold} className="motion-safe:h-[250svh] motion-safe:lg:h-[330svh]">
        <div className="relative overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-svh lg:flex lg:items-center">
          {/* On phones everything is turned by 90 degrees, so the ball lands at the bottom of the wheel. */}
          <div aria-hidden className="absolute top-0 left-1/2 size-[min(128vw,62svh)] -translate-x-1/2 -translate-y-[60%] rotate-90 motion-reduce:hidden lg:top-1/2 lg:left-0 lg:size-[min(122svh,74vw)] lg:-translate-x-[46%] lg:-translate-y-1/2 lg:rotate-0">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#6b2c20,#2c100c_72%)] shadow-[0_2rem_6rem_rgb(0_0_0/0.7)]" />
            <div ref={wheel} className="absolute inset-[2.5%] will-change-transform">
              <WheelDrawing className="size-full" />
            </div>
            <div ref={ball} className="absolute inset-0 will-change-transform">
              <div data-ball className="absolute top-1/2 left-[78%] size-[3.4%] -translate-y-1/2">
                <div className="size-full rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#d9dde6_55%,#8b93a5)] shadow-[0_0.3rem_0.6rem_rgb(0_0_0/0.6)]" />
              </div>
            </div>
          </div>

          <div className="relative flex flex-col px-5 pt-[calc(min(128vw,62svh)*0.4+1.25rem)] max-md:[@media(max-height:46rem)]:pt-[calc(min(128vw,62svh)*0.36+0.75rem)] max-md:[@media(max-height:46rem)]:pb-4 pb-14 motion-safe:h-full lg:ml-[calc(min(122svh,74vw)*0.54+3.5vw)] lg:flex-1 lg:justify-center lg:px-0 lg:pt-20 lg:pr-12 lg:pb-10">
            <RevealHeadline size="heading" lines={[title]} className="max-md:text-[clamp(1.75rem,7.6vw,3rem)] max-md:[@media(max-height:46rem)]:text-[1.45rem] lg:text-[min(3.7vw,7.4svh)]" />
            <p className="mt-3 text-white/80 max-lg:text-[0.9375rem] max-lg:leading-snug max-md:[@media(max-height:46rem)]:mt-2 max-md:[@media(max-height:46rem)]:text-sm max-md:[@media(max-height:46rem)]:leading-[1.35] lg:mt-4 short:text-base">{text}</p>
            <div className="mt-5 grid border-t border-white/15 pt-5 max-md:[@media(max-height:46rem)]:mt-3 max-md:[@media(max-height:46rem)]:pt-3 lg:mt-7 lg:pt-7 short:mt-5 short:pt-5">
              {items.map((item, index) => (
                <StepText key={item.title} item={item} state={stateOf(index, active)} titleClass="font-display text-[clamp(1.6rem,3vw,3.25rem)] leading-[1.1] text-lime uppercase" className="max-md:[@media(max-height:46rem)]:text-[0.9375rem] max-md:[@media(max-height:46rem)]:leading-snug max-md:[@media(max-height:46rem)]:[&>p]:mt-1 lg:text-lead short:text-body" />
              ))}
            </div>
            <div className="mt-5 flex gap-2 max-md:[@media(max-height:46rem)]:mt-3 motion-reduce:hidden lg:mt-7">
              {items.map(({ title: name }, index) => (
                <button
                  key={name}
                  type="button"
                  aria-label={name}
                  aria-current={index === active}
                  onClick={() => go(index)}
                  className={`grid size-10 cursor-pointer place-items-center rounded-full font-display text-lg transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-white ${index === active ? 'bg-lime text-ink' : 'bg-white/10 hover:bg-white/20'}`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      {action && (
        <div className="px-3 pb-20 md:px-12">
          <div className="flex flex-col gap-6 rounded-3xl bg-[#232733] p-6 md:flex-row md:items-center md:justify-between md:gap-12 md:px-10 md:py-8">
            <p className="max-w-[52ch] text-lead font-semibold">{action.text}</p>
            <Button href={action.href} tone="lime" className="self-start md:shrink-0 md:self-auto max-md:px-6 max-md:text-base">
              {action.label}
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
