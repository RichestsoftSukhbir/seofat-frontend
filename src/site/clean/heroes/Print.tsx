import { layer, Pieces, take, useHeroMotion, type HeroMotion } from './shared';

/** The photo comes out of the camera: it becomes a print that lies a little crooked. */
export function Print(hero: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    take(motion, find);
    const small = innerWidth > 1023 ? 'inset(16% 4% 10% 52% round 0.4rem)' : 'inset(46% 8% 5% 8% round 0.4rem)';
    motion.fromTo(find('piece'), { clipPath: 'inset(0% 0% 0% 0% round 0rem)', transformOrigin: '76% 55%', rotation: 0 }, { clipPath: small, rotation: 7, duration: 0.65, ease: 'power2.out' }, 0.005);
  });
  return (
    <div ref={root} className={layer}>
      <Pieces {...hero} columns={1} />
    </div>
  );
}
