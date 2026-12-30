import { layer, Pieces, take, useHeroMotion, type HeroMotion } from './shared';

/** The wind carries the photo away: a soft, slanted edge moves over it. */
export function Wind(hero: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    take(motion, find);
    motion.set(find('piece'), { maskImage: 'linear-gradient(105deg, transparent var(--edge), #000 calc(var(--edge) + 34%))' }, 0.004);
    motion.fromTo(find('piece'), { '--edge': '10%', x: 0 }, { '--edge': '96%', x: 60, duration: 0.8 }, 0.005);
  });
  return (
    <div ref={root} className={layer}>
      <Pieces {...hero} columns={1} />
    </div>
  );
}
