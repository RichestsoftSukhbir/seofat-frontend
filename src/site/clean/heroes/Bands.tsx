import { layer, Pieces, take, useHeroMotion, type HeroMotion } from './shared';

/** Rush hour: the photo drives away in lanes, some faster than others. */
export function Bands(hero: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    take(motion, find);
    find('piece').forEach((lane, index) => motion.to(lane, { xPercent: [14, 38, 22, 54, 30, 46, 18][index], duration: 0.85, ease: 'power1.in' }, 0.02));
  });
  return (
    <div ref={root} className={layer}>
      <Pieces {...hero} columns={1} rows={7} />
    </div>
  );
}
