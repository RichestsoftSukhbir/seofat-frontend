'use client';

import { type MotionValue, type Variants } from 'motion/react';
import * as m from 'motion/react-m';

const INK = 'var(--color-ink)';
const PALE = '#d9dce3';
const smooth = [0.16, 1, 0.3, 1] as const;
const lifted = { filter: 'drop-shadow(0 5px 5px rgb(21 25 35 / 0.3))' };

/** Moves with the tilt of the card, so it seems to float above the paper. */
export type Depth = { x: MotionValue<number>; y: MotionValue<number> };
type Props = { front: Depth };

/** A bar that writes itself from left to right. */
function Line({ x, y, width, height = 6, fill = PALE, delay = 0 }: { x: number; y: number; width: number; height?: number; fill?: string; delay?: number }) {
  const write: Variants = { rest: { scaleX: 1 }, active: { scaleX: [0, 1], transition: { duration: 0.45, delay, ease: smooth } } };
  return <m.rect x={x} y={y} width={width} height={height} rx={height / 2} fill={fill} variants={write} style={{ originX: 0 }} />;
}

/** An ad in a browser. The big mouse arrow comes down and clicks it. */
function Ppc({ front }: Props) {
  return (
    <>
      <g style={lifted}>
        <rect x="4" y="10" width="140" height="96" rx="10" fill="#fff" />
        <path d="M4 26V20a10 10 0 0 1 10-10h120a10 10 0 0 1 10 10v6z" fill={INK} />
        <circle cx="15" cy="18" r="2.6" fill="var(--color-coral)" />
        <circle cx="24" cy="18" r="2.6" fill="var(--color-sun)" />
        <circle cx="33" cy="18" r="2.6" fill="var(--color-lime)" />
        <rect x="14" y="36" width="42" height="42" rx="6" fill="var(--color-sun)" />
        <path d="m14 72 14-16 10 10 6-6 12 12v0a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z" fill="var(--color-coral)" />
        <circle cx="45" cy="47" r="5" fill="#fff" />
        <rect x="64" y="38" width="68" height="9" rx="3" fill={INK} />
        <rect x="64" y="54" width="58" height="6" rx="3" fill={PALE} />
        <rect x="64" y="66" width="46" height="6" rx="3" fill={PALE} />
      </g>
      <m.rect
        x="14" y="84" width="118" height="16" rx="8" fill="var(--color-lime)" stroke={INK} strokeWidth="2.5"
        variants={{ rest: { scale: 1 }, active: { scale: [1, 1, 0.92, 1.05, 1], transition: { duration: 0.9, times: [0, 0.45, 0.58, 0.78, 1] } } }}
      />
      <m.g style={front}>
        <m.g variants={{ rest: { x: 0, y: 0, rotate: 0 }, active: { x: [0, -30, -30, -30], y: [0, 2, 6, 2], rotate: -8, transition: { duration: 0.9, times: [0, 0.45, 0.58, 0.8] } } }} style={lifted}>
          <path d="M112 62v52l13-11 9 20 12-5-9-20h17z" fill={INK} stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
        </m.g>
      </m.g>
    </>
  );
}

/** A map seen from the side. The pin jumps and lands. */
function Local({ front }: Props) {
  return (
    <>
      <g style={lifted}>
        <path d="M30 56h100l28 52a5 5 0 0 1-5 7H7a5 5 0 0 1-5-7z" fill="#cfe9f5" />
        <path d="M30 56h22l-12 59H7a5 5 0 0 1-5-7z" fill="#d7efb0" />
        <path d="M112 56h18l28 52a5 5 0 0 1-5 7h-24z" fill="#ffe2a8" />
        <path d="M53 56 41 115M111 56l18 59M20 76h121M9 97h143" stroke="#fff" strokeWidth="6" />
      </g>
      <m.ellipse
        cx="80" cy="92" rx="38" ry="13" fill="none" stroke="var(--color-coral)" strokeWidth="4"
        variants={{ rest: { scale: 0.45, opacity: 0.55 }, active: { scale: [0.3, 0.3, 1.25], opacity: [0, 1, 0], transition: { duration: 1.1, times: [0, 0.45, 1], repeat: 1 } } }}
      />
      <ellipse cx="80" cy="92" rx="11" ry="4" fill={INK} fillOpacity="0.35" />
      <m.g style={front}>
        <m.g variants={{ rest: { y: 0 }, active: { y: [0, -22, 0, -6, 0], transition: { duration: 0.75, times: [0, 0.35, 0.62, 0.8, 1] } } }}>
          <path d="M80 92C60 68 48 54 48 36a32 32 0 0 1 64 0c0 18-12 32-32 56z" fill="var(--color-coral)" />
          <path d="M80 92c20-24 32-38 32-56A32 32 0 0 0 92 6c8 8 12 18 10 32-2 16-10 34-22 54z" fill="#c94a3c" />
          <ellipse cx="65" cy="22" rx="7" ry="10" fill="#fff" fillOpacity="0.45" transform="rotate(35 65 22)" />
          <circle cx="80" cy="37" r="13" fill="#fff" />
          <circle cx="80" cy="37" r="6" fill={INK} />
        </m.g>
      </m.g>
    </>
  );
}

/** A stack of pages. The top one writes itself and the pencil follows. */
function Content({ front }: Props) {
  return (
    <>
      <rect x="26" y="12" width="104" height="100" rx="6" fill="var(--color-coral)" transform="rotate(9 78 62)" />
      <rect x="24" y="10" width="104" height="100" rx="6" fill="var(--color-sky)" transform="rotate(-6 76 60)" />
      <g style={lifted}>
        <rect x="22" y="8" width="108" height="104" rx="6" fill="#fff" />
      </g>
      <Line x={34} y={20} width={72} height={13} fill={INK} />
      <Line x={34} y={43} width={84} delay={0.12} />
      <Line x={34} y={55} width={76} delay={0.24} />
      <Line x={34} y={67} width={84} height={9} fill="var(--color-lime)" delay={0.36} />
      <Line x={34} y={82} width={80} delay={0.48} />
      <Line x={34} y={94} width={48} delay={0.6} />
      <m.g style={front}>
        <m.g variants={{ rest: { x: 0, y: 0 }, active: { x: [-46, 14, -40, 14, -40, 0], y: [-54, -54, -30, -30, -8, 0], transition: { duration: 1.1 } } }} style={lifted}>
          <g transform="rotate(38 100 98)">
            <path d="M92 26h16v56H92z" fill="var(--color-sun)" stroke={INK} strokeWidth="2.5" />
            <path d="M97.5 27v54M102.5 27v54" stroke={INK} strokeOpacity="0.25" strokeWidth="2" />
            <path d="M92 26v-8a8 8 0 0 1 16 0v8z" fill="var(--color-coral)" stroke={INK} strokeWidth="2.5" />
            <path d="m92 82 8 18 8-18z" fill="#ffe9cc" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="m97 93 3 7 3-7z" fill={INK} />
          </g>
        </m.g>
      </m.g>
    </>
  );
}

function Box({ x, y, size, tape }: { x: number; y: number; size: number; tape: string }) {
  const s = size;
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
      <path d={`M0 ${s * 0.28} ${s * 0.5} ${s * 0.5}V${s * 1.12}L0 ${s * 0.88}z`} fill="#fff" />
      <path d={`M${s} ${s * 0.28} ${s * 0.5} ${s * 0.5}V${s * 1.12}L${s} ${s * 0.88}z`} fill="#d5d8df" />
      <path d={`M0 ${s * 0.28} ${s * 0.5} ${s * 0.04}l${s * 0.5} ${s * 0.24}L${s * 0.5} ${s * 0.5}z`} fill={tape} />
    </g>
  );
}
/** A parcel drops into the cart, and the cart rolls. */
function Ecommerce({ front }: Props) {
  return (
    <>
      <Box x={54} y={26} size={38} tape="var(--color-sky)" />
      <m.g style={front}>
        <m.g variants={{ rest: { y: 0, rotate: 10 }, active: { y: [0, -14, 22], rotate: [10, 16, 0], transition: { duration: 0.5, times: [0, 0.4, 1], ease: 'easeIn' } } }}>
          <Box x={90} y={2} size={34} tape="var(--color-lime)" />
        </m.g>
      </m.g>
      <m.g variants={{ rest: { x: 0 }, active: { x: [0, 0, 10, 0], transition: { duration: 1, times: [0, 0.45, 0.7, 1] } } }} style={lifted}>
        <path d="M38 46h110l-15 44H52z" fill="#fff" fillOpacity="0.9" />
        <path d="M66 47l5 42M88 47l2 42M110 47l-2 42M131 47l-7 42M44 61h98M48 75h90" stroke={INK} strokeWidth="2.5" />
        <path d="M8 24h20l24 66h81l15-44H36" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="64" cy="107" r="9" fill={INK} /><circle cx="64" cy="107" r="3" fill="#fff" />
        <circle cx="122" cy="107" r="9" fill={INK} /><circle cx="122" cy="107" r="3" fill="#fff" />
      </m.g>
    </>
  );
}

/** A question comes in. The answer writes itself and picks one name. */
function Ai({ front }: Props) {
  const star = 'M0-30C4-9 9-4 30 0 9 4 4 9 0 30-4 9-9 4-30 0-9-4-4-9 0-30z';
  return (
    <>
      <g style={lifted}>
        <path d="M58 2h90a10 10 0 0 1 10 10v24H58a10 10 0 0 1-10-10V12A10 10 0 0 1 58 2z" fill={INK} />
        <rect x="62" y="12" width="80" height="5" rx="2.5" fill="#fff" fillOpacity="0.85" />
        <rect x="62" y="23" width="52" height="5" rx="2.5" fill="#fff" fillOpacity="0.45" />
      </g>
      <g style={lifted}>
        <path d="M14 44h112a10 10 0 0 1 10 10v50a10 10 0 0 1-10 10H4V54a10 10 0 0 1 10-10z" fill="#fff" />
      </g>
      <Line x={16} y={55} width={78} delay={0.1} />
      <m.g variants={{ rest: { scale: 1 }, active: { scale: [0, 1.1, 1], transition: { duration: 0.5, delay: 0.3 } } }}>
        <rect x="15" y="67" width="98" height="19" rx="6" fill="var(--color-lime)" stroke={INK} strokeWidth="2.5" />
        <circle cx="27" cy="76.5" r="4.5" fill={INK} />
        <rect x="37" y="73.5" width="64" height="6" rx="3" fill={INK} />
      </m.g>
      <Line x={16} y={95} width={100} delay={0.55} />
      <m.g style={front}>
        <g transform="translate(130 58)">
          <m.g variants={{ rest: { rotate: 0, scale: 1 }, active: { rotate: 180, scale: [1, 1.3, 1], transition: { duration: 0.9, ease: smooth } } }} style={lifted}>
            <path d={star} fill="var(--color-coral)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M0-30C4-9 9-4 30 0H0z" fill="#fff" fillOpacity="0.35" />
          </m.g>
        </g>
      </m.g>
    </>
  );
}

/** A speed dial. The needle swings from slow to fast. */
function Technical({ front }: Props) {
  const swing = { type: 'spring', stiffness: 90, damping: 9 } as const;
  const point = (degrees: number, radius: number) => {
    const a = (degrees * Math.PI) / 180;
    return `${(80 + Math.sin(a) * radius).toFixed(2)} ${(82 - Math.cos(a) * radius).toFixed(2)}`;
  };
  const arc = (from: number, to: number) => `M${point(from, 56)}A56 56 0 0 1 ${point(to, 56)}`;
  return (
    <>
      <g style={lifted}>
        <path d="M4 82a76 76 0 0 1 152 0v20a12 12 0 0 1-12 12H16a12 12 0 0 1-12-12z" fill={INK} />
      </g>
      <g fill="none" strokeWidth="13">
        <path d={arc(-90, -34)} stroke="var(--color-coral)" />
        <path d={arc(-30, 26)} stroke="var(--color-sun)" />
        <path d={arc(30, 90)} stroke="var(--color-lime)" />
      </g>
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={`M${point(i * 15 - 90, 44)}L${point(i * 15 - 90, i % 3 ? 40 : 36)}`} stroke="#fff" strokeOpacity={i % 3 ? 0.4 : 0.9} strokeWidth="2" />
      ))}
      <rect x="54" y="97" width="52" height="7" rx="3.5" fill="#fff" fillOpacity="0.15" />
      <Line x={54} y={97} width={42} height={7} fill="var(--color-lime)" delay={0.1} />
      <m.g style={front}>
        {/* The clear half keeps the turning point in the middle. */}
        <m.g variants={{ rest: { rotate: -48 }, active: { rotate: 62, transition: swing } }}>
          <path d="M76 82 80 32l4 50z" fill="#fff" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
          <path d="m76 82 4 50 4-50z" fill="none" stroke="transparent" strokeWidth="2" strokeLinejoin="round" />
        </m.g>
        <circle cx="80" cy="82" r="9" fill="#fff" />
        <circle cx="80" cy="82" r="4" fill={INK} />
      </m.g>
    </>
  );
}

/** Two playing cards. The chip jumps and turns over. */
function Casino({ front }: Props) {
  const spade = 'M0-13C7-6 13-2 13 4a6 6 0 0 1-11 3c0 3 1 5 4 7H-6c3-2 4-4 4-7a6 6 0 0 1-11-3c0-6 6-10 13-17z';
  return (
    <>
      <m.g variants={{ rest: { rotate: -10 }, active: { rotate: -18, transition: { type: 'spring', stiffness: 160, damping: 9 } } }} style={{ ...lifted, originX: 0.5, originY: 1 }}>
        <rect x="24" y="8" width="66" height="94" rx="8" fill={INK} stroke="#fff" strokeWidth="4" />
        <path d="m57 34 14 21-14 21-14-21z" fill="var(--color-coral)" />
      </m.g>
      <m.g variants={{ rest: { rotate: 7 }, active: { rotate: 15, transition: { type: 'spring', stiffness: 160, damping: 9 } } }} style={{ ...lifted, originX: 0.5, originY: 1 }}>
        <rect x="62" y="8" width="66" height="94" rx="8" fill="#fff" stroke={INK} strokeWidth="2.5" />
        <text x="69" y="29" fontSize="19" fill={INK} style={{ fontFamily: 'var(--font-display)' }}>A</text>
        <path d={spade} fill={INK} transform="translate(95 56) scale(1.5)" />
      </m.g>
      <m.g style={front}>
        <m.g variants={{ rest: { y: 0, scaleX: 1 }, active: { y: [0, -30, 0, -5, 0], scaleX: [1, 0.1, 1, 0.1, 1], transition: { duration: 0.9 } } }} style={lifted}>
          <circle cx="128" cy="86" r="25" fill="var(--color-lime)" stroke={INK} strokeWidth="2.5" />
          <circle cx="128" cy="86" r="20" fill="none" stroke={INK} strokeWidth="6" strokeDasharray="10.5 10.44" />
          <circle cx="128" cy="86" r="13" fill="#fff" stroke={INK} strokeWidth="2.5" />
        </m.g>
      </m.g>
    </>
  );
}

/** An 18+ sign at the door. Its tube flickers on, and the key card swings. */
function Adult({ front }: Props) {
  return (
    <>
      <g style={lifted}>
        <rect x="22" y="2" width="106" height="106" rx="26" fill={INK} />
      </g>
      <m.g variants={{ rest: { opacity: 1 }, active: { opacity: [1, 0.15, 0.8, 0.1, 1], transition: { duration: 0.7, times: [0, 0.15, 0.35, 0.5, 1] } } }}>
        <circle cx="75" cy="55" r="41" fill="none" stroke="var(--color-coral)" strokeWidth="15" strokeOpacity="0.22" />
        <circle cx="75" cy="55" r="41" fill="none" stroke="var(--color-coral)" strokeWidth="6" />
        <text x="75" y="70" textAnchor="middle" fontSize="40" fill="#fff" style={{ fontFamily: 'var(--font-display)' }}>18+</text>
      </m.g>
      <m.g style={front}>
        <m.g variants={{ rest: { rotate: 12 }, active: { rotate: [12, -14, 20, 4, 12], transition: { duration: 1.1 } } }} style={{ ...lifted, originX: 0.5, originY: 0 }}>
          <rect x="112" y="56" width="34" height="54" rx="7" fill="var(--color-lime)" stroke={INK} strokeWidth="2.5" />
          <circle cx="129" cy="66" r="4" fill={INK} />
          <path d="M129 96c-8-6-10-9-10-13a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-2 7-10 13z" fill={INK} />
        </m.g>
      </m.g>
    </>
  );
}

/** A magnet. Letters from new customers fly to it. */
function Leads({ front }: Props) {
  const letters = [
    { x: 104, y: 6, turn: 12 },
    { x: 116, y: 42, turn: -7 },
    { x: 100, y: 80, turn: 6 },
  ];
  return (
    <>
      {letters.map(({ x, y, turn }, index) => (
        <m.g key={y} variants={{ rest: { x: 0, opacity: 1 }, active: { x: [46, 0, -7, 0], opacity: [0, 1, 1, 1], transition: { duration: 0.7, delay: index * 0.14, times: [0, 0.6, 0.8, 1] } } }} style={lifted}>
          <g transform={`rotate(${turn} ${x + 20} ${y + 14})`}>
            <rect x={x} y={y} width="42" height="29" rx="4" fill="#fff" stroke={INK} strokeWidth="2.5" />
            <path d={`m${x + 2} ${y + 3} 19 14 19-14`} fill="none" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        </m.g>
      ))}
      <m.g style={front}>
        <m.g variants={{ rest: { x: 0 }, active: { x: [0, -5, 6, 0], transition: { duration: 0.7 } } }} style={lifted}>
          <path d="M92 10H56a48 48 0 0 0 0 96h36V78H56a20 20 0 0 1 0-40h36z" fill="var(--color-coral)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M72 10h20v28H72zM72 78h20v28H72z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M52 19a39 39 0 0 0-32 26" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="6" strokeLinecap="round" />
        </m.g>
      </m.g>
    </>
  );
}

const pictures = { ppc: Ppc, local: Local, content: Content, ecommerce: Ecommerce, ai: Ai, technical: Technical, casino: Casino, adult: Adult, leads: Leads };
export type ServicePictureName = keyof typeof pictures;

/** Small moving picture of a service. Plays when the element around it becomes "active". */
export function ServicePicture({ name, front, className }: { name: ServicePictureName; front: Depth; className?: string }) {
  const Picture = pictures[name];
  return (
    <svg aria-hidden viewBox="0 0 160 116" className={`overflow-visible ${className}`}>
      <Picture front={front} />
    </svg>
  );
}
