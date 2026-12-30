import { layer, Pieces, take, useHeroMotion, type HeroMotion } from './shared';

/** The photo rolls like a ship on the open sea. */
export function Rise(hero: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    take(motion, find);
    const [ship] = find('piece');
    motion.fromTo(ship, { transformOrigin: '70% 130%', rotation: 0, scale: 1 }, { rotation: 5, duration: 0.26, ease: 'sine.inOut' }, 0.02).to(ship, { rotation: -5, duration: 0.34, ease: 'sine.inOut' }, 0.28).to(ship, { rotation: 2, duration: 0.3, ease: 'sine.inOut' }, 0.62);
  });
  return (
    <div ref={root} className={layer}>
      <Pieces {...hero} columns={1} />
    </div>
  );
}
