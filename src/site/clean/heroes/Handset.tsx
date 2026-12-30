import { layer, Pieces, take, useHeroMotion, type HeroMotion } from './shared';

/** The photo shrinks to the size of a phone. */
export function Handset(hero: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    take(motion, find);
    const small = innerWidth > 1023 ? 'inset(24% 13% 12% 62% round 2.6rem)' : 'inset(48% 26% 4% 26% round 2rem)';
    motion.fromTo(find('piece'), { clipPath: 'inset(0% 0% 0% 0% round 0rem)' }, { clipPath: small, duration: 0.6, ease: 'power2.out' }, 0.005);
  });
  return (
    <div ref={root} className={layer}>
      <Pieces {...hero} columns={1} />
    </div>
  );
}
