import type { CSSProperties, ReactNode } from 'react';

/** Our own line drawings for the location cards, all 240 x 120 on the same ground. Every line draws itself, then one detail moves. */

const ink = 'opacity-0 [stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset,opacity] duration-1100 ease-in-out group-data-[drawn=true]/live:opacity-100 group-data-[drawn=true]/live:[stroke-dashoffset:0] motion-reduce:opacity-100 motion-reduce:[stroke-dashoffset:0] motion-reduce:transition-none';
const later = 'opacity-0 transition-opacity delay-1200 duration-600 group-data-[drawn=true]/live:opacity-100 motion-reduce:opacity-100 motion-reduce:transition-none';
const moves = 'group-data-[run=false]/live:[animation-play-state:paused] motion-reduce:animate-none';

/** Lines that are drawn one after the other. */
function Lines({ paths, from = 0 }: { paths: string[]; from?: number }) {
  return paths.map((d, i) => <path key={d} d={d} pathLength={1} className={ink} style={{ transitionDelay: `${from + i * 70}ms` }} />);
}

function Scene({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden viewBox="0 0 240 120" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="block w-full">
      {children}
    </svg>
  );
}

/** Height of the bridge cable at x, so that the ropes end exactly on it. */
const cable = (x: number) => {
  const t = (x - 66) / 108;
  return 24 * (1 - t) ** 2 + 280 * t * (1 - t) + 24 * t ** 2;
};
const ropes = [78, 90, 102, 114, 126, 138, 150, 162].map((x) => `M${x} ${cable(x).toFixed(1)}V92`);

function Bridge() {
  return (
    <Scene>
      <Lines paths={['M0 92H240', 'M0 98H240', 'M61 118V24H71V118', 'M169 118V24H179V118', 'M61 42H71M61 60H71M61 78H71', 'M169 42H179M169 60H179M169 78H179']} />
      <Lines from={400} paths={['M66 24Q120 140 174 24', 'M66 24Q46 72 0 84', 'M174 24Q194 72 240 84', ...ropes, 'M50 54V92M36 69V92M22 77V92', 'M190 54V92M204 69V92M218 77V92']} />
      <g className={later}>
        <path d="M14 112q7-5 14 0t14 0M94 112q7-5 14 0t14 0t14 0M190 112q7-5 14 0t14 0" className={`animate-[drift_5s_ease-in-out_infinite_alternate] ${moves}`} />
        <g className={`animate-[cross_9s_linear_infinite] ${moves}`}>
          <path d="M-22 89v-4l4-1 3-4h8l4 4 4 1v4z" fill="currentColor" strokeWidth="1" />
        </g>
      </g>
    </Scene>
  );
}

const windows: [number, number][] = [[24, 74], [34, 88], [24, 102], [58, 56], [70, 70], [58, 84], [70, 98], [108, 62], [120, 72], [132, 62], [104, 96], [136, 104], [166, 70], [178, 84], [166, 98], [200, 88], [212, 102]];

function Tower() {
  return (
    <Scene>
      <Lines
        paths={['M0 118H240', 'M92 118V84H100V50H107V34H113V24H127V34H133V50H140V84H148V118', 'M120 24V5', 'M107 50H133M100 84H140', 'M14 118V62H46V118', 'M46 118V44H82V118', 'M158 118V58L188 44V118', 'M188 118V76H224V118', 'M64 44V32']}
      />
      <g className={later} strokeWidth="3.4">
        {windows.map(([x, y], i) => (
          <path key={`${x}-${y}`} d={`M${x} ${y}v6`} className={`animate-[lamp_6s_ease-in-out_infinite] ${moves}`} style={{ animationDelay: `${((i * 7) % 17) * -0.36}s` } as CSSProperties} />
        ))}
      </g>
    </Scene>
  );
}

const blades = Array.from({ length: 12 }, (_, i) => i * 30);

function Ranch() {
  return (
    <Scene>
      <Lines
        paths={['M0 118H240', 'M24 118V78L33 60L62 46L91 60L100 78V118', 'M18 82L30 58L62 42L94 58L106 82', 'M46 118V90H78V118', 'M46 90L78 118M78 90L46 118', 'M62 57l2.6 5.4 6 .8-4.4 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9-4.4-4.1 6-.8z', 'M172 44L154 118M172 44L190 118', 'M168 62H176M163 82H181M158 102H186', 'M168 62L181 82L158 102M176 62L163 82L186 102', 'M112 102H152M112 110H150M192 102H240M194 110H240', 'M120 97V118M138 97V118M206 97V118M224 97V118', 'M172 40H204M204 40L214 32V48Z']}
      />
      <g className={later}>
        <g className={`origin-[172px_40px] animate-[spin_9s_linear_infinite] ${moves}`}>
          <circle cx="172" cy="40" r="28" />
          {blades.map((turn) => (
            <path key={turn} d="M172 33L169 15H175Z" transform={`rotate(${turn} 172 40)`} strokeWidth="1.8" />
          ))}
          <circle cx="172" cy="40" r="4" fill="currentColor" />
        </g>
      </g>
    </Scene>
  );
}

function Palms() {
  return (
    <Scene>
      <Lines paths={['M0 92H240', 'M92 92A28 28 0 0 1 148 92', 'M120 54V45M98 61L92 54M142 61L148 54M85 78L76 74M155 78L164 74']} />
      <g className={`origin-[196px_118px] animate-[sway_5s_ease-in-out_infinite_alternate] ${moves}`}>
        <Lines from={300} paths={['M192 118Q200 78 190 40', 'M200 118Q207 78 190 40', 'M190 40Q172 24 154 38Q172 34 190 40', 'M190 40Q178 38 162 58Q178 48 190 40', 'M190 40Q184 18 164 14Q180 24 190 40', 'M190 40Q196 16 216 14Q200 24 190 40', 'M190 40Q210 26 228 42Q210 36 190 40', 'M190 40Q204 40 216 62Q202 50 190 40']} />
      </g>
      <g className={`origin-[42px_118px] animate-[sway_4s_ease-in-out_-2s_infinite_alternate] ${moves}`}>
        <Lines from={500} paths={['M38 118Q34 92 46 66', 'M45 118Q41 92 46 66', 'M46 66Q32 54 18 64Q32 62 46 66', 'M46 66Q36 66 26 82Q38 74 46 66', 'M46 66Q42 48 28 46Q40 54 46 66', 'M46 66Q50 48 64 46Q52 54 46 66', 'M46 66Q60 56 72 68Q60 62 46 66', 'M46 66Q58 68 64 84Q54 74 46 66']} />
      </g>
      <g className={later}>
        <path d="M70 101q7-5 14 0t14 0t14 0t14 0M112 111q7-5 14 0t14 0t14 0M150 101q7-5 14 0t14 0" className={`animate-[drift_4s_ease-in-out_infinite_alternate] ${moves}`} />
      </g>
    </Scene>
  );
}

export const scenes = { bridge: Bridge, tower: Tower, ranch: Ranch, palms: Palms };
