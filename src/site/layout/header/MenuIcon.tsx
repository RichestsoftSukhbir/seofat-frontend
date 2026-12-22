import * as m from 'motion/react-m';

/** Three bars from thin to fat. They become a cross when the menu is open. */
export function MenuIcon({ open }: { open: boolean }) {
  const bar = 'absolute left-0 w-full rounded-full bg-white';
  return (
    <span aria-hidden className="relative block h-5 w-6">
      <m.span initial={false} animate={open ? { top: 9, height: 3, rotate: 45 } : { top: 0, height: 2, rotate: 0 }} className={bar} />
      <m.span initial={false} animate={{ scaleX: open ? 0 : 1 }} className={`${bar} top-[6px] h-1`} />
      <m.span initial={false} animate={open ? { top: 9, height: 3, rotate: -45 } : { top: 14, height: 6, rotate: 0 }} className={bar} />
    </span>
  );
}
