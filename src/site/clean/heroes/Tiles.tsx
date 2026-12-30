import { layer, Pieces, take, useHeroMotion, type HeroMotion } from './shared';

/** A wall of appointments: tile after tile is taken. */
export function Tiles(hero: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    take(motion, find);
    motion.to(find('piece'), { scale: 0, duration: 0.2, ease: 'power1.in', stagger: { amount: 0.6, from: 'random' } }, 0.02);
  });
  return (
    <div ref={root} className={layer}>
      <Pieces {...hero} columns={8} rows={5} />
    </div>
  );
}
