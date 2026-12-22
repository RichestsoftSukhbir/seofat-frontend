import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import Magnet from './react-bits/Magnet';

/** Main call to action. Scrolls to the lead form at the bottom of the page. */
export function Button(props: { children: string; tone?: 'lime' | 'ink'; className?: string }) {
  const { children, tone = 'lime', className } = props;
  return (
    <Magnet padding={40} magnetStrength={5}>
      <a
        href="#contact"
        className={cn(
          'group inline-flex items-center gap-4 rounded-xl py-2 pr-2 pl-6 font-semibold transition-colors duration-300',
          tone === 'lime' ? 'bg-lime text-ink hover:bg-white' : 'bg-ink text-white hover:bg-ink-soft',
          className,
        )}
      >
        {children}
        <span
          className={cn(
            'grid size-10 shrink-0 place-items-center rounded-lg',
            tone === 'lime' ? 'bg-ink text-lime' : 'bg-lime text-ink',
          )}
        >
          <ArrowUpRight
            className="size-5 transition-transform duration-500 ease-out-expo group-hover:rotate-45"
            aria-hidden
          />
        </span>
      </a>
    </Magnet>
  );
}
