import { layer, Pieces, take, useHeroMotion, type HeroMotion } from './shared';

/** The photo turns like a row of playing cards. */
export function Flip(hero: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    take(motion, find);
    motion.fromTo(find('piece'), { rotationY: 0 }, { rotationY: 88, duration: 0.45, ease: 'power1.in', stagger: { each: 0.045, from: 'end' } }, 0.02);
  });
  return (
    <div ref={root} className={layer}>
      <Pieces {...hero} columns={8} className="[perspective:100vw]" />
    </div>
  );
}
