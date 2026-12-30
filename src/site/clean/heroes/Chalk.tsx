import { drawn, useHeroMotion, type HeroMotion } from './shared';

/** Drawings on the board in the order in which they are drawn. */
const drawings = [
  // a curve that goes up
  'M70 90V400H470', 'M92 372C170 366 190 300 250 292S330 190 372 176S430 110 462 84', 'M418 82L464 82L462 130',
  // light bulb
  'M640 232C590 200 586 110 660 92C742 84 768 172 716 216C704 228 702 242 702 256H648C648 244 648 238 640 232Z', 'M652 276H700M660 296H692', 'M672 60V34M584 104L560 88M764 104L790 88M570 180H540M782 180H812',
  // graduation cap
  'M560 470L690 418L820 470L690 522Z', 'M620 496V556C660 584 720 584 760 556V496', 'M820 470V546M810 546H830L826 584H814Z',
  // magnifying glass
  'M150 480A56 56 0 1 1 149 479Z', 'M190 612L254 676',
  // star and ticks
  'M390 498L408 540L454 544L419 574L430 618L390 594L350 618L361 574L326 544L372 540Z', 'M520 640L546 668L600 602',
];
const lime = [1, 2, 12];

/** The green wall is a blackboard: chalk draws a lesson about growth on it. */
export function Chalk({}: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    find('chalk').forEach((line, index, all) => motion.to(line.querySelectorAll('path'), { strokeDashoffset: 0, duration: 0.09, ease: 'power1.inOut' }, 0.24 + (index / all.length) * 0.64));
  });
  return (
    <div ref={root} className="absolute inset-0 motion-reduce:hidden">
      <svg viewBox="0 0 860 720" className="absolute max-lg:inset-x-5 max-lg:top-20 max-lg:h-[36svh] max-lg:w-[calc(100%-2.5rem)] lg:top-[13svh] lg:left-12 lg:h-[80svh] lg:w-[50vw]" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {drawings.map((line, index) => (
          <g key={line} data-chalk stroke={lime.includes(index) ? '#c9ff66' : '#f3f2e6'}>
            <path d={line} pathLength="1" strokeWidth="7" opacity="0.82" style={drawn} />
            <path d={line} pathLength="1" strokeWidth="3" opacity="0.55" transform="translate(3 -3)" style={drawn} />
          </g>
        ))}
      </svg>
    </div>
  );
}
