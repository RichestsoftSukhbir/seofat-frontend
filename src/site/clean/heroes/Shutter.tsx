import { OnPhoto, useHeroMotion, type HeroMotion } from './shared';

const blades = [0, 1, 2, 3, 4, 5, 6, 7];

/** The shutter of a camera closes over the picture, the flash goes off, and it opens again with the ring light on. */
export function Shutter({ middle }: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    const [iris, blade, flash] = [find('iris'), find('blade'), find('flash')];
    motion
      .set(iris, { autoAlpha: 1 }, 0.1)
      .fromTo(iris, { rotation: 0 }, { rotation: 80, duration: 0.36, ease: 'power1.inOut' }, 0.1)
      .fromTo(blade, { yPercent: -48 }, { yPercent: 0, duration: 0.36, ease: 'power2.inOut' }, 0.1)
      .to(flash, { opacity: 1, duration: 0.025 }, 0.48)
      .to(flash, { opacity: 0, duration: 0.16, ease: 'power2.out' }, 0.52)
      .set(find('glow'), { opacity: 1 }, 0.5)
      .to(iris, { rotation: 0, duration: 0.34, ease: 'power2.inOut' }, 0.54)
      .to(blade, { yPercent: -48, duration: 0.34, ease: 'power2.inOut' }, 0.54)
      .set(iris, { autoAlpha: 0 }, 0.88)
      .fromTo(find('glow'), { scale: 0.96 }, { scale: 1.1, duration: 0.3 }, 0.66);
  });
  return (
    <div ref={root} className="absolute inset-0 overflow-hidden motion-reduce:hidden">
      <OnPhoto middle={middle} light>
        <span data-glow className="absolute top-[15%] left-[92.8%] aspect-square w-[46%] -translate-1/2 rounded-full bg-[radial-gradient(rgb(255_255_255/0.5),rgb(180_210_255/0.35)_26%,transparent_66%)] opacity-0" />
      </OnPhoto>
      <div data-iris className="invisible absolute top-1/2 left-1/2 size-0">
        {blades.map((blade) => (
          <span key={blade} className="absolute" style={{ transform: `rotate(${blade * 45}deg)` }}>
            <span data-blade className="absolute bottom-0 left-[-150vmax] block h-[150vmax] w-[300vmax] border-b-2 border-white/25 bg-[linear-gradient(0deg,#272c3a,#10131c_16vmax,#0a0c13_60vmax)] shadow-[0_0_2rem_rgb(0_0_0/0.8)]" />
          </span>
        ))}
      </div>
      <div data-flash className="absolute inset-0 bg-white opacity-0" />
    </div>
  );
}
