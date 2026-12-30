import { CardBack } from '@/site/casino/parts/CardBack';
import { Photo, useHeroMotion, type HeroMotion } from './shared';

const cards = [0, 1, 2, 3, 4];

/** The photo is cut into five playing cards (three on phones). They turn over, then they are taken from the table. */
export function Flip({ image, color, middle }: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    motion.set(find('table'), { autoAlpha: 1 }, 0.1);
    find('card').forEach((card, index) => {
      motion
        .to(card, { scale: 0.92, duration: 0.14, ease: 'power2.out' }, 0.12)
        .to(card, { rotationY: 180, duration: 0.3, ease: 'power1.inOut' }, 0.26 + index * 0.06)
        .to(card, { yPercent: index % 2 ? 125 : -125, rotationZ: index % 2 ? 9 : -9, duration: 0.2, ease: 'power2.in' }, 0.74 + Math.abs(index - 2) * 0.03);
    });
  });
  return (
    <div ref={root} className="absolute inset-0 [--cards:3] motion-reduce:hidden lg:[--cards:5]">
      <div data-table className="invisible absolute inset-0 overflow-hidden" style={{ background: color, perspective: '110rem' }}>
        {cards.map((card) => (
          <div key={card} data-card className={`absolute top-0 h-full w-[calc(100%/var(--cards))] [transform-style:preserve-3d] ${card > 2 ? 'max-lg:hidden' : ''}`} style={{ left: `calc(100% / var(--cards) * ${card})` }}>
            <div className="absolute inset-0 overflow-hidden rounded-[1.2vw] [backface-visibility:hidden]" style={{ background: color }}>
              <div className="absolute top-0 h-full w-[calc(100%*var(--cards))]" style={{ left: `${card * -100}%` }}>
                <Photo image={image} middle={middle} />
              </div>
            </div>
            <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <CardBack />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
