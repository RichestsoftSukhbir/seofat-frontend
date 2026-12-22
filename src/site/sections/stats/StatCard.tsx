import type { CSSProperties } from 'react';
import type { Stat } from '@/site/content/stats';

/** Photo with a big number over its lower edge. Stats.tsx moves the card and the photo inside it; the texts (data-late) follow a moment later. */
export function StatCard({ stat }: { stat: Stat }) {
  const { number, label, image, shape, left, width } = stat;
  return (
    <li
      data-card
      style={{ '--left': `${left[0]}%`, '--left-lg': `${left[1]}%`, '--width-lg': `${width}%` } as CSSProperties}
      className="group motion-safe:absolute motion-safe:top-0 motion-safe:left-(--left) motion-safe:w-[44%] motion-safe:translate-y-[100svh] motion-safe:will-change-transform motion-safe:lg:left-(--left-lg) motion-safe:lg:w-(--width-lg)"
    >
      <div className={`relative overflow-hidden rounded-2xl ${shape === 'tall' ? 'aspect-4/5' : 'aspect-square'}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-photo
          src={image}
          alt=""
          loading="lazy"
          className="size-full scale-118 object-cover transition-[scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-126"
        />
        {/* Keeps the white number readable on pale photos. */}
        <span className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink/80 to-transparent" />
      </div>
      <p data-late className="relative -mt-[0.55em] pl-3 font-display text-title leading-none md:pl-5">
        {number}
      </p>
      <p data-late className="mt-2 pl-3 text-body leading-snug text-white/80 md:pl-5">{label}</p>
    </li>
  );
}
