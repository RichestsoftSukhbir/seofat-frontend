import { AnimatePresence, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useRef } from 'react';
import type { NavGroup } from '@/site/content/navigation';
import { Button } from '@/site/ui/Button';
import { Icon } from '@/site/ui/Icon';
import type { IconName } from '@/site/ui/icon-names';

const colors = { sun: 'bg-sun', coral: 'bg-coral', sky: 'bg-sky', white: 'bg-white' };

type Props = { card: NavGroup['card']; title: string; line: string; icon: IconName; active: boolean };

/** CTA card of a dropdown. Headline, line and icon follow the hovered link. A video, if set, replaces the icon. */
export function MenuCard({ card, title, line, icon, active }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    // Nothing is downloaded until the menu is opened for the first time.
    if (active && !still) video.current?.play().catch(() => {});
    else video.current?.pause();
  }, [active, still]);

  return (
    <div className={`relative flex h-92 flex-col justify-between overflow-hidden rounded-2xl p-6 text-ink ${colors[card.color]}`}>
      {card.video ? (
        <video
          ref={video}
          src={card.video}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          className="absolute inset-0 size-full object-cover object-right"
        />
      ) : (
        <m.span
          aria-hidden
          key={title}
          initial={{ rotate: -38, scale: 0.8 }}
          animate={{ rotate: -12, scale: 1 }}
          transition={{ type: 'spring', stiffness: 240, damping: 13 }}
          className="absolute -right-4 -bottom-4 size-28 xl:size-40"
        >
          <Icon name={icon} className="size-full" />
        </m.span>
      )}

      <div className="relative">
        <AnimatePresence initial={false}>
          <m.p
            key={title}
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -36, opacity: 0, transition: { duration: 0.12 } }}
            className="absolute inset-x-0 top-0 font-display text-[2.5rem] leading-[1.04] xl:text-[3.25rem] uppercase"
          >
            {title}
          </m.p>
        </AnimatePresence>
      </div>
      <div className="relative w-3/4 xl:w-[62%]">
        <p className="leading-snug font-medium">
          {line}
        </p>
        <Button href="/contact-us/" tone="ink" size="small" className="mt-4">
          {card.button}
        </Button>
      </div>
    </div>
  );
}
