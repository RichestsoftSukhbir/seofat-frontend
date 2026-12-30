import { drawn, useHeroMotion, type HeroMotion } from './shared';

/** The big ring of an app that is being installed. It fills, the arrow becomes a tick, and the news goes out in rings. */
export function Install({}: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    motion
      .fromTo(find('disc'), { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.16, ease: 'back.out(1.4)' }, 0.27)
      .fromTo(find('arrow'), { y: -50 }, { y: 22, duration: 0.1, repeat: 2, ease: 'power1.in' }, 0.38)
      .to(find('ring'), { strokeDashoffset: 0, duration: 0.34, ease: 'power1.inOut' }, 0.38)
      .to(find('arrow'), { autoAlpha: 0, scale: 0.4, duration: 0.04 }, 0.7)
      .to(find('full'), { scale: 1, duration: 0.1, ease: 'back.out(1.5)' }, 0.72)
      .to(find('tick'), { strokeDashoffset: 0, duration: 0.1, ease: 'power2.out' }, 0.77)
      .fromTo(find('wave'), { scale: 1, opacity: 0.8 }, { scale: 3.4, opacity: 0, duration: 0.24, stagger: 0.045, ease: 'power1.out' }, 0.74);
  });
  return (
    <div ref={root} className="absolute inset-0 overflow-hidden motion-reduce:hidden">
      <div data-disc className="invisible absolute top-[28%] left-1/2 size-[15rem] -translate-1/2 md:max-lg:size-[22rem] lg:top-[53%] lg:left-[26%] lg:size-[min(30vw,62svh)]">
        {[0, 1, 2].map((wave) => (
          <span key={wave} data-wave className="absolute inset-0 rounded-full border-2 border-lime opacity-0" />
        ))}
        <svg viewBox="0 0 200 200" className="absolute inset-0 size-full -rotate-90" fill="none">
          <circle cx="100" cy="100" r="90" stroke="rgb(255 255 255 / 0.16)" strokeWidth="13" />
          <circle data-ring cx="100" cy="100" r="90" stroke="var(--color-lime)" strokeWidth="13" strokeLinecap="round" pathLength="1" style={drawn} />
        </svg>
        <span data-full className="absolute inset-[14%] scale-0 rounded-full bg-lime" />
        <svg viewBox="0 0 200 200" className="absolute inset-0 size-full overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="13">
          <g data-arrow stroke="#fff">
            <path d="M100 56v78M68 104l32 32 32-32" />
          </g>
          <path data-tick d="M64 103l25 25 48-52" stroke="#151923" pathLength="1" style={drawn} />
        </svg>
      </div>
    </div>
  );
}
