import { type PointerEvent, useState } from 'react';
import { weeks } from './sample-leads';

const top = 40;
const x = (week: number) => (week / (weeks.length - 1)) * 100;
const line = (kind: number) =>
  weeks.reduce((path, week, index) => {
    const y = top - week[kind];
    if (!index) return `M0 ${y}`;
    const middle = (x(index - 1) + x(index)) / 2;
    return `${path}C${middle} ${top - weeks[index - 1][kind]} ${middle} ${y} ${x(index)} ${y}`;
  }, '');
const lines = [line(0), line(1), line(2)];

/** The three stages of a lead, always in the same colors. */
export const stageColors = ['#a3abb8', 'var(--color-sky)', 'var(--color-lime)'];

/** Leads of every week, one line for each stage. Drawn up to `now`; the pointer shows the numbers of a week. */
export function WeekChart({ now, stages }: { now: number; stages: string[] }) {
  const [over, setOver] = useState<number>();
  const shown = over === undefined ? undefined : Math.min(over, now);

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    setOver(Math.max(0, Math.min(weeks.length - 1, Math.round(((event.clientX - left) / width) * (weeks.length - 1)))));
  };

  return (
    <div aria-hidden className="flex min-h-0 flex-1 gap-[0.8em]">
      <div className="flex flex-col justify-between pb-[1.35em] text-right text-[0.8em] leading-none text-white/60 tabular-nums">
        <span>40</span>
        <span>20</span>
        <span>0</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col pt-[0.35em] pr-[0.5em]">
        <div onPointerMove={follow} onPointerLeave={() => setOver(undefined)} className="relative flex-1">
          {[0, 50, 100].map((y) => (
            <span key={y} style={{ top: `${y}%` }} className="absolute inset-x-0 h-px bg-white/10" />
          ))}
          <svg viewBox={`0 0 100 ${top}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible transition-[clip-path] duration-1000 ease-out" style={{ clipPath: `inset(-10% ${100 - x(now)}% -10% -2%)` }}>
            <defs>
              <linearGradient id="week-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--color-lime)" stopOpacity="0.34" />
                <stop offset="1" stopColor="var(--color-lime)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`${lines[2]}V${top}H0Z`} fill="url(#week-fill)" />
            {lines.map((d, kind) => (
              <path key={d} d={d} fill="none" stroke={stageColors[kind]} strokeWidth={kind === 2 ? 3 : 2} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          {weeks.map((week, index) => {
            const here = index === (shown ?? now);
            return (
              <span key={index} style={{ left: `${x(index)}%` }} className={`pointer-events-none absolute inset-y-0 transition-opacity duration-200 ${here ? (shown === undefined ? 'delay-700' : '') : 'opacity-0'}`}>
                <span className="absolute inset-y-0 w-px bg-white/30" />
                {week.map((value, kind) => (
                  <span key={kind} style={{ top: `${100 - (value / top) * 100}%`, background: stageColors[kind] }} className="absolute size-[0.7em] -translate-1/2 rounded-full ring-2 ring-[#10151f]" />
                ))}
              </span>
            );
          })}
          {shown !== undefined && (
            <div style={{ left: `${x(shown)}%` }} className={`pointer-events-none absolute top-0 z-10 rounded-[0.7em] bg-white px-[0.9em] py-[0.6em] text-[0.88em] whitespace-nowrap text-ink shadow-xl ${shown > 3 ? '-ml-[0.9em] -translate-x-full' : 'ml-[0.9em]'}`}>
              <strong className="font-semibold">Week {shown + 1}</strong>
              {stages.map((stage, kind) => (
                <span key={stage} className="mt-[0.2em] flex items-center gap-[0.5em]">
                  <span style={{ background: stageColors[kind] }} className="h-[0.2em] w-[0.9em] rounded-full" />
                  {stage}
                  <span className="ml-auto pl-[1em] font-semibold tabular-nums">{weeks[shown][kind]}</span>
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="relative mt-[0.5em] h-[1em] text-[0.8em] leading-none text-white/60 tabular-nums">
          {weeks.map((_, index) => (
            <span key={index} style={{ left: `${x(index)}%` }} className="absolute -translate-x-1/2">
              {index + 1}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
