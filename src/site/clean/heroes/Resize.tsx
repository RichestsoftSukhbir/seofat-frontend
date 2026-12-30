import { Photo, useHeroMotion, type HeroMotion } from './shared';

/** The page as a browser window: a hand pointer pulls it from a computer to a tablet to a phone. The picture itself does not move. */
export function Resize({ image, color, middle }: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    const [stage] = find('stage');
    // Left, right, top and bottom edge of the window in % of the screen.
    const window = (left: number, right: number, top: number, bottom: number) => ({ '--l': `${left}%`, '--r': `${right}%`, '--t': `${top}%`, '--b': `${bottom}%` });
    const wide = innerWidth > 1023;
    motion.set(stage, { autoAlpha: 1 }, 0.14);
    motion.fromTo(stage, window(0, 0, 0, 0), { ...window(wide ? 14 : 5, 4, wide ? 16 : 14, 7), duration: 0.24, ease: 'power2.inOut' }, 0.16);
    motion.fromTo(find('frame'), { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.18);
    motion.to(stage, { ...window(wide ? 42 : 24, wide ? 8 : 8, wide ? 16 : 18, 7), duration: 0.2, ease: 'power2.inOut' }, 0.48);
    motion.to(stage, { ...window(wide ? 55 : 40, wide ? 22 : 14, wide ? 16 : 22, 7), duration: 0.18, ease: 'power2.inOut' }, 0.76);
    motion.from(find('device'), { opacity: 0.15, stagger: 0.28, duration: 0.05 }, 0.24);
  });
  const edge = { left: 'var(--l)', right: 'var(--r)', top: 'var(--t)', bottom: 'var(--b)' };
  return (
    <div ref={root} className="absolute inset-0 motion-reduce:hidden">
      <div data-stage className="invisible absolute inset-0 bg-[#1d0f24] [background-image:radial-gradient(rgb(255_255_255/0.14)_1px,transparent_1.5px)] [background-size:1.6rem_1.6rem]" style={{ '--l': '0%', '--r': '0%', '--t': '0%', '--b': '0%' } as React.CSSProperties}>
        <div className="absolute inset-0" style={{ background: color, clipPath: 'inset(var(--t) var(--r) var(--b) var(--l) round 1.1rem)' }}>
          <Photo image={image} middle={middle} />
        </div>
        <div data-frame className="absolute rounded-[1.1rem] opacity-0 ring-2 ring-white/70" style={edge}>
          <div className="absolute inset-x-0 top-0 flex h-9 items-center gap-2 rounded-t-[1.1rem] bg-white/92 px-4">
            {['#ff5f57', '#febc2e', '#28c840'].map((dot) => (
              <span key={dot} className="size-2.5 rounded-full" style={{ background: dot }} />
            ))}
            <span className="ml-2 h-4 max-w-72 flex-1 rounded-full bg-black/10" />
          </div>
          {['-top-1.5 -left-1.5', '-top-1.5 -right-1.5', '-right-1.5 -bottom-1.5', '-bottom-1.5 -left-1.5'].map((place) => (
            <span key={place} className={`absolute size-3 bg-lime ${place}`} />
          ))}
          <svg viewBox="0 0 24 24" className="absolute -bottom-10 -left-2 w-12 drop-shadow-lg lg:w-16" fill="#fff" stroke="#151923" strokeWidth="1.2" strokeLinejoin="round">
            <path d="M5 2.5v16.2l4.3-3.9 2.8 6.4 3-1.3-2.8-6.3h5.8z" />
          </svg>
        </div>
        <div className="absolute flex gap-6 text-white max-lg:inset-x-0 max-lg:bottom-3 max-lg:hidden lg:top-1/2 lg:left-12 lg:-translate-y-1/2 lg:flex-col lg:gap-8">
          {[<path key="a" d="M3 5h18v11H3zM9 20h6M12 16v4" />, <path key="b" d="M6 3h12v18H6zM11 18h2" />, <path key="c" d="M8 3h8v18H8zM11 18h2" />].map((device, index) => (
            <svg key={index} data-device viewBox="0 0 24 24" className="w-[4.6vw]" fill="none" stroke="var(--color-lime)" strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round">
              {device}
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
}
