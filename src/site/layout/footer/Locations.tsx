'use client';

import { useEffect, useRef, useState } from 'react';
import { footer } from '@/site/content/footer';

const places = footer.locations;

/**
 * The four icons of the live site stand on one line as a skyline. One place after the other lights up and shows its address;
 * pointing at or tapping a place picks it. The filling line is the clock: when it is full, the next place follows.
 */
export function Locations() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);

  // Runs only while it is on the screen.
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.4 });
    if (root.current) watch.observe(root.current);
    return () => watch.disconnect();
  }, []);

  return (
    <section ref={root} aria-labelledby="footer-locations" onPointerLeave={() => setHeld(false)} onBlur={() => setHeld(false)}>
      <h2 id="footer-locations" className="sr-only">
        {footer.locationsTitle}
      </h2>
      {/* No gap between the columns, so that the line runs through. */}
      <ul className="grid grid-cols-4">
        {places.map(({ place, icon, address }, index) => {
          const on = index === active;
          const pick = () => {
            setActive(index);
            setHeld(true);
          };
          return (
            <li key={place}>
              <button
                type="button"
                aria-pressed={on}
                onClick={pick}
                onFocus={pick}
                onPointerEnter={(event) => event.pointerType === 'mouse' && pick()}
                className="flex h-full w-full cursor-pointer flex-col text-left"
              >
                <span className="relative block w-full border-b border-white/25 pr-3">
                  <span
                    aria-hidden
                    style={{ maskImage: `url(/assets/images/footer/${icon}.svg)` }}
                    className={`block aspect-square w-full max-w-36 origin-bottom-left mask-contain mask-left-bottom mask-no-repeat transition duration-500 ease-out motion-reduce:transition-none ${on ? 'bg-lime' : 'scale-80 bg-white/55'}`}
                  />
                  {on && (
                    <span
                      aria-hidden
                      onAnimationEnd={() => setActive((active + 1) % places.length)}
                      style={{ animationPlayState: seen && !held ? 'running' : 'paused' }}
                      className="absolute inset-x-0 -bottom-0.5 h-[3px] origin-left animate-[footer-place_4s_linear_forwards] bg-lime motion-reduce:animate-none"
                    />
                  )}
                </span>
                <span className={`mt-3 block text-sm leading-snug font-semibold transition-colors duration-300 sm:text-base xl:text-sm 2xl:text-base ${on ? 'text-white' : 'text-white/65'}`}>{place}</span>
                <span className="sr-only">{address.join(' ')}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {/* All addresses lie in the same place, so the height never changes. */}
      <div aria-hidden className="mt-5 grid text-subhead font-semibold">
        {places.map(({ place, address }, index) => (
          <p
            key={place}
            className={`col-start-1 row-start-1 transition duration-400 ease-out motion-reduce:transition-none ${index === active ? 'delay-150' : 'invisible translate-y-3 opacity-0'}`}
          >
            {address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        ))}
      </div>
    </section>
  );
}
