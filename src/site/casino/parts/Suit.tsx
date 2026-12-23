import { type SuitName, suits } from './suits';

export function Suit({ name, className }: { name: SuitName; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      <path fill="currentColor" d={suits[name]} />
    </svg>
  );
}
