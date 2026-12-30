import { drawn, OnPhoto, useHeroMotion, type HeroMotion } from './shared';

/** A marker crosses out the empty chairs and circles the right one. */
export function Pick({ middle }: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    const lines = find('line');
    [0.24, 0.3, 0.38, 0.44, 0.52, 0.8].forEach((at, index) => motion.to(lines[index], { strokeDashoffset: 0, duration: index === 4 ? 0.26 : index === 5 ? 0.12 : 0.07, ease: 'power1.inOut' }, at));
  });
  const marker = { fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, pathLength: 1, style: drawn };
  return (
    <div ref={root} className="absolute inset-0 overflow-hidden motion-reduce:hidden">
      <OnPhoto middle={middle}>
        <svg viewBox="0 0 1536 1024" className="absolute inset-0 size-full overflow-visible">
          <g stroke="#fff" strokeWidth="20">
            <path data-line d="M672 388C742 520 806 640 912 862" {...marker} />
            <path data-line d="M930 372C860 520 772 690 660 880" {...marker} />
            <path data-line d="M1428 400C1462 520 1500 640 1536 760" {...marker} />
            <path data-line d="M1560 390C1520 540 1476 690 1424 850" {...marker} />
          </g>
          <path data-line d="M1290 -14C1100 -30 976 190 962 500C948 830 1070 1012 1236 1006C1430 1000 1500 760 1482 450C1466 160 1370 -30 1190 26" stroke="var(--color-lime)" strokeWidth="22" {...marker} />
          <path data-line d="M190 560L320 710L590 340" stroke="var(--color-lime)" strokeWidth="34" className="max-lg:hidden" {...marker} />
        </svg>
      </OnPhoto>
    </div>
  );
}
