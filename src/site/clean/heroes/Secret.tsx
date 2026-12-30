import { OnPhoto, useHeroMotion, type HeroMotion } from './shared';

/** The lights go out. A torch looks over the desk and finds the finger on the lips. */
export function Secret({ middle }: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    const light = find('light');
    motion
      .fromTo(light, { scale: 7, opacity: 0 }, { scale: 1.5, opacity: 1, duration: 0.3, ease: 'power2.out' }, 0.06)
      .to(light, { left: '66%', top: '52%', scale: 1, duration: 0.2, ease: 'power1.inOut' }, 0.36)
      .to(light, { left: '46%', top: '58%', duration: 0.16, ease: 'power1.inOut' }, 0.56)
      .to(light, { left: '81.5%', top: '25%', scale: 0.85, duration: 0.2, ease: 'power2.inOut' }, 0.74);
  });
  return (
    <div ref={root} className="absolute inset-0 overflow-hidden motion-reduce:hidden">
      <OnPhoto middle={middle}>
        <span data-light className="absolute aspect-square h-[46%] -translate-1/2 rounded-full bg-[radial-gradient(rgb(255_225_190/0.16),transparent_66%)] opacity-0 shadow-[0_0_5cqh_300vmax_rgb(10_0_5/0.95),inset_0_0_9cqh_5cqh_rgb(10_0_5/0.95)] will-change-transform" style={{ left: '81.5%', top: '25%' }} />
      </OnPhoto>
    </div>
  );
}
