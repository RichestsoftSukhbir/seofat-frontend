import { Photo, useHeroMotion, type HeroMotion } from './shared';

/** One wave, four times as wide as it is long, so it can run without an end. */
const wave = (height: number) => `M0 ${height}C120 ${height * 2.1} 280 ${height * 2.1} 400 ${height}S680 ${-height * 0.1} 800 ${height}S1080 ${height * 2.1} 1200 ${height}S1480 ${-height * 0.1} 1600 ${height}V900H0Z`;
const waves = [
  { color: '#1c7f7a', height: 46, time: 11, end: -69, opacity: 0.75 },
  { color: '#0f5f5e', height: 36, time: 8, end: -70, opacity: 0.88 },
  { color: '', height: 28, time: 6, end: -71, opacity: 1 },
];

/** The picture rolls like a ship, and the sea comes up until it covers everything. */
export function Sea({ image, color, middle }: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    motion.to(find('ship'), { rotation: 3.2, duration: 0.3, ease: 'sine.inOut' }, 0.05).to(find('ship'), { rotation: -3, duration: 0.35, ease: 'sine.inOut' }, 0.35).to(find('ship'), { rotation: 1.5, duration: 0.3, ease: 'sine.inOut' }, 0.7);
    find('wave').forEach((sea, index) => motion.fromTo(sea, { yPercent: 0 }, { yPercent: waves[index].end, duration: 0.86 - index * 0.06, ease: 'power1.in' }, 0.12 + index * 0.05));
  });
  return (
    <div ref={root} className="absolute inset-0 overflow-hidden motion-reduce:hidden" style={{ background: color }}>
      <div data-ship className="absolute inset-0 origin-[60%_120%]">
        <div className="absolute inset-0 scale-[1.07] [transform-origin:70%_12%]">
          <Photo image={image} middle={middle} />
        </div>
      </div>
      {waves.map(({ color: water, height, time, opacity }) => (
        <div key={time} data-wave className="absolute inset-x-0 top-[94%] h-[150%]" style={{ opacity }}>
          <svg viewBox="0 0 1600 900" preserveAspectRatio="none" className="h-full w-[200%] max-lg:w-[400%]" style={{ animation: `sea ${time}s linear infinite` }}>
            <path d={wave(height)} fill={water || color} />
          </svg>
        </div>
      ))}
    </div>
  );
}
