import { layer, Pieces, take, useHeroMotion, type HeroMotion } from './shared';

/** The photo closes like the slats of a window blind. */
export function Blinds(hero: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    take(motion, find);
    motion.fromTo(find('piece'), { rotationX: 0 }, { rotationX: -88, duration: 0.42, ease: 'power1.in', stagger: { each: 0.045, from: 'end' } }, 0.02);
  });
  return (
    <div ref={root} className={layer}>
      <Pieces {...hero} columns={1} rows={9} className="[perspective:90vw]" />
    </div>
  );
}
