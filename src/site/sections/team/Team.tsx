'use client';

import { useEffect, useRef } from 'react';
import { team } from '@/site/content/team';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Badge } from './Badge';
import { LogoShapes } from './BadgeLogo';
import { SponsorTicket } from './SponsorTicket';
import type { Swing } from './swing';

/**
 * The team as ID badges on lanyards. They fall into their bands when the section comes up, swing, can be pulled and thrown with the
 * mouse, and turn around on a tap. On small screens the row is swiped. With reduced motion they hang still and only turn.
 */
export function Team() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current!;
    let swing: Swing | undefined;
    let still: (() => void) | undefined;
    let [gone, asked, dropped, near] = [false, false, false, false];
    const update = ([entry]: IntersectionObserverEntry[]) => {
      near = entry.isIntersecting;
      swing?.run(near);
      if (near && !asked) {
        asked = true;
        import('./swing').then(({ createSwing, hangStill }) => {
          if (gone) return;
          if (matchMedia('(prefers-reduced-motion: reduce)').matches) return void (still = hangStill(element));
          swing = createSwing(element);
          swing.run(near);
          if (dropped) swing.drop();
        });
      }
    };
    const arrive = ([entry]: IntersectionObserverEntry[]) => {
      if (!entry.isIntersecting || dropped) return;
      dropped = true;
      swing?.drop();
    };
    const close = new IntersectionObserver(update, { rootMargin: '30% 0px' });
    const seen = new IntersectionObserver(arrive, { threshold: 0.25 });
    close.observe(element);
    seen.observe(element);
    return () => {
      gone = true;
      close.disconnect();
      seen.disconnect();
      swing?.stop();
      still?.();
    };
  }, []);

  return (
    <section className="relative overflow-x-clip bg-ink pt-24 pb-20 text-white [--title:min(7vw,11svh)] lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-x-20 xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:gap-x-14 lg:pb-12">
      <div className="flex flex-col gap-6 px-5 md:px-12 lg:contents">
        <RevealHeadline size="title" lines={team.title} className="shrink-0 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:pl-12 lg:text-[length:var(--title)]" />
        <p className="max-w-[62ch] text-lead text-white/80 lg:col-start-2 lg:row-start-1 lg:self-end lg:pr-12 lg:text-body xl:pr-0">{team.lead}</p>
      </div>

      <div ref={root} className="relative mt-12 [--badge:min(74vw,20rem)] lg:col-span-2 lg:row-start-3 xl:col-span-3 lg:mt-10 lg:[--badge:clamp(min(15rem,16.4vw),calc((100svh-11.5rem-2*var(--title))/1.98),16.4vw)]">
        <LogoShapes />
        {/* The rail they hang from */}
        <span aria-hidden className="absolute inset-x-0 -top-2 z-10 h-2.5 bg-linear-to-b from-[#5d6880] via-[#39435a] to-[#1f2636] shadow-[0_6px_14px_rgb(0_0_0/0.45)]" />
        <ul
          data-row
          className="badge-row flex h-[calc(var(--badge)*2.08)] lg:h-[calc(var(--badge)*1.98)] max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto max-lg:overflow-y-hidden lg:px-8 lg:[clip-path:inset(0_-100vw_-100vh)]"
        >
          {team.badges.map((badge, index) => (
            <Badge key={badge.role} badge={badge} index={index} />
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-6 px-5 md:px-12 lg:col-start-2 lg:row-start-2 xl:col-span-2 lg:mt-4 lg:flex-nowrap lg:pl-0">
        <p className="text-body text-white/80">
          <span className="max-lg:hidden">{team.hint}</span>
          <span className="lg:hidden">{team.hintTouch}</span>
        </p>
        <Button href="/contact-us/" className="shrink-0">{team.button}</Button>
      </div>

      <div className="mt-10 px-5 md:px-12 lg:col-span-2 lg:row-start-4 lg:mt-6 xl:col-span-1 xl:col-start-3 xl:row-start-1 xl:mt-0 xl:self-end xl:pl-0">
        <SponsorTicket className="xl:w-[21rem]" />
      </div>
    </section>
  );
}
