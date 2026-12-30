import { useHeroMotion, type HeroMotion } from './shared';

/** A satin ribbon is laid around the screen like around a present, then the bow is tied. */
export function Ribbon({}: HeroMotion) {
  const root = useHeroMotion((motion, find) => {
    const [across, down, bow] = [find('across'), find('down'), find('bow')];
    motion
      .fromTo(across, { scaleX: 0 }, { scaleX: 1, duration: 0.22, ease: 'power2.inOut' }, 0.27)
      .fromTo(down, { scaleY: 0 }, { scaleY: 1, duration: 0.2, ease: 'power2.inOut' }, 0.42)
      .set(bow, { autoAlpha: 1 }, 0.58)
      .fromTo(find('loop'), { svgOrigin: '0 0', scale: 0, rotation: (index) => (index % 2 ? 60 : -60) }, { scale: 1, rotation: 0, stagger: 0.05, duration: 0.2, ease: 'back.out(1.6)' }, 0.58)
      .fromTo(find('knot'), { svgOrigin: '0 0', scale: 0 }, { scale: 1, duration: 0.1, ease: 'back.out(2)' }, 0.8);
  });
  const satin = 'bg-[linear-gradient(var(--way),#c9b28f,#fff6e4_16%,#ecdcbd_38%,#fffaf0_56%,#dcc7a2_80%,#b99d76)] shadow-[0_0.6rem_1.6rem_rgb(60_0_20/0.45)]';
  return (
    <div ref={root} className="absolute inset-0 overflow-hidden motion-reduce:hidden [--x:50%] [--y:27%] lg:[--x:28%] lg:[--y:50%]">
      <span data-across className={`absolute inset-x-0 top-(--y) h-[3.4rem] origin-left -translate-y-1/2 scale-x-0 lg:h-[7vw] ${satin}`} style={{ '--way': '180deg' } as React.CSSProperties} />
      <span data-down className={`absolute inset-y-0 left-(--x) w-[3.4rem] origin-top -translate-x-1/2 scale-y-0 lg:w-[7vw] ${satin}`} style={{ '--way': '90deg' } as React.CSSProperties} />
      <svg data-bow viewBox="-300 -230 600 460" className="invisible absolute top-(--y) left-(--x) w-[19rem] -translate-1/2 overflow-visible drop-shadow-[0_1.2rem_1.4rem_rgb(60_0_20/0.5)] lg:w-[38vw]">
        <defs>
          <linearGradient id="bow-light" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fffaf0" />
            <stop offset="0.45" stopColor="#ecd9b6" />
            <stop offset="0.7" stopColor="#fff3dc" />
            <stop offset="1" stopColor="#b8996c" />
          </linearGradient>
          <linearGradient id="bow-shade" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#8f7148" />
            <stop offset="1" stopColor="#e4cfa8" />
          </linearGradient>
        </defs>
        {[-1, 1].map((side) => (
          <g key={`tail${side}`} data-loop>
            <path transform={`scale(${side} 1)`} d="M0 0C46 60 60 130 118 204L156 168 186 212C164 120 110 50 34 -8Z" fill="url(#bow-light)" />
          </g>
        ))}
        {[-1, 1].map((side) => (
          <g key={side} data-loop>
            <g transform={`scale(${side} 1)`}>
              <path d="M0 0C60 -120 190 -190 262 -140C318 -96 280 40 214 66C140 92 50 40 0 0Z" fill="url(#bow-light)" />
              <path d="M22 -4C86 -70 176 -118 226 -92C262 -70 238 10 196 26C140 44 70 22 22 -4Z" fill="url(#bow-shade)" />
              <path d="M0 0C70 -34 130 -46 190 -40M0 0C70 4 120 18 172 26" fill="none" stroke="#8f7148" strokeWidth="3" opacity="0.5" />
            </g>
          </g>
        ))}
        <rect data-knot x="-42" y="-38" width="84" height="78" rx="22" fill="url(#bow-light)" />
      </svg>
    </div>
  );
}
