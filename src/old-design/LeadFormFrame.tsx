'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The rrrforms.com lead form needs jQuery and Bootstrap class names, so it lives in its own small page
 * (/public/lead-form.html). It is fetched only when the visitor gets close to it.
 */
export function LeadFormFrame({ form }: { form: string }) {
  const holder = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), {
      rootMargin: '900px',
    });
    observer.observe(holder.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={holder} className={near ? undefined : 'min-h-[36rem]'}>
      {near && (
        <iframe src={`/lead-form.html?form=${form}`} title="Contact form" className="h-[36rem] w-full" scrolling="no" />
      )}
    </div>
  );
}
