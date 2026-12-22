'use client';

import { scrollToY } from '@/site/layout/SmoothScroll';

export function ToTop() {
  return (
    <button type="button" onClick={() => scrollToY(0)} className="group ml-auto inline-flex min-h-11 cursor-pointer items-center gap-3 font-semibold text-white">
      Back to top
      <span aria-hidden className="grid size-11 place-items-center overflow-hidden rounded-full bg-white/12 text-white transition-colors duration-300 group-hover:bg-lime group-hover:text-ink">
        <svg viewBox="0 0 24 24" className="size-5 transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </span>
    </button>
  );
}
