'use client';

import { LazyMotion, MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

/** The animation part of Motion comes after the page is readable. Always use `m.div`, never `motion.div`: that one loads everything at once. */
const features = () => import('./motion-features').then((file) => file.default);

/** Shared Motion settings: one spring for the whole site, and no movement for visitors who ask for less. */
export function MotionSettings({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ type: 'spring', stiffness: 380, damping: 30 }}>
      <LazyMotion strict features={features}>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
