'use client';

import { useEffect, useRef, useState } from 'react';
import { contact } from '@/site/content/contact';
import { holdScroll } from '@/site/layout/SmoothScroll';
import { Headline } from '@/site/ui/Headline';
import { ContactForm } from './ContactForm';

/**
 * The form as a pop-up. Every link to /contact-us/ opens it, so buttons stay normal links:
 * without JavaScript, or in a new tab, they lead to the contact page.
 */
export function ContactDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.('a[href="/contact-us/"]');
      if (!link || link.getAttribute('target') === '_blank') return;
      event.preventDefault();
      setOpen(true);
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, []);

  useEffect(() => {
    if (!open) return;
    dialog.current!.showModal();
    holdScroll(true);
    return () => holdScroll(false);
  }, [open]);

  if (!open) return null;
  return (
    <dialog
      ref={dialog}
      aria-label="Contact us"
      data-lenis-prevent
      onClose={() => setOpen(false)}
      // A press on the dark area around the panel closes it.
      onPointerDown={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      className="contact-dialog m-auto max-h-[calc(100svh-1.5rem)] w-[min(60rem,100vw-1.5rem)] max-w-none overflow-y-auto overscroll-contain rounded-3xl bg-ink text-white backdrop:bg-black/70"
    >
      <div className="p-6 md:p-12">
        <div className="mb-8 flex items-start justify-between gap-6">
          <Headline size="heading" lines={[contact.title.join(' ')]} />
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
            className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-ink transition duration-300 hover:rotate-90 hover:bg-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime motion-reduce:transition-none"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <ContactForm />
      </div>
    </dialog>
  );
}
