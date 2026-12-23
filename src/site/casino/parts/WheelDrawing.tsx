import { memo } from 'react';

const POCKETS = 36;
const SLICE = 360 / POCKETS;
/** Pocket numbers after the six lime ones, mixed like on a real wheel. */
const others = [27, 13, 36, 11, 30, 8, 23, 10, 16, 33, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 26, 15, 32, 19, 21, 34, 17, 25, 24];
let next = 0;
const pockets = Array.from({ length: POCKETS }, (_, index) => (index % 6 ? { number: others[next++], lime: false } : { number: index / 6 + 1, lime: true }));

const at = (radius: number, degrees: number) => {
  const angle = (degrees * Math.PI) / 180;
  return `${(radius * Math.cos(angle)).toFixed(2)} ${(radius * Math.sin(angle)).toFixed(2)}`;
};
const slice = (inner: number, outer: number, from: number, to: number) => `M${at(outer, from)}A${outer} ${outer} 0 0 1 ${at(outer, to)}L${at(inner, to)}A${inner} ${inner} 0 0 0 ${at(inner, from)}Z`;

/** Roulette wheel from above, 200 by 200 around the middle. Number 1 is at three o'clock, 2 comes 60 degrees later, and so on. */
export const WheelDrawing = memo(function WheelDrawing({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="-100 -100 200 200" className={className}>
      <defs>
        <radialGradient id="wheel-wood" gradientUnits="userSpaceOnUse" cx="-20" cy="-25" r="85">
          <stop offset="0" stopColor="#4a1d16" />
          <stop offset="1" stopColor="#1d0a09" />
        </radialGradient>
        <radialGradient id="wheel-shade" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="86">
          <stop offset="0.6" stopColor="#000" stopOpacity="0.55" />
          <stop offset="0.75" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.35" />
        </radialGradient>
        <linearGradient id="wheel-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff8e8" />
          <stop offset="0.5" stopColor="#c9b68c" />
          <stop offset="1" stopColor="#7d6a45" />
        </linearGradient>
      </defs>
      <circle r="86" fill="#0b0e15" />
      {pockets.map(({ number, lime }, index) => {
        const middle = index * SLICE;
        return (
          <g key={index}>
            <path d={slice(52, 86, middle - SLICE / 2, middle + SLICE / 2)} fill={lime ? 'var(--color-lime)' : index % 2 ? 'var(--color-suit)' : '#171a23'} />
            <text transform={`rotate(${middle}) translate(78) rotate(90)`} textAnchor="middle" dominantBaseline="central" className="font-display" fontSize={lime ? 9.5 : 7} fill={lime ? 'var(--color-ink)' : '#f6f0e2'}>
              {number}
            </text>
          </g>
        );
      })}
      <circle r="86" fill="url(#wheel-shade)" />
      {pockets.map((_, index) => (
        <path key={index} d={`M${at(52, (index + 0.5) * SLICE)}L${at(86, (index + 0.5) * SLICE)}`} stroke="#d9c9a2" strokeWidth="0.55" />
      ))}
      <circle r="70" fill="none" stroke="#d9c9a2" strokeWidth="0.5" />
      <circle r="86" fill="none" stroke="url(#wheel-metal)" strokeWidth="1.4" />
      <circle r="52" fill="url(#wheel-wood)" stroke="url(#wheel-metal)" strokeWidth="1.6" />
      {Array.from({ length: 8 }, (_, index) => (
        <path key={index} transform={`rotate(${index * 45})`} d="M10 -1.2L46 -0.3L46 0.3L10 1.2Z" fill="#c9b68c" opacity="0.5" />
      ))}
      <circle r="21" fill="url(#wheel-metal)" />
      <circle r="16" fill="#2a100d" />
      {[0, 90, 180, 270].map((turn) => (
        <g key={turn} transform={`rotate(${turn})`}>
          <path d="M0 -2.2H27V2.2H0Z" fill="url(#wheel-metal)" />
          <circle cx="28" r="4" fill="url(#wheel-metal)" />
        </g>
      ))}
      <circle r="7.5" fill="url(#wheel-metal)" />
    </svg>
  );
});
