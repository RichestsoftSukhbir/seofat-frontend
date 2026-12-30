import { OnPhoto, useHeroMotion, type HeroMotion } from './shared';

/** Four stage lights: place above the picture in %, first angle, color, time of one swing. */
const lights = [
  { x: 8, from: -30, to: -58, color: '255 120 210', time: 5 },
  { x: 34, from: 24, to: -41, color: '184 251 60', time: 6.5 },
  { x: 62, from: -22, to: -14, color: '255 214 130', time: 4.4 },
  { x: 96, from: 34, to: 21, color: '150 130 255', time: 5.8 },
];

/** The hall gets dark and the stage lights swing around until all of them meet on the ringmaster. */
export function Beams({ middle }: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    motion.fromTo(find('dark'), { opacity: 0 }, { opacity: 0.85, duration: 0.3 }, 0.05);
    motion.to(find('dark'), { opacity: 0.1, duration: 0.2 }, 0.62);
    find('light').forEach((light, index) => {
      const { from, to } = lights[index];
      motion.fromTo(light, { rotation: from, opacity: 0.35 }, { rotation: -from * 1.3, opacity: 0.9, duration: 0.4, ease: 'sine.inOut' }, 0.02).to(light, { rotation: to, duration: 0.36, ease: 'power2.inOut' }, 0.46);
    });
    motion.fromTo(find('spot'), { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.14 }, 0.74);
  });
  return (
    <div ref={root} className="absolute inset-0 overflow-hidden motion-reduce:hidden">
      <div data-dark className="absolute inset-0 bg-[#241038] opacity-0 mix-blend-multiply" />
      <OnPhoto middle={middle} light>
        <span data-spot className="absolute top-[91%] left-[74%] h-[26%] w-[56%] -translate-1/2 rounded-[50%] bg-[radial-gradient(rgb(255_240_200/0.55),transparent_66%)] opacity-0" />
        {lights.map(({ x, color, time }) => (
          <span key={x} data-light className="absolute top-[-14%] h-[150%] w-0 origin-top" style={{ left: `${x}%` }}>
            <span className="absolute top-0 left-0 block h-full w-[34cqmax] origin-top -translate-x-1/2 [clip-path:polygon(47%_0,53%_0,100%_100%,0_100%)]" style={{ background: `linear-gradient(rgb(${color} / 0.6), rgb(${color} / 0.14) 55%, transparent 92%)`, animation: `swing-light ${time}s ease-in-out infinite alternate` }} />
          </span>
        ))}
      </OnPhoto>
    </div>
  );
}
