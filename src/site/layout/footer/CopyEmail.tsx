'use client';

import { useEffect, useRef, useState } from 'react';

/** The address as a big headline link, with a button that copies it. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-[3vw] gap-y-6">
      <a href={`mailto:${email}`} className="group relative font-display text-[clamp(2.75rem,9.4vw,13rem)] leading-none uppercase transition-colors duration-300 hover:text-lime">
        {email}
        <span aria-hidden className="absolute inset-x-0 -bottom-2 h-1.5 origin-bottom scale-y-20 rounded-full bg-lime lg:-bottom-4 lg:h-2.5 transition-transform duration-300 ease-out group-hover:scale-y-100 motion-reduce:transition-none" />
      </a>
      <button type="button" onClick={copy} className="min-h-12 min-w-28 cursor-pointer rounded-full bg-lime px-7 text-base font-semibold text-ink transition duration-300 hover:bg-white active:scale-95">
        <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </div>
  );
}
