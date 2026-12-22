'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { FatHeading } from '../FatHeading';
import { services } from './content';

/** Six thin columns; the one you point at gets fat. On phones, a plain list. */
export function Services() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-ink pt-24 text-white md:pt-36">
      <div className="px-4 md:px-8">
        <FatHeading lines={['Six services.', '*One heavyweight.*']} accent="text-lime" max="9rem" />
      </div>
      <ul className="mt-16 flex flex-col border-t border-white/20 lg:h-[36rem] lg:flex-row">
        {services.map((service, i) => (
          <li
            key={service.name}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className={cn(
              'relative min-w-0 overflow-hidden border-white/20 transition-[flex-grow,background-color,color] duration-700 ease-out-expo max-lg:border-b lg:basis-0 lg:border-r lg:last:border-r-0',
              i === active ? 'lg:grow-[5] lg:bg-lime lg:text-ink' : 'lg:grow',
            )}
          >
            <a href={service.href} className="block px-4 py-7 md:px-8 lg:absolute lg:inset-0 lg:w-[44vw] lg:p-7">
              <h3
                data-on={i === active}
                className="swell text-5xl leading-[0.8] uppercase max-lg:font-[900] max-lg:[font-stretch:90%] lg:absolute lg:bottom-8 lg:left-7 lg:text-[clamp(5rem,8vw,8.5rem)] lg:data-[on=true]:[font-stretch:62%] lg:data-[on=false]:text-[min(4.5rem,4.3vw)]"
              >
                {service.name}
              </h3>
              <span
                className={cn(
                  'mt-4 flex max-w-[30ch] items-start justify-between gap-6 text-lg transition-opacity duration-500 lg:mt-0 lg:text-2xl lg:leading-snug lg:font-medium',
                  i !== active && 'lg:opacity-0',
                )}
              >
                {service.text}
                <ArrowUpRight className="size-7 shrink-0" aria-hidden />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
