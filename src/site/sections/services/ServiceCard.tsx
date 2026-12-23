import type { Service } from '@/site/content/services';
import { Icon } from '@/site/ui/Icon';

const grow = 'duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]';

/** One service. When `open`, its photo unrolls from the left edge and fills the card; Services.tsx opens the cards while scrolling. With reduced motion it is always there. */
export function ServiceCard({ service, open }: { service: Service; open: boolean }) {
  const { name, line, href, image } = service;
  return (
    <li
      data-card
      data-open={open || undefined}
      className="group relative shrink-0 overflow-hidden border-l border-white/10 motion-reduce:min-h-[36rem] motion-safe:max-md:border-t motion-safe:max-md:will-change-transform motion-safe:h-full motion-safe:w-(--card)"
    >
      <div
        aria-hidden
        className={`absolute inset-0 [clip-path:inset(0_100%_0_0)] transition-[clip-path] ${grow} group-data-open:[clip-path:inset(0)] motion-reduce:[clip-path:inset(0)]`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className={`size-full scale-125 object-cover transition-transform ${grow} group-data-open:scale-100 group-hover:group-data-open:scale-105 motion-reduce:scale-100`}
        />
        <span className="absolute inset-0 bg-linear-to-b from-ink/85 via-ink/60 via-25% to-transparent to-50%" />
        <span className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-ink from-25% to-transparent max-md:h-full max-md:from-35% max-md:via-ink/75 max-md:via-60% [@media(max-height:50rem)]:h-4/5 [@media(max-height:50rem)]:via-ink/80 [@media(max-height:50rem)]:via-60%" />
      </div>

      <div className="relative flex h-full flex-col justify-between px-8 pt-32 pb-24 motion-safe:max-md:px-5 motion-safe:max-md:py-4 md:px-10">
        <h3 className="font-display text-heading uppercase">
          <a href={href} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-8 focus-visible:after:outline-lime">
            {name}
          </a>
        </h3>
        <div className="flex items-end justify-between gap-6">
          <p className="max-w-[38ch] text-[0.95rem] leading-[1.38] text-white/70 md:text-body transition-colors duration-500 group-data-open:text-white motion-reduce:text-white">{line}</p>
          <span
            aria-hidden
            className={`grid size-12 shrink-0 scale-0 max-md:hidden place-items-center rounded-full bg-lime text-ink transition-transform ${grow} group-data-open:scale-100 motion-reduce:scale-100`}
          >
            <Icon name="arrow-up-right-01" className="size-6" />
          </span>
        </div>
      </div>
    </li>
  );
}
