import type { IconName } from './icon-names';

/** One Hugeicons icon, in the current text color. Decorative: the text beside it carries the meaning. */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" className={className}>
      <use href={`/assets/icons/hugeicons.svg#${name}`} />
    </svg>
  );
}
