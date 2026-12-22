'use client';

import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { navigation } from './navigation';

export function ModernHeader() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !header.current?.contains(event.target as Node)) {
        setOpen(null);
        setMobile(false);
      }
    };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', close);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', close);
    };
  }, []);

  return (
    <header
      ref={header}
      onMouseLeave={() => setOpen(null)}
      className="fixed inset-x-0 top-3 z-50 mx-auto w-[min(100%-1.5rem,82rem)] text-white"
    >
      <div className="flex items-center justify-between gap-6 rounded-2xl border border-white/12 bg-ink py-2.5 pr-2.5 pl-5">
        <a href="/" aria-label="SEOFAT home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/images/seo-fat.svg" alt="SEOFAT" width={124} height={32} className="h-8 w-auto" />
        </a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-1">
            {navigation.map((group) => (
              <li key={group.label} onMouseEnter={() => setOpen(group.label)}>
                <button
                  type="button"
                  aria-expanded={open === group.label}
                  onClick={() => setOpen(open === group.label ? null : group.label)}
                  className="flex items-center gap-1.5 rounded-lg px-4 py-2 transition-colors hover:bg-white/8 aria-expanded:text-lime"
                >
                  {group.label}
                  <ChevronDown
                    aria-hidden
                    className={cn('size-4 transition-transform duration-300', open === group.label && 'rotate-180')}
                  />
                </button>
                <div
                  className={cn(
                    'absolute inset-x-0 top-full pt-2 transition-[opacity,translate,visibility] duration-300 ease-out-expo',
                    open === group.label ? 'visible' : 'invisible -translate-y-2 opacity-0',
                  )}
                >
                  <ul className="grid grid-cols-3 gap-x-8 gap-y-1 rounded-2xl border border-white/12 bg-ink p-6 xl:grid-cols-4">
                    {group.links.map(([label, href]) => (
                      <li key={href}>
                        <a
                          href={href}
                          className="block rounded-lg px-3 py-2 text-mist transition-colors hover:bg-lime hover:text-ink"
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-xl bg-lime px-5 py-2.5 font-semibold text-ink transition-colors hover:bg-white sm:block"
          >
            Get SEO Proposal
          </a>
          <button
            type="button"
            aria-expanded={mobile}
            aria-label={mobile ? 'Close menu' : 'Open menu'}
            onClick={() => setMobile(!mobile)}
            className="grid size-11 place-items-center rounded-xl bg-white/10 lg:hidden"
          >
            {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {mobile && (
        <nav
          aria-label="Mobile"
          data-lenis-prevent
          className="mt-2 max-h-[calc(100svh-6.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-white/12 bg-ink p-3 lg:hidden"
        >
          {navigation.map((group) => (
            <details key={group.label} name="menu" className="group border-b border-white/10 last:border-0">
              <summary className="flex cursor-pointer items-center justify-between px-3 py-4 text-lg font-semibold">
                {group.label}
                <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <ul className="pb-4">
                {group.links.map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="block rounded-lg px-3 py-2.5 text-mist active:bg-lime active:text-ink">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>
      )}
    </header>
  );
}
