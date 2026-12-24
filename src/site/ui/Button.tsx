'use client';

import * as m from 'motion/react-m';
import type { ReactNode } from 'react';

const tones = {
  white: { base: 'bg-white', fill: 'bg-lime', label: 'var(--color-ink)' },
  ink: { base: 'bg-ink', fill: 'bg-white', label: 'var(--color-white)' },
  lime: { base: 'bg-lime', fill: 'bg-white', label: 'var(--color-ink)' },
};

/** Long labels are a little smaller on phones, so the pill stays inside the page. */
const long = 'max-md:px-5 max-md:text-[clamp(0.8125rem,3.75vw,1.0625rem)]';
const sizes = { regular: 'min-h-14 px-8 max-[23.5rem]:px-6 max-[23.5rem]:text-base max-[23.5rem]:whitespace-normal', small: 'min-h-12 px-6' };

type Props = { href: string; children: ReactNode; tone?: keyof typeof tones; size?: keyof typeof sizes; className?: string };

/** Pill link. The second color rises from below on hover or keyboard focus; the pill gives a little when pressed. */
export function Button({ href, children, tone = 'white', size = 'regular', className = '' }: Props) {
  return (
    <m.a
      href={href}
      initial="rest"
      animate="rest"
      whileHover="active"
      whileFocus="active"
      whileTap={{ scale: 0.95 }}
      className={`relative inline-flex items-center overflow-hidden rounded-full font-semibold whitespace-nowrap ${sizes[size]} ${tones[tone].base} ${typeof children === 'string' && children.length > 28 ? long : ''} ${className}`}
    >
      <m.span
        aria-hidden
        variants={{ rest: { y: '101%' }, active: { y: '0%' } }}
        className={`absolute inset-0 ${tones[tone].fill}`}
      />
      <m.span
        variants={{ rest: { color: tones[tone].label }, active: { color: 'var(--color-ink)' } }}
        className="relative"
      >
        {children}
      </m.span>
    </m.a>
  );
}
