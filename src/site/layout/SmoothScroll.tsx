'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

let current: Lenis | undefined;

/** Scrolls to a place on the page, smoothly unless the visitor asked for less motion. */
export function scrollToY(y: number) {
  if (current) current.scrollTo(y, { duration: 1.1 });
  else scrollTo(0, y);
}

/** Stops the page behind an open pop-up. */
export function holdScroll(hold: boolean) {
  document.documentElement.style.overflow = hold ? 'hidden' : '';
  if (hold) current?.stop();
  else current?.start();
}

/** Smooth scrolling on GSAP's clock, so the page and its scroll animations always move in the same frame. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -96 } });
    current = lenis;
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      current = undefined;
    };
  }, []);
  return null;
}
