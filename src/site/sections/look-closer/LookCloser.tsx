'use client';

import { type MotionValue, useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef } from 'react';
import { lookCloser } from '@/site/content/home';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';

type Layer = (typeof lookCloser.layers)[number];

/** One cut-out of the picture. It rises into place while you scroll; a floating one also keeps hovering a little. */
function PictureLayer({ layer, progress }: { layer: Layer; progress: MotionValue<number> }) {
  const { src, width, height, left, top, rise, float } = layer;
  const y = useTransform(progress, [0, 0.5], [`${rise}%`, '0%']);
  return (
    <m.div
      style={{ y, left: `${left}%`, top: `${top}%`, width: `${(width / lookCloser.pictureWidth) * 100}%` }}
      className="absolute will-change-transform motion-reduce:transform-none!"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={width}
        height={height}
        loading="lazy"
        style={float ? { animation: `hover-in-air ${float}s ease-in-out infinite alternate` } : undefined}
        className="h-auto w-full motion-reduce:animate-none!"
      />
    </m.div>
  );
}

/** Banner in the sky of the hero. The man rises behind its lower edge, his panels float around him. */
export function LookCloser() {
  const root = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end start'] });

  return (
    <section ref={root} className="overflow-hidden bg-ink px-3 py-24 text-white md:px-12 lg:pt-52 lg:pb-32">
      <div className="relative rounded-3xl bg-linear-to-r from-[#07405f] via-[#1f6d8d] to-[#8fb0ad]">
        <div className="relative z-10 flex flex-col items-start px-6 pt-10 md:px-14 lg:min-h-[max(26rem,30vw)] lg:max-w-[46%] lg:justify-center lg:py-12 lg:pr-0">
          <RevealHeadline size="heading" lines={lookCloser.title} />
          <p className="mt-4 max-w-[44ch] text-lead text-white/90">{lookCloser.text}</p>
          <Button href="/contact-us/" className="mt-8">
            {lookCloser.button}
          </Button>
        </div>

        {/* Cut off at the bottom edge of the banner, open at the top. */}
        <div
          aria-hidden
          className="pointer-events-none relative mt-10 aspect-3/2 [clip-path:inset(-12rem_0_0_0_round_0_0_1.5rem_1.5rem)] md:mx-auto md:max-w-[44rem] lg:absolute lg:right-[1.5%] lg:bottom-0 lg:m-0 lg:w-[53%] lg:max-w-none"
        >
          {lookCloser.layers.map((layer) => (
            <PictureLayer key={layer.src} layer={layer} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
