import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useState } from 'react';
import { navigation } from '@/site/content/navigation';
import { Button } from '@/site/ui/Button';

/** Full-screen menu on small screens: giant labels that open to their links. */
export function PhoneMenu({ onNavigate }: { onNavigate: () => void }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <m.nav
      aria-label="Main"
      data-lenis-prevent
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 pt-6 pb-5 lg:hidden"
    >
      <ul>
        {navigation.map(({ label, links }, index) => (
          <m.li
            key={label}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26, delay: 0.06 + index * 0.05 }}
            className="border-b border-white/12"
          >
            <button
              type="button"
              aria-expanded={open === label}
              onClick={() => setOpen(open === label ? null : label)}
              className={`w-full py-4 text-left font-display text-[clamp(2.5rem,12vw,4.5rem)] leading-none uppercase transition-colors ${open === label ? 'text-lime' : ''}`}
            >
              {label}
            </button>
            <AnimatePresence initial={false}>
              {open === label && (
                <m.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  {links.map(([name, href]) => (
                    <li key={href} className="last:pb-4">
                      <a href={href} onClick={onNavigate} className="block py-2.5 text-white/80 active:text-lime">
                        {name}
                      </a>
                    </li>
                  ))}
                </m.ul>
              )}
            </AnimatePresence>
          </m.li>
        ))}
      </ul>
      <div className="mt-auto pt-8" onClick={onNavigate}>
        <Button href="/contact-us/" tone="lime" className="w-full justify-center">
          Get SEO Proposal
        </Button>
      </div>
    </m.nav>
  );
}
