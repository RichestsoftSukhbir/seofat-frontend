import type { CSSProperties, Ref } from 'react';

/** Places of the dots on a face of 3 by 3 fields, for one to six. */
const dots = [[4], [2, 6], [2, 4, 6], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
/** Where each number sits on the die, as turns around x and y. */
export const sides = [[0, 0], [0, 90], [90, 0], [-90, 0], [0, -90], [0, 180]];

export function Dots({ count, className }: { count: number; className: string }) {
  return (
    <span className="grid size-full grid-cols-3 grid-rows-3 place-items-center p-[13%]">
      {Array.from({ length: 9 }, (_, place) => (
        <i key={place} className={dots[count - 1].includes(place) ? `size-[72%] rounded-full ${className}` : ''} />
      ))}
    </span>
  );
}

/** Red die in 3D. Its size is --die, set on a parent; the parent also needs `preserve-3d`. Turn it with rotationX and rotationY. */
export function DieCube({ ref }: { ref?: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className="relative size-full [transform-style:preserve-3d]">
      {sides.map(([x, y], index) => (
        <div key={index} style={{ '--turn': `rotateX(${x}deg) rotateY(${y}deg)` } as CSSProperties} className="absolute inset-0 [transform-style:preserve-3d] [transform:var(--turn)]">
          {/* The flat core closes the round corners. */}
          <div className="absolute inset-[8%] bg-[#8d0a1e] [transform:translateZ(calc(var(--die)*0.47))]" />
          <div className="absolute inset-0 rounded-[17%] bg-[radial-gradient(circle_at_32%_26%,#ee3350,var(--color-suit)_52%,#9c0c20)] shadow-[inset_0_0_calc(var(--die)*0.07)_rgb(80_0_10/0.55)] [transform:translateZ(calc(var(--die)*0.5))]">
            <Dots count={index + 1} className="bg-cream shadow-[inset_0_0.18rem_0.3rem_rgb(60_10_16/0.45)]" />
          </div>
        </div>
      ))}
    </div>
  );
}
