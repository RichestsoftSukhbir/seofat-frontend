'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '../Button';
import { RevealHeadline } from '../RevealHeadline';
import { Rich } from '../Rich';
import { useSectionMotion } from '../useSectionMotion';
import type { SolidName } from './objects';
import { Solid } from './Solid';

gsap.registerPlugin(ScrollTrigger);

type Rgb = [number, number, number];
const tones: Record<'lime' | 'red' | 'rose' | 'blush', { card: string; back: Rgb; button: 'ink' | 'white' }> = {
  lime: { card: 'bg-lime text-ink', back: [0.72, 0.98, 0.24], button: 'ink' },
  red: { card: 'bg-suit text-white', back: [0.82, 0.09, 0.14], button: 'white' },
  rose: { card: 'bg-[#ff6da5] text-ink', back: [1, 0.43, 0.65], button: 'ink' },
  blush: { card: 'bg-[#ffc4d5] text-ink', back: [1, 0.77, 0.84], button: 'ink' },
};

type Action = { label: string; href: string };
type Props = { object: SolidName; tone?: keyof typeof tones; title: string; texts?: string[]; action: Action; next?: Action };

/** The call to action of all pages: one calm color, one headline, one button, and one 3D object that stands out over the top edge. */
export function Cta({ object, tone = 'lime', title, texts = [], action, next }: Props) {
  const root = useRef<HTMLElement>(null);
  const story = useRef(0);
  const { card, back, button } = tones[tone];

  useSectionMotion(
    () => {
      ScrollTrigger.create({ trigger: '[data-card]', start: 'top 85%', end: 'center 48%', onUpdate: ({ progress }) => (story.current = progress), onRefresh: ({ progress }) => (story.current = progress) });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-x-clip bg-ink px-3 pt-10 pb-8 md:px-12 lg:pt-24 lg:pb-14">
      <div data-card className={`relative isolate flex flex-col rounded-3xl lg:min-h-[25rem] lg:justify-center 2xl:min-h-[31rem] ${card}`}>
        <div className="p-6 pb-0 md:p-12 md:pb-0 lg:w-[58%] lg:py-12">
          <RevealHeadline size="heading" accent="text-white" lines={[title]} className="text-balance max-md:text-[clamp(2.1rem,9.4vw,4rem)] lg:text-[clamp(2.5rem,3.9vw,5.25rem)]" />
          {texts.map((text) => (
            <p key={text} className="mt-4 max-w-[52ch] text-lead font-medium [&_a]:decoration-current [&_a:hover]:text-inherit">
              <Rich text={text} />
            </p>
          ))}
          <Button href={action.href} tone={button} className="mt-7">
            {action.label}
          </Button>
          {next && (
            <a href={next.href} className="mt-5 block w-fit font-semibold underline decoration-2 underline-offset-4">
              {next.label}
            </a>
          )}
        </div>
        <Solid name={object} at={story} back={back} className="pointer-events-none -z-10 h-[19rem] w-full lg:absolute lg:right-0 lg:bottom-0 lg:h-[calc(100%+5rem)] lg:w-[46%]" />
      </div>
    </section>
  );
}
