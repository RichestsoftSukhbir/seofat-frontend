'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type Stage = { title: string; text: string; event: string };

const TRACK = 'M0 236 H150 L186 196 H350 L386 156 H550 L586 116 H750 L786 76 H950 L986 36 H1200';

/**
 * One lead travels through all six services as the visitor scrolls.
 * On small screens and with reduced motion it is a plain list; the text is always in the HTML.
 */
export function Journey({ stages }: { stages: Stage[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      gsap.matchMedia().add('(min-width: 64rem) and (prefers-reduced-motion: no-preference)', () => {
        const line = root.current!.querySelector<SVGPathElement>('[data-line]')!;
        const lead = root.current!.querySelector<SVGGElement>('[data-lead]')!;
        const total = line.getTotalLength();
        const state = { progress: 0 };
        const paint = () => {
          const at = line.getPointAtLength(total * state.progress);
          line.style.strokeDashoffset = String(total * (1 - state.progress));
          lead.setAttribute('transform', `translate(${at.x} ${at.y})`);
        };
        line.style.strokeDasharray = String(total);
        paint();
        gsap.to(state, {
          progress: 1,
          ease: 'none',
          onUpdate: paint,
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.4,
            onUpdate: (self) => setActive(Math.min(stages.length - 1, Math.floor(self.progress * stages.length))),
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="lg:motion-safe:h-[480vh]">
      <div className="mx-auto max-w-[82rem] px-5 md:px-10 lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:flex lg:motion-safe:h-svh lg:motion-safe:flex-col lg:motion-safe:justify-between lg:motion-safe:pt-28 lg:motion-safe:pb-10">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08]">
            Marketing Automation Services SEOFAT Offers
          </h2>
          <p className="max-w-[60ch] text-mist">
            As a full-service marketing automation agency, SEOFAT designs, implements, and optimizes automation systems
            tailored to your business model. Here is what we offer:
          </p>
        </div>

        <svg
          viewBox="0 0 1200 260"
          aria-hidden
          className="hidden min-h-0 w-full flex-1 overflow-visible py-6 lg:motion-safe:block"
        >
          <path d={TRACK} fill="none" stroke="#fff" strokeOpacity="0.16" strokeWidth="3" />
          <path data-line d={TRACK} fill="none" stroke="#b8fb3c" strokeWidth="5" strokeLinejoin="round" />
          <g data-lead>
            <path d="M-20 14 L-8 -14 H20 L8 14 Z" fill="#b8fb3c" stroke="#151923" strokeWidth="6" />
            <text y="-32" x={active === 0 ? -20 : active === stages.length - 1 ? 20 : 0}
              textAnchor={active === 0 ? 'start' : active === stages.length - 1 ? 'end' : 'middle'} fill="#fff" fontSize="19" fontWeight="600">
              {stages[active].event}
            </text>
          </g>
        </svg>

        <ol className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-2 lg:gap-x-16 lg:motion-safe:mt-0 lg:motion-safe:min-h-52 lg:motion-safe:grid-cols-1 lg:motion-safe:gap-0">
          {stages.map((stage, index) => (
            <li
              key={stage.title}
              className={cn(
                'grid gap-3 border-t border-white/15 pt-6 transition-[opacity,translate,filter] duration-700 ease-out-expo',
                'lg:motion-safe:col-start-1 lg:motion-safe:row-start-1 lg:motion-safe:grid-cols-2 lg:motion-safe:gap-6',
                index !== active && 'lg:motion-safe:pointer-events-none lg:motion-safe:opacity-0 lg:motion-safe:blur-sm',
                index < active && 'lg:motion-safe:-translate-y-8',
                index > active && 'lg:motion-safe:translate-y-8',
              )}
            >
              <h3 className="font-display text-[clamp(1.5rem,2.8vw,2.5rem)] leading-[1.12] text-lime">{stage.title}</h3>
              <p className="max-w-[60ch] text-lg">{stage.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
