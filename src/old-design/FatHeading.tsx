'use client';

import { type CSSProperties, Fragment, useRef } from 'react';
import { cn } from '@/lib/utils';
import { segment, useProgress } from './useProgress';

const THIN = 0.2;
const FAT = 0.72;

/** Splits "Ads are a *bet*" into thin and fat runs. */
const runs = (line: string) => line.split('*').map((text, i) => ({ text, fat: i % 2 === 1 }));

/** Rough width in em, always a little generous so a line never leaves the screen. */
const lineWidth = (line: string) =>
  runs(line).reduce((sum, { text, fat }) => {
    const chars = [...text.toUpperCase()].reduce((n, c) => n + (/[MW]/.test(c) ? 1.6 : /[I.,’'!]/.test(c) ? 0.6 : 1), 0);
    return sum + chars * (fat ? FAT : THIN);
  }, 0);

type Props = {
  /** One string per line. Words between *stars* are set fat. */
  lines: string[];
  /** h2 animates on its own; h1 and p follow --f from a parent. */
  as?: 'h1' | 'h2' | 'p';
  max?: string;
  center?: boolean;
  /** Color class for the fat words. */
  accent?: string;
  className?: string;
};

/** Headline in two weights: the words that matter swell from thin to fat as they scroll in. */
export function FatHeading({ lines, as: Tag = 'h2', max, center, accent, className }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  useProgress(ref, (p) => ref.current?.style.setProperty('--f', segment(p, 0, 1).toFixed(3)), {
    start: 'top 95%',
    end: 'top 45%',
  });
  const style = { '--units': Math.max(...lines.map(lineWidth)).toFixed(2), '--max': max } as CSSProperties;
  return (
    <Tag ref={Tag === 'h2' ? ref : undefined} style={style} className={cn('fat-heading', center && 'center', className)}>
      <span>
        {lines.map((line) => (
          <Fragment key={line}>
            <span className="line">
              {runs(line).map(({ text, fat }, i) => (
                <span key={i} className={fat ? cn('fat', accent) : 'thin'}>
                  {text}
                </span>
              ))}
            </span>{' '}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
