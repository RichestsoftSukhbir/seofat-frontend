'use client';

import { type InputHTMLAttributes, startTransition, useActionState, useEffect, useId, useRef } from 'react';
import { contact } from '@/site/content/contact';
import { type RequestState, sendRequest } from './send-request';
import { TypedInput } from './TypedInput';

const field = 'block w-full rounded-none border-b border-white/25 bg-transparent text-lead outline-none placeholder:text-white/40';
/** The thin line under a field gets fat while you type in it. */
const line = 'pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-bottom scale-y-0 rounded-full bg-lime transition-transform duration-300 ease-out peer-focus:scale-y-100 motion-reduce:transition-none';

/** The contact form. Used in the last section of the page and in the pop-up. */
export function ContactForm({ button = contact.button }: { button?: string }) {
  const [state, action, sending] = useActionState<RequestState, FormData>(sendRequest, { status: 'idle' });
  const form = useRef<HTMLFormElement>(null);
  const answer = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (state.status === 'invalid') form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    if (state.status === 'sent') answer.current?.focus();
  }, [state]);

  if (state.status === 'sent') {
    return (
      <div ref={answer} tabIndex={-1} role="status" className="flex min-h-80 flex-col justify-center outline-none">
        <p className="font-display text-title text-lime uppercase">{contact.sent.title}</p>
        <p className="mt-4 max-w-[36ch] text-lead text-white/85">{contact.sent.text}</p>
      </div>
    );
  }

  return (
    <form
      ref={form}
      action={action}
      // Sent by hand, so what people typed stays in the fields when something is wrong.
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        if (!sending) startTransition(() => action(data));
      }}
      noValidate
      className="grid gap-x-8 gap-y-6 sm:grid-cols-2"
    >
      <Field id={`${id}-name`} label="Your name" name="name" autoComplete="name" required error={state.errors?.name} />
      <Field id={`${id}-email`} label="Email" name="email" type="email" autoComplete="email" required error={state.errors?.email} />
      <div className="sm:col-span-2">
        <Field id={`${id}-website`} label="Website" name="website" inputMode="url" autoComplete="url" placeholder="yourbusiness.com" error={state.errors?.website} />
      </div>

      <fieldset className="sm:col-span-2">
        <legend className="text-base text-white/75">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {contact.needs.map((need) => (
            <label key={need} className="cursor-pointer">
              <input type="checkbox" name="needs" value={need} className="peer sr-only" />
              <span className="flex min-h-11 items-center rounded-full border border-white/25 px-5 text-base transition duration-200 peer-checked:border-lime peer-checked:bg-lime peer-checked:font-semibold peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime hover:border-white active:scale-95">
                {need}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="sm:col-span-2">
        <label htmlFor={`${id}-message`} className="text-base text-white/75">
          Anything we should know? <span className="text-white/60">(optional)</span>
        </label>
        <div className="relative">
          <textarea id={`${id}-message`} name="message" rows={2} maxLength={3000} data-lenis-prevent className={`peer ${field} text-white caret-lime field-sizing-content max-h-40 min-h-20 resize-none py-2`} />
          <span aria-hidden className={line} />
        </div>
      </div>

      <input type="text" name="company_fax" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:col-span-2">
        <button
          type="submit"
          aria-disabled={sending}
          className="group relative min-h-14 cursor-pointer overflow-hidden rounded-full bg-lime px-9 font-semibold text-ink transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-95"
        >
          <span aria-hidden className="absolute inset-0 translate-y-[101%] bg-white transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0" />
          <span className="relative">{sending ? 'Sending…' : button}</span>
        </button>
        <div role="alert" className="text-base">
          {state.status === 'failed' && (
            <p className="max-w-[40ch]">
              This could not be sent. Please write to{' '}
              <a href={`mailto:${contact.email}`} className="font-semibold text-lime underline underline-offset-4">
                {contact.email}
              </a>
              . Your text is still here.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}

function Field({ id, label, error, required, ...input }: { id: string; label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="text-base text-white/75">
        {label}
        {required && <span className="text-lime"> *</span>}
      </label>
      <TypedInput id={id} required={required} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} className={`${field} h-12 aria-invalid:border-coral`} {...input} />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-base text-[#ff9c8f]">
          {error}
        </p>
      )}
    </div>
  );
}
