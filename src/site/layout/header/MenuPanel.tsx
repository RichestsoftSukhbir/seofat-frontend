import * as m from 'motion/react-m';
import { useEffect, useRef, useState } from 'react';
import type { NavGroup } from '@/site/content/navigation';
import { MenuCard } from './MenuCard';

type Props = {
  group: NavGroup;
  active: boolean;
  /** Final width of the open bar, so nothing reflows while the bar is still growing. */
  width: number;
  onHeight: (height: number) => void;
};

/** Links of one label beside a CTA card that follows the link under the pointer. Always in the HTML for search engines. */
export function MenuPanel({ group, active, width, onHeight }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [pointed, setPointed] = useState<string | null>(null);
  const few = group.links.length < 8;
  const [title, , line, icon] = group.links.find(([label]) => label === pointed) ?? [group.label, '', group.card.line, group.card.icon];

  useEffect(() => {
    if (active) onHeight(root.current!.offsetHeight);
    else setPointed(null);
    return () => clearTimeout(timer.current);
  }, [active, width, onHeight]);

  /** The card waits while the pointer travels left, so links crossed on the way to its button don't change it. */
  const point = (label: string) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPointed(label), 70);
  };

  return (
    <div
      ref={root}
      data-group={group.label}
      inert={!active}
      style={{ width }}
      className={`absolute top-0 left-1/2 grid -translate-x-1/2 grid-cols-[17rem_1fr] gap-8 xl:grid-cols-[22.5rem_1fr] xl:gap-10 p-3 pt-2 ${active ? '' : 'invisible'}`}
    >
      <m.ul
        initial={false}
        animate={active ? 'shown' : 'hidden'}
        variants={{ shown: { transition: { staggerChildren: 0.014, delayChildren: 0.05 } }, hidden: {} }}
        onPointerLeave={() => clearTimeout(timer.current)}
        className={`order-2 self-center xl:pr-4 ${few ? 'grid' : 'grid grid-flow-col grid-cols-3 grid-rows-7 gap-x-2 xl:gap-x-4'}`}
      >
        {group.links.map(([label, href]) => (
          <m.li key={href} variants={{ shown: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: 26, transition: { duration: 0 } } }}>
            <a
              href={href}
              onPointerEnter={() => point(label)}
              onPointerMove={(event) => event.movementX < 0 && label !== pointed && point(label)}
              onFocus={() => setPointed(label)}
              className={`-mx-3 block rounded-lg px-3 outline-offset-[-2px] transition-[color,translate] duration-200 ${
                pointed === label ? 'translate-x-1.5 text-lime' : few ? '' : 'text-white/80'
              } ${few ? 'py-1.5 font-display text-[clamp(2.25rem,3.4vw,2.875rem)] leading-[1.15] uppercase' : 'py-2.5 text-[0.9375rem] leading-snug whitespace-nowrap xl:text-[1.0625rem]'}`}
            >
              {label}
            </a>
          </m.li>
        ))}
      </m.ul>
      <MenuCard card={group.card} title={title} line={line} icon={icon} active={active} />
    </div>
  );
}
