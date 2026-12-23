import type { ReactNode } from 'react';
import { Icon } from '@/site/ui/Icon';

/** A name that links to its website. Other websites open in a new tab. Without an address it is just the name. */
export function Outside({ href, children }: { href?: string; children: ReactNode }) {
  if (!href) return children;
  const other = href.startsWith('http');
  return (
    <a href={href} {...(other && { target: '_blank', rel: 'nofollow noopener' })} className="group/out">
      {children}
      <Icon name="arrow-up-right-01" className="ml-[0.2em] inline size-[0.7em] transition-transform duration-300 group-hover/out:rotate-45" />
    </a>
  );
}
