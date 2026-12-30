import { layer, Pieces, take, useHeroMotion, type HeroMotion } from './shared';

/** Three packages: the photo rises in three steps, small, medium and large. */
export function Columns(hero: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    take(motion, find);
    find('piece').forEach((piece, index) => motion.to(piece, { yPercent: [-8, -26, -46][index], duration: 0.8, ease: 'power1.inOut' }, 0.02));
  });
  return (
    <div ref={root} className={layer}>
      <Pieces {...hero} columns={3} />
    </div>
  );
}
