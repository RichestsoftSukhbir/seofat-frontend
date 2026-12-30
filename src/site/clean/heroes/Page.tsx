import { layer, Pieces, take, useHeroMotion, type HeroMotion } from './shared';

/** The photo is turned over like the page of a book. */
export function Page(hero: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    take(motion, find);
    motion.fromTo(find('piece'), { transformOrigin: '0% 50%', rotationY: 0, skewY: 0 }, { rotationY: -74, skewY: -5, duration: 0.85, ease: 'power1.in' }, 0.02);
  });
  return (
    <div ref={root} className={layer}>
      <Pieces {...hero} columns={1} className="[perspective:130vw]" />
    </div>
  );
}
