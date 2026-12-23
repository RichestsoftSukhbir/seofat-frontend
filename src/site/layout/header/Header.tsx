'use client';

import { AnimatePresence, useMotionValueEvent, useScroll } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useRef, useState } from 'react';
import { navigation } from '@/site/content/navigation';
import { Button } from '@/site/ui/Button';
import { MenuIcon } from './MenuIcon';
import { MenuPanel } from './MenuPanel';
import { PhoneMenu } from './PhoneMenu';

const swell = { type: 'spring', stiffness: 260, damping: 27 } as const;

/**
 * Wide screens: at the top of the page there is no bar, only the logo, the menu and the button on the picture.
 * Scrolling gathers them into one small glass bar, and it swells into the menu when a label is pointed at.
 * Small screens: it grows to fill the screen.
 */
export function Header() {
  const root = useRef<HTMLElement>(null);
  const [group, setGroup] = useState<string | null>(null);
  const [phone, setPhone] = useState(false);
  const [slim, setSlim] = useState(false);
  const [top, setTop] = useState(true);
  const [screen, setScreen] = useState({ width: 1216, height: 800 });
  const [panelHeight, setPanelHeight] = useState(0);
  const pointer = useRef('');
  const leave = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { scrollY } = useScroll();

  const closeAll = () => {
    setGroup(null);
    setPhone(false);
  };

  useMotionValueEvent(scrollY, 'change', (y) => {
    setTop(y < 80);
    const moved = y - (scrollY.getPrevious() ?? 0);
    if (y < 160 || moved < -3) setSlim(false);
    else if (moved > 3) setSlim(true);
  });

  useEffect(() => {
    const measure = () => setScreen({ width: Math.min(document.documentElement.clientWidth - 32, 1216), height: innerHeight - 24 });
    const wide = matchMedia('(min-width: 1024px)');
    const outside = (event: PointerEvent) => !root.current?.contains(event.target as Node) && closeAll();
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      root.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
      closeAll();
    };
    measure();
    addEventListener('resize', measure);
    wide.addEventListener('change', closeAll);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      clearTimeout(leave.current);
      removeEventListener('resize', measure);
      wide.removeEventListener('change', closeAll);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = phone ? 'hidden' : '';
    return () => void (document.documentElement.style.overflow = '');
  }, [phone]);

  const compact = slim && !group;
  const open = group !== null || phone;

  const openGroup = (label: string) => {
    clearTimeout(leave.current);
    setGroup(label);
  };

  const pressGroup = (label: string) => {
    // A mouse already opened it by hovering, so a click must not close it again.
    if (pointer.current === 'mouse') return openGroup(label);
    if (group === label) return setGroup(null);
    openGroup(label);
    if (!pointer.current) {
      requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-group="${label}"] a`)?.focus());
    }
  };

  return (
    <>
      <m.div
        aria-hidden
        initial={false}
        animate={{ opacity: group || phone ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none fixed inset-0 z-40 bg-black/55"
      />
      <header ref={root} data-clear={(top && !open) || undefined} className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 text-white md:px-7">
        <m.div
          initial={false}
          animate={{ width: group ? screen.width : top ? '100%' : 'auto', height: phone ? screen.height : 'auto' }}
          transition={swell}
          onPointerEnter={() => clearTimeout(leave.current)}
          onPointerLeave={(event) => {
            if (event.pointerType === 'mouse') leave.current = setTimeout(() => setGroup(null), 180);
          }}
          onBlur={(event) => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeAll();
          }}
          className={`header-bar pointer-events-auto flex flex-col overflow-hidden rounded-[1.75rem] transition-colors duration-500 max-lg:w-full! ${open ? 'bg-ink' : top ? 'bg-ink/0' : 'bg-ink/95 lg:bg-ink/80 lg:backdrop-blur-lg'}`}
        >
          <div className="flex shrink-0 items-center justify-between p-2 pl-5">
            <a href="/" aria-label="SEOFAT home" className="shrink-0 py-2 pr-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/seo-fat.svg" alt="SEOFAT" width={127} height={32} className="h-8 w-auto" />
            </a>

            <m.nav
              aria-label="Main"
              inert={compact}
              initial={false}
              animate={{ width: compact ? 0 : 'auto', opacity: compact ? 0 : 1 }}
              transition={swell}
              className="mr-auto hidden overflow-hidden lg:block"
            >
              <ul className="flex px-2">
                {navigation.map(({ label }) => (
                  <li key={label}>
                    <button
                      type="button"
                      aria-expanded={group === label}
                      onPointerEnter={(event) => event.pointerType === 'mouse' && openGroup(label)}
                      onPointerDown={(event) => (pointer.current = event.pointerType)}
                      onKeyDown={() => (pointer.current = '')}
                      onClick={() => pressGroup(label)}
                      className="relative h-12 cursor-pointer rounded-full px-5 whitespace-nowrap outline-offset-[-3px]"
                    >
                      {group === label && (
                        <m.span layoutId="header-label" transition={swell} className="absolute inset-0 rounded-full bg-lime" />
                      )}
                      <span className={`relative transition-colors duration-200 ${group === label ? 'text-ink' : ''}`}>{label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </m.nav>

            <div className="flex items-center gap-2">
              <Button href="/contact-us/" tone="lime" size="small" className="max-sm:hidden">
                Get SEO Proposal
              </Button>
              <button
                type="button"
                aria-expanded={phone}
                aria-label={phone ? 'Close menu' : 'Open menu'}
                onClick={() => (matchMedia('(min-width: 1024px)').matches ? setSlim(false) : setPhone(!phone))}
                className={`menu-button group grid size-12 cursor-pointer place-items-center rounded-full bg-white/12 ${compact ? '' : 'lg:hidden'}`}
              >
                <MenuIcon open={phone} />
              </button>
            </div>
          </div>

          <m.div
            initial={false}
            animate={{ height: group ? panelHeight : 0 }}
            transition={swell}
            className="relative hidden overflow-hidden lg:block"
          >
            {navigation.map((item) => (
              <MenuPanel key={item.label} group={item} active={group === item.label} width={screen.width} onHeight={setPanelHeight} />
            ))}
          </m.div>

          <AnimatePresence>{phone && <PhoneMenu onNavigate={closeAll} />}</AnimatePresence>
        </m.div>
      </header>
    </>
  );
}
