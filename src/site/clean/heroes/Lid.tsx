import { layer, Pieces, take, useHeroMotion, type HeroMotion } from './shared';

/** The photo is the lid of a gift box: it is lifted off. */
export function Lid(hero: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    take(motion, find);
    motion.fromTo(find('piece'), { transformOrigin: '100% 0%', rotationX: 0, rotation: 0 }, { rotationX: 62, rotation: -7, duration: 0.85, ease: 'power1.in' }, 0.02);
  });
  return (
    <div ref={root} className={layer}>
      <Pieces {...hero} columns={1} className="[perspective:110vw]" />
    </div>
  );
}
