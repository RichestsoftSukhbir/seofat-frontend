import { layer, Pieces, take, useHeroMotion, type HeroMotion } from './shared';

/** The photo opens like a double door. */
export function Doors(hero: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    take(motion, find);
    const [left, right] = find('piece');
    motion.fromTo(left, { transformOrigin: '0% 50%', rotationY: 0 }, { rotationY: -72, duration: 0.8 }, 0.02);
    motion.fromTo(right, { transformOrigin: '100% 50%', rotationY: 0 }, { rotationY: 62, duration: 0.8 }, 0.02);
  });
  return (
    <div ref={root} className={layer}>
      <Pieces {...hero} columns={2} className="[perspective:110vw]" />
    </div>
  );
}
