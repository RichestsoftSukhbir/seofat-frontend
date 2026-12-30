import { useHeroMotion, type HeroMotion } from './shared';

/** In which order the free appointments are taken. */
const order = [7, 2, 14, 11, 0, 18, 5, 9, 16, 3, 12, 19, 6, 1, 15, 8, 13, 4, 17, 10];

/** An empty week of appointments on the wall fills up, slot by slot. */
export function Calendar({}: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    motion.fromTo(find('slot'), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.12, stagger: 0.007, ease: 'power2.out' }, 0.27);
    const [taken, ticks] = [find('taken'), find('tick')];
    order.forEach((slot, index) => {
      const at = 0.45 + Math.pow(index / order.length, 0.8) * 0.46;
      motion.fromTo(taken[slot], { scaleX: 0 }, { scaleX: 1, duration: 0.05, ease: 'power2.out' }, at).to(ticks[slot], { strokeDashoffset: 0, duration: 0.04 }, at + 0.035);
    });
  });
  return (
    <div ref={root} className="absolute inset-0 motion-reduce:hidden">
      <div className="absolute grid grid-cols-5 gap-[1.6vw] max-lg:inset-x-5 max-lg:top-24 max-lg:h-[34svh] md:max-lg:inset-x-12 lg:top-[17svh] lg:bottom-[12svh] lg:left-12 lg:w-[46vw] lg:gap-[0.9vw]">
        {order.map((slot) => (
          <span key={slot} data-slot className="relative overflow-hidden rounded-[clamp(0.5rem,0.9vw,1.2rem)] bg-white/7 opacity-0 ring-1 ring-white/25 ring-inset">
            <span className="absolute top-[14%] left-[12%] h-[0.35vw] min-h-1 w-1/3 rounded-full bg-white/30" />
            <span data-taken className="absolute inset-0 origin-left scale-x-0 bg-lime" />
            <svg viewBox="0 0 24 24" className="absolute inset-0 m-auto h-[46%]" fill="none" stroke="#151923" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path data-tick d="M5 12.5l4.6 4.6L19 7.4" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
