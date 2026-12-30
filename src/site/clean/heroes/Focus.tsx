import { layer, OnPhoto, useHeroMotion, type HeroMotion } from './shared';

/** Many candidates, one choice: the photo loses its color and its sharpness, only she keeps both. */
export function Focus({ middle }: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    motion.fromTo(find('blur'), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.02).fromTo(find('blur'), { '--size': '1.9' }, { '--size': '1', duration: 0.55, ease: 'power2.out' }, 0.02);
  });
  // The oval lies around her in the photo; it reaches beyond the photo, so the whole wall changes.
  return (
    <div ref={root} className={layer}>
      <OnPhoto middle={middle}>
        <span data-blur className="absolute -inset-[60%] opacity-0 brightness-100 backdrop-blur-[6px] backdrop-brightness-[0.5] backdrop-grayscale [mask-image:radial-gradient(ellipse_calc(9.5%*var(--size,1.9))_calc(27%*var(--size,1.9))_at_63.8%_50%,transparent_72%,#000)]" />
      </OnPhoto>
    </div>
  );
}
