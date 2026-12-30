'use client';

import { type CSSProperties, useRef } from 'react';
import { type Market, markets } from '@/site/content/markets';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { SwapText, type SwapState, useSwap } from '@/site/ui/SwapText';
import { useAutoSteps } from '@/site/ui/useAutoSteps';

const { list, labels } = markets;
/** How long every field stays, in milliseconds. */
const STAY = 8000;
const stay = list.map(() => STAY);
const fade = 'transition-[opacity,translate] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)]';

/**
 * Lead generation by industry: a wall that changes its color with the field, the photo of the field on the right and what we know about its leads on the left.
 * It runs by itself; the line over a name shows how long it stays. It waits under the mouse, and a click on a name stops it there.
 */
export function Markets() {
  const root = useRef<HTMLElement>(null);
  const { active, running, stopped, choose, hold } = useAutoSteps(root, stay);

  return (
    <section ref={root} {...hold} style={{ background: list[active].color }} className="relative isolate overflow-hidden text-white transition-[background-color] duration-[1100ms]">
      {/* Phones: between the names and the words. Big screens: the right side of the wall. */}
      <div className="px-5 pt-20 md:px-12 lg:flex lg:min-h-svh lg:max-w-[64vw] lg:flex-col lg:justify-center lg:pt-[10svh] lg:pb-[4svh]">
        <RevealHeadline lines={markets.title} className="text-[clamp(2.75rem,12.4vw,5rem)] lg:text-[min(5.4vw,9.4svh)]" />
        <p className="mt-3 max-w-[62ch] text-white/88 lg:mt-[2svh] lg:max-w-[46vw] lg:text-[min(1.25vw,2.5svh)] lg:leading-normal">{markets.lead}</p>

        <div role="group" aria-label="Industries" className="mt-5 flex flex-wrap justify-between gap-x-2 gap-y-1 lg:mt-[2.6svh] lg:justify-start lg:gap-x-[1.8vw]">
          {list.map(({ name }, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={index === active}
              onClick={() => choose(index)}
              className={`relative min-h-11 cursor-pointer pt-1 text-[clamp(0.8rem,3.4vw,1.25rem)] font-semibold transition-colors duration-300 lg:text-[min(1.4vw,2.9svh)] ${index === active ? 'text-lime' : 'text-white/75 hover:text-white'}`}
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 rounded-full bg-white/25" />
              {index === active && (
                <span
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-0.5 origin-left rounded-full bg-lime transition-[scale] ease-linear ${running ? 'starting:scale-x-0' : ''}`}
                  style={{ transitionDuration: running && !stopped ? `${STAY}ms` : '0ms' }}
                />
              )}
              {name}
            </button>
          ))}
        </div>

        {/* Phones: the photo of the field. */}
        <div aria-hidden className="relative -mx-5 mt-2 h-[62vw] max-h-[42svh] overflow-hidden md:-mx-12 lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:m-0 lg:h-full lg:max-h-none lg:w-[66vw]">
          {list.map(({ name, image, wide }, index) => (
            <img
              key={name}
              src={image}
              alt=""
              loading="lazy"
              decoding="async"
              className={`absolute inset-y-0 right-0 h-full max-w-none ${fade} ${wide ? 'w-full object-cover object-[100%_30%] [mask-image:linear-gradient(transparent,#000_16%,#000_80%,transparent)] lg:[mask-image:linear-gradient(90deg,transparent_14%,#000_44%)]' : 'w-full object-contain object-center [mask-composite:intersect] [mask-image:linear-gradient(90deg,transparent_30%,#000_40%,#000_60%,transparent_70%),linear-gradient(transparent,#000_8%,#000_82%,transparent)] lg:right-[1vw] lg:w-auto lg:object-cover lg:[mask-image:linear-gradient(90deg,transparent,#000_22%,#000_84%,transparent)]'} ${index === active ? '' : 'opacity-0 motion-safe:translate-x-[8%]'}`}
            />
          ))}
        </div>

        <div className="grid pb-14 max-lg:mt-2 lg:mt-[2.4svh] lg:pb-0">
          {list.map((market, index) => (
            <Words key={market.name} market={market} state={index === active ? 'in' : index === (active + list.length - 1) % list.length ? 'out' : 'wait'} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** The words of one field. They change line by line. */
function Words({ market: { title, text, facts, button, href }, state }: { market: Market; state: SwapState }) {
  const root = useRef<HTMLElement>(null);
  useSwap(root, state);
  const shown = state === 'in';
  return (
    <article ref={root} data-swap="wait" className="col-start-1 row-start-1 lg:max-w-[46vw]">
      <h3 className="font-display text-[clamp(1.75rem,7.6vw,2.75rem)] leading-[1.08] uppercase lg:text-[min(2.9vw,5.8svh)]">
        <SwapText text={title} by="letter" />
      </h3>
      <p className="mt-3 max-w-[60ch] leading-normal lg:mt-[1.4svh] lg:text-[min(1.2vw,2.45svh)]">
        <SwapText text={text} by="line" start={0.15} />
      </p>
      <dl className="mt-4 grid gap-2.5 lg:mt-[2.6svh] lg:grid-cols-3 lg:gap-[1.6vw]">
        {facts.map((fact, index) => (
          <div key={fact} style={{ '--delay': `${0.3 + index * 0.1}s` } as CSSProperties} className={`border-t border-white/30 pt-2.5 max-lg:grid max-lg:grid-cols-[6.75rem_1fr] max-lg:gap-x-3 ${shown ? 'transition-opacity delay-(--delay) duration-500' : 'opacity-0'}`}>
            <dt className="text-[0.95rem] text-white/75 lg:text-[min(1vw,2.05svh)]">{labels[index]}</dt>
            <dd className="font-semibold max-lg:leading-snug lg:text-[min(1.1vw,2.25svh)] lg:leading-snug">{fact}</dd>
          </div>
        ))}
      </dl>
      <div className={`mt-5 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-[2.8svh] ${shown ? 'transition-opacity delay-500 duration-500' : 'opacity-0'}`}>
        <Button href={href}>{button}</Button>
        <a href={markets.all.href} className="font-semibold underline decoration-white/40 underline-offset-4 transition-colors hover:text-lime hover:decoration-lime">
          {markets.all.label}
        </a>
      </div>
    </article>
  );
}
