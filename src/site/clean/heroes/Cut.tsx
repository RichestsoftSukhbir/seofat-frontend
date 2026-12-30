import { layer, Photo, take, useHeroMotion, type HeroMotion } from './shared';

/** The tailor cuts the photo in two; the halves slide apart along the cut. */
export function Cut({ image, color, middle }: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    const [left, right] = find('piece');
    take(motion, find).to(left, { x: '-7vw', y: '9vh', rotation: -3, duration: 0.8, ease: 'power1.in' }, 0.02).to(right, { x: '6vw', y: '-9vh', rotation: 3, duration: 0.8, ease: 'power1.in' }, 0.02);
  });
  return (
    <div ref={root} className={layer}>
      <div data-pieces className="invisible absolute inset-0" style={{ background: color }}>
        {['polygon(0 0, 82.1% 0, 62.1% 100%, 0 100%)', 'polygon(82% 0, 100% 0, 100% 100%, 62% 100%)'].map((half) => (
          <div key={half} data-piece className="absolute inset-0" style={{ clipPath: half, background: color }}>
            <Photo image={image} middle={middle} />
          </div>
        ))}
      </div>
    </div>
  );
}
