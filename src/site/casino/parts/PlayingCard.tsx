import type { ReactNode } from 'react';
import { Suit } from './Suit';
import { isRed, type SuitName } from './suits';

/** A playing card with a letter of our own. Fills its box; the letter grows with it. */
export function PlayingCard({ letter, suit, children, className = '' }: { letter: string; suit: SuitName; children?: ReactNode; className?: string }) {
  return (
    <div className={`@container relative size-full overflow-hidden rounded-[clamp(0.75rem,1.2vw,1.25rem)] bg-cream shadow-[0_0.6rem_1.6rem_rgb(0_0_0/0.4)] ${isRed(suit) ? 'text-suit' : 'text-ink'} ${className}`}>
      <Suit name={suit} className="absolute top-[7cqw] left-[7cqw] size-[17cqw]" />
      {!children && <Suit name={suit} className="absolute right-[7cqw] bottom-[7cqw] size-[17cqw] rotate-180" />}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span aria-hidden className="font-display text-[78cqw] leading-[1.05]">
          {letter}
        </span>
        {children}
      </div>
    </div>
  );
}
