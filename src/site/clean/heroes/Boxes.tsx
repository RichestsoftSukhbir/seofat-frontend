import { useHeroMotion, type HeroMotion } from './shared';

/** Column and floor of every box: one, two, three. */
const boxes = [[0, 0], [1, 0], [2, 0], [1, 1], [2, 1], [2, 2]];

/** Parcels fall from above and stack up to three packages: small, medium, large. */
export function Boxes({}: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    motion.fromTo(find('shelf'), { scaleX: 0 }, { scaleX: 1, duration: 0.12, ease: 'power2.out' }, 0.24);
    find('box').forEach((box, index) => {
      const at = 0.28 + index * 0.1;
      motion
        .fromTo(box, { y: () => -innerHeight * 1.25, rotation: index % 2 ? 14 : -14 }, { y: 0, rotation: 0, duration: 0.14, ease: 'power2.in' }, at)
        .to(box, { scaleY: 0.84, scaleX: 1.08, duration: 0.02, ease: 'power2.out' }, at + 0.14)
        .to(box, { scaleY: 1, scaleX: 1, duration: 0.06, ease: 'back.out(3)' }, at + 0.16);
    });
  });
  return (
    <div ref={root} className="absolute inset-0 overflow-hidden motion-reduce:hidden [--w:min(26vw,13svh)] lg:[--w:min(14.5vw,26svh)]">
      <div className="absolute bottom-[56svh] left-1/2 md:max-lg:bottom-[62svh] h-0 w-[calc(var(--w)*3.15)] -translate-x-1/2 lg:bottom-[9svh] lg:left-[4vw] lg:translate-x-0">
        {/* On phones they land on a shelf over the man, on computers beside him on the floor. */}
        <span data-shelf className="absolute -inset-x-3 top-0 h-3 origin-left rounded-full bg-[linear-gradient(#8a5a35,#4d2e1a)] shadow-[0_1.2rem_1.6rem_rgb(0_0_0/0.5)] lg:hidden" />
        {boxes.map(([column, floor], index) => (
          <span key={index} data-box className="absolute w-(--w) origin-bottom -translate-y-[120svh]" style={{ left: `calc(var(--w) * ${column * 1.07})`, bottom: `calc(var(--w) * ${floor * 0.72})`, zIndex: floor }}>
            <img src="/assets/images/fly/lime-box.avif" alt="" className="w-full" />
          </span>
        ))}
      </div>
    </div>
  );
}
