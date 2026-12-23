import { type CSSProperties, useId, useState } from 'react';
import type { TeamBadge } from '@/site/content/team';
import { BadgeLogo } from './BadgeLogo';

/** How far each badge hangs below the rail, as a share of the row. Uneven on purpose. */
const LENGTHS = [0.17, 0.27, 0.13, 0.24, 0.18];
const fronts = ['bg-white text-ink', 'bg-[#2a3246] text-white'];

/** One ID badge on its band. The front shows the job, the back what it does for the customer. swing.ts moves it. */
export function Badge({ badge, index }: { badge: TeamBadge; index: number }) {
  const { role, name, text, image } = badge;
  const [turned, setTurned] = useState(false);
  const id = useId();
  const side = 'absolute inset-0 flex flex-col overflow-hidden rounded-[7cqw] p-[7cqw] backface-hidden';

  return (
    <li data-place style={{ '--length': LENGTHS[index % LENGTHS.length] } as CSSProperties} className="badge-place relative h-full shrink-0 snap-center max-md:w-full md:max-lg:w-1/2 lg:flex-1 [perspective:1400px]">
      <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
        <path data-band id={id} d="" fill="none" stroke="#b8fb3c" strokeWidth="26" strokeLinejoin="round" />
        <use href={`#${id}`} stroke="none" />
        <text dy="6" className="fill-ink font-display text-[17px] tracking-[0.06em]">
          <textPath href={`#${id}`}>SEOFAT   SEOFAT   SEOFAT   SEOFAT   SEOFAT</textPath>
        </text>
      </svg>

      <div
        data-card
        onClick={(event) => 'dragged' in event.currentTarget.dataset || setTurned(!turned)}
        className="@container absolute top-[calc(var(--length)*100%)] left-1/2 aspect-[1/1.46] w-(--badge) origin-top -translate-x-1/2 cursor-grab touch-manipulation select-none [transform-style:preserve-3d] active:cursor-grabbing motion-safe:will-change-transform"
      >
        <div data-flip className={`absolute inset-x-0 top-[1.9rem] bottom-0 [transform-style:preserve-3d] ${turned ? 'motion-reduce:[transform:rotateY(180deg)]' : ''}`}>
          <div className={`${side} ${fronts[index % 2]} shadow-[0_2rem_4rem_rgb(0_0_0/0.45)]`}>
            <Slot />
            <div className="relative mt-[7cqw] flex items-center justify-between">
              <BadgeLogo accent={index % 2 ? 'var(--color-lime)' : '#7cc200'} className="w-[37cqw]" />
              <span className="text-[length:max(5cqw,0.8rem)] font-semibold tabular-nums">No. {String(index + 1).padStart(3, '0')}</span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="" width={680} height={694} draggable={false} loading="lazy" decoding="async" className="absolute inset-x-0 bottom-[11cqw] h-auto w-full" />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-[55cqw] rounded-b-[7cqw] bg-linear-to-t from-ink from-22% via-ink/80 via-50% to-transparent" />
            <span aria-hidden className="absolute inset-0 rounded-[7cqw] inset-ring inset-ring-white/20" />
            <h3 className="relative mt-auto font-display text-[length:17cqw] leading-[0.98] text-white uppercase">
              {role.split(' ').map((word) => (
                <span key={word} className="block">
                  {word}{' '}
                </span>
              ))}
            </h3>
            {name && <p className="relative text-white mt-[2cqw] text-[length:max(6cqw,0.95rem)] font-semibold">{name}</p>}
            <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
              <span data-shine className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/25 to-transparent" />
            </span>
          </div>
          <div className={`${side} justify-between bg-lime text-ink [transform:rotateY(180deg)]`}>
            <Slot />
            <p className="mt-[12cqw] font-display text-[length:13cqw] leading-none uppercase">What I do</p>
            <p className="text-[length:max(6.6cqw,0.875rem)] leading-[1.42] font-medium">{text}</p>
            <BadgeLogo accent="currentColor" className="w-[44cqw] @max-[12rem]:hidden" />
          </div>
        </div>

        {/* Metal clip between band and badge */}
        <span aria-hidden className="absolute -top-1 left-1/2 h-5 w-9 -translate-x-1/2 rounded-[5px] bg-linear-to-b from-[#f4f6fa] via-[#a9b2c3] to-[#6d7689] shadow-[0_2px_6px_rgb(0_0_0/0.4)]" />
        <span aria-hidden className="absolute top-3.5 left-1/2 h-9 w-4 -translate-x-1/2 rounded-full border-[3px] border-[#c3cad8]" />

        <button data-turn type="button" aria-pressed={turned} aria-label={`Turn the badge: ${role}`} className="absolute inset-x-0 top-[1.9rem] bottom-0 cursor-[inherit] rounded-[7cqw]" />
      </div>
    </li>
  );
}

/** The hole the clip goes through. */
const Slot = () => <span aria-hidden className="absolute top-[3.5cqw] left-1/2 h-[max(4cqw,0.6rem)] w-[22cqw] -translate-x-1/2 rounded-full bg-ink shadow-[inset_0_2px_3px_rgb(0_0_0/0.6)]" />;
