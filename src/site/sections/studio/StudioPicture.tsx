'use client';

import { useRef } from 'react';
import { studio } from '@/site/content/studio';
import { useSeen } from '@/site/ui/useSeen';

const picture = 'size-full object-cover object-[32%_100%]';

/**
 * The studio at night. When it comes into view the left lamp flickers on, then the right one (.studio-lamp in styles.css).
 * The lit picture is used twice: first only its left side, then all of it. The browser loads it once.
 */
export function StudioPicture() {
  const root = useRef<HTMLDivElement>(null);
  useSeen(root, 0.5);

  return (
    <div
      ref={root}
      aria-hidden
      className="studio-picture relative isolate -z-10 -mt-20 aspect-4/5 mask-[linear-gradient(transparent,rgb(0_0_0/0.3)_16%,#000_42%,#000_90%,transparent)] sm:aspect-square md:aspect-video lg:-mt-[13vw]"
    >
      {/* eslint-disable @next/next/no-img-element */}
      <img src={studio.night} alt="" width={1672} height={941} loading="lazy" decoding="async" className={picture} />
      <img src={studio.lit} alt="" loading="lazy" decoding="async" className={`studio-lamp absolute inset-0 mask-r-from-10% mask-r-to-65% ${picture}`} />
      <img src={studio.lit} alt="" loading="lazy" decoding="async" className={`studio-lamp absolute inset-0 [--wait:1.1s] ${picture}`} />
    </div>
  );
}
