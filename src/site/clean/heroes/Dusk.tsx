import { OnPhoto, useHeroMotion, type HeroMotion } from './shared';

/** The windows of the paper houses in the photo: left, top, width, height in its pixels. The last one is the house in the hand. */
const windows = [[581, 863, 19, 37], [617, 864, 18, 17], [694, 889, 33, 42], [790, 847, 27, 52], [839, 847, 38, 54], [981, 888, 42, 41], [1155, 901, 20, 27], [1195, 895, 23, 33], [1334, 885, 42, 44], [1501, 852, 24, 34], [934, 394, 34, 39], [985, 416, 25, 38]];

/** Evening falls over the little town, and in one house after the other the light goes on. The last one is yours. */
export function Dusk({ middle }: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    motion.fromTo(find('night'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.06);
    motion.fromTo(find('moon'), { yPercent: 160, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, 0.3);
    find('window').forEach((light, index) => motion.to(light, { opacity: 1, duration: 0.03 }, 0.36 + index * 0.042));
  });
  return (
    <div ref={root} className="absolute inset-0 overflow-hidden motion-reduce:hidden">
      <div data-night className="absolute inset-0 bg-[linear-gradient(rgb(14_22_78/0.84),rgb(40_34_104/0.66)_60%,rgb(74_42_96/0.5))] opacity-0" />
      <div data-moon className="absolute top-[16%] left-[18%] aspect-square w-20 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fffdf2,#ffeec2_60%,#f2d28d)] opacity-0 shadow-[0_0_5rem_1.4rem_rgb(255_226_160/0.4)] lg:left-[22%] lg:w-[9vw]" />
      <OnPhoto middle={middle}>
        {windows.map(([x, y, width, height]) => (
          <span key={`${x}${y}`} data-window className="absolute bg-[#ffd873] opacity-0 shadow-[0_0_0.5cqmax_0.15cqmax_#ffc247,0_0_2.4cqmax_0.9cqmax_rgb(255_170_50/0.6)]" style={{ left: `${x / 15.36}%`, top: `${y / 10.24}%`, width: `${width / 15.36}%`, height: `${height / 10.24}%` }} />
        ))}
      </OnPhoto>
    </div>
  );
}
