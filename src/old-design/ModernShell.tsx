import './modern.css';
import { Anybody, Instrument_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { ModernFooter } from './ModernFooter';
import { ModernHeader } from './ModernHeader';
import { SmoothScroll } from './SmoothScroll';

const body = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument-sans', display: 'swap' });
// Variable width and weight: the thin-to-fat headline effect depends on both axes.
const display = Anybody({ subsets: ['latin'], axes: ['wdth'], variable: '--font-anybody', display: 'swap' });

/** title: name of the page for the breadcrumb; leave out on the homepage. Header, footer and smooth scrolling for the new designs. */
export function ModernShell({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <div className={`modern ${body.variable} ${display.variable}`}>
      <a
        href="#main"
        className="fixed top-3 left-3 z-60 -translate-y-20 rounded-lg bg-lime px-4 py-2 font-semibold focus:translate-y-0"
      >
        Skip to content
      </a>
      <ModernHeader />
      <main id="main">{children}</main>
      <ModernFooter title={title} />
      <SmoothScroll />
    </div>
  );
}
