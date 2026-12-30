import { layer, Pieces, take, useHeroMotion, type HeroMotion } from './shared';

/** The hall gets dark, one spotlight stays on the host. */
export function Spots(hero: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    take(motion, find);
    const at = innerWidth > 1023 ? '78% 48%' : '66% 68%';
    motion.set(find('piece'), { maskImage: `radial-gradient(circle at ${at}, #000 calc(var(--size) * 0.8), transparent var(--size))` }, 0.004);
    motion.fromTo(find('piece'), { '--size': '105vmax' }, { '--size': '17vmax', duration: 0.62, ease: 'power3.out' }, 0.005);
  });
  return (
    <div ref={root} className={layer}>
      <Pieces {...hero} columns={1} />
    </div>
  );
}
