import { Photo, useHeroMotion, type HeroMotion } from './shared';

const colors = ['#b8fb3c', '#ff5a36', '#ffd23f', '#ff6fae'];

/** One work, four brands: the same photo as four posters, each in the color of another agency. */
export function Posters({ image, middle }: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    const posters = find('poster');
    // Only the side with her, so the words always stand on the wall.
    const [from, to] = innerWidth > 1023 ? ['polygon(114% 0, 130% 0, 130% 100%, 100% 100%)', 'polygon(64% 0, 130% 0, 130% 100%, 50% 100%)'] : ['polygon(130% 40%, 130% 40%, 130% 100%, 100% 100%)', 'polygon(0% 46%, 130% 38%, 130% 100%, 0% 100%)'];
    posters.forEach((poster, index) => {
      motion.fromTo(poster, { clipPath: from }, { clipPath: to, duration: 0.2, ease: 'power1.inOut' }, 0.02 + index * 0.16);
    });
  });
  return (
    <div ref={root} className="absolute inset-0 overflow-hidden motion-reduce:hidden">
      {colors.map((color) => (
        <div key={color} data-poster className="absolute inset-0 isolate bg-[#777] [clip-path:polygon(0_0,0_0,0_0)]">
          <Photo image={image} middle={middle} className="contrast-[1.35] grayscale" />
          <div className="absolute inset-0 mix-blend-multiply" style={{ background: color }} />
          <div className="absolute inset-0 mix-blend-screen" style={{ background: color, opacity: 0.5 }} />
        </div>
      ))}
    </div>
  );
}
