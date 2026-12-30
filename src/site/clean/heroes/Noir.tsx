import { useHeroMotion, type HeroMotion } from './shared';

const slats = Array.from({ length: 13 }, (_, index) => index);

/** Like in an old crime film: light falls through blinds. The slats turn, light and shadow wander over the room, then they close. */
export function Noir({}: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    motion
      .fromTo(find('blinds'), { yPercent: -9, rotation: -7 }, { yPercent: 9, rotation: -13, duration: 1 }, 0)
      .fromTo(find('slat'), { scaleY: 0.05 }, { scaleY: 0.62, duration: 0.4, ease: 'power1.inOut', stagger: 0.008 }, 0.04)
      .to(find('slat'), { scaleY: 0.4, duration: 0.18, ease: 'sine.inOut' }, 0.54)
      .to(find('slat'), { scaleY: 1.04, duration: 0.2, ease: 'power2.in', stagger: 0.004 }, 0.74);
  });
  return (
    <div ref={root} className="absolute inset-0 overflow-hidden motion-reduce:hidden">
      <div data-blinds className="absolute -inset-x-[20%] -inset-y-[30%] grid grid-rows-13 blur-[3px]">
        {slats.map((slat) => (
          <span key={slat} data-slat className="block scale-y-5 bg-[#100303]/88" />
        ))}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgb(255_214_160/0.18),transparent_55%)] mix-blend-screen" />
    </div>
  );
}
