import { Check, Plus } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button } from '../../Button';
import { FatHeading } from '../../FatHeading';
import { LeadFormFrame } from '../../LeadFormFrame';
import type { CategoryContent, Section } from '../types';
import { wrap } from '../wrap';

type Of<T extends Section['type']> = Extract<Section, { type: T }>;

export function Statement({ title, lead, text, points }: Of<'statement'>) {
  return (
    <section className="bg-paper py-24 md:py-36">
      <div className={wrap}>
        <FatHeading lines={title} accent="text-(--base)" max="8rem" />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <p className="text-2xl leading-snug font-medium md:text-4xl md:leading-[1.2]">{lead}</p>
          <p className="max-w-[62ch] text-lg text-slate">{text}</p>
        </div>
        {points && (
          <ul className="mt-16 grid gap-x-14 md:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex gap-4 border-t border-ink/20 py-5 text-lg">
                <Check className="mt-1 size-5 shrink-0 text-(--base)" strokeWidth={3} aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

const panelColors = ['bg-lime text-ink', 'bg-(--pop) text-ink', 'bg-paper text-ink', 'bg-(--base) text-white'];

/** Each panel slides over the one before it. */
export function Panels({ title, text, panels }: Of<'panels'>) {
  return (
    <section className="bg-ink pt-24 pb-24 text-white md:pt-36">
      <div className={wrap}>
        <FatHeading lines={title} accent="text-lime" max="9rem" />
        <p className="mt-6 max-w-[58ch] text-lg text-mist md:text-xl">{text}</p>
        <ul className="mt-16 space-y-5">
          {panels.map((panel, i) => (
            <li
              key={panel.title}
              style={{ top: `calc(6rem + ${i * 1.1}rem)` }}
              className={cn(
                'grid gap-8 rounded-2xl p-7 md:p-12 lg:grid-cols-[1.1fr_1fr] held:sticky held:min-h-[62svh]',
                panelColors[i % panelColors.length],
              )}
            >
              <h3 className="font-display text-4xl leading-[0.95] uppercase md:text-6xl">{panel.title}</h3>
              <ul className="self-end text-lg md:text-xl">
                {panel.points.map((point) => (
                  <li key={point} className="border-t border-current/30 py-3.5">
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Rules({ title, text, rules }: Of<'rules'>) {
  return (
    <section className="bg-paper py-24 md:py-36">
      <div className={`${wrap} grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20`}>
        <div className="self-start lg:sticky lg:top-32">
          <FatHeading lines={title} accent="text-(--base)" max="7.5rem" />
          <p className="mt-6 max-w-[46ch] text-lg text-slate">{text}</p>
        </div>
        <ul>
          {rules.map((rule) => (
            <li key={rule.title} className="border-t-2 border-ink py-7">
              <h3 className="font-display text-3xl leading-none uppercase md:text-4xl">{rule.title}</h3>
              <p className="mt-3 max-w-[60ch] text-lg text-slate">{rule.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Expect({ title, text, timeline, outcomes }: Of<'expect'>) {
  return (
    <section className="bg-(--base) py-24 text-white md:py-36">
      <div className={wrap}>
        <FatHeading lines={title} accent="text-lime" max="8rem" />
        <p className="mt-6 max-w-[58ch] text-lg md:text-xl">{text}</p>
        {/* The line gets heavier with time */}
        <ol className="mt-16 grid gap-8 md:grid-cols-3 md:items-end md:gap-0">
          {timeline.map((step, i) => (
            <li key={step.when}>
              <p className="font-display text-3xl uppercase md:text-4xl">{step.when}</p>
              <p className="mt-2 max-w-[34ch] md:min-h-14 md:pr-8">{step.what}</p>
              <div className="mt-5 bg-lime" style={{ height: `${[0.25, 1.5, 5][i] ?? 5}rem` }} aria-hidden />
            </li>
          ))}
        </ol>
        <ul className="mt-14 grid gap-x-14 md:grid-cols-2">
          {outcomes.map((outcome) => (
            <li key={outcome} className="flex gap-4 border-b border-white/25 py-5 text-lg">
              <Check className="mt-1 size-5 shrink-0 text-lime" strokeWidth={3} aria-hidden />
              {outcome}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Channels({ title, text, channels }: Of<'channels'>) {
  return (
    <section className="bg-ink py-24 text-white md:py-36">
      <div className={wrap}>
        <FatHeading lines={title} accent="text-lime" max="8.5rem" />
        <p className="mt-6 max-w-[58ch] text-lg text-mist md:text-xl">{text}</p>
        <div className="mt-14 border-b border-white/20">
          {channels.map((channel, i) => (
            <details key={channel.title} name="channels" open={i === 0} className="group/row border-t border-white/20">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-5">
                <h3 className="swell text-[clamp(1.5rem,4.4vw,4rem)] leading-none uppercase group-open/row:text-lime">
                  {channel.title}
                </h3>
                <Plus className="size-7 shrink-0 transition-transform duration-500 ease-out-expo group-open/row:rotate-45" aria-hidden />
              </summary>
              <div className="grid gap-8 pt-3 pb-10 lg:grid-cols-2 lg:gap-20">
                <p className="max-w-[60ch] text-lg text-mist">
                  {channel.text}
                  {channel.link && (
                    <a href={channel.link.href} className="mt-4 block text-lime underline underline-offset-4">
                      {channel.link.label}
                    </a>
                  )}
                </p>
                <ul>
                  {channel.points.map((point) => (
                    <li key={point} className="border-b border-white/15 py-2.5 first:pt-0 last:border-0">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Ledger({ title, text, items, dark }: Of<'ledger'>) {
  return (
    <section className={cn('py-24 md:py-36', dark ? 'bg-ink text-white' : 'bg-paper')}>
      <div className={wrap}>
        <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <FatHeading lines={title} accent={dark ? 'text-lime' : 'text-(--base)'} max="7.5rem" />
          <p className={cn('max-w-[46ch] text-lg', dark ? 'text-mist' : 'text-slate')}>{text}</p>
        </div>
        <dl className="mt-14">
          {items.map((item) => (
            <div
              key={item.title}
              className={cn('grid gap-x-20 gap-y-2 border-t py-6 lg:grid-cols-[1fr_1.4fr]', dark ? 'border-white/20' : 'border-ink/20')}
            >
              <dt className="text-2xl leading-tight font-bold">{item.title}</dt>
              <dd className={cn('max-w-[65ch] text-lg', dark ? 'text-mist' : 'text-slate')}>{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const pictures = {
  stack: { src: '/assets/images/chips/stack.webp', width: 965, height: 576 },
  plates: { src: '/assets/images/plates.webp', width: 1000, height: 678 },
  spill: { src: '/assets/images/chips/spill.webp', width: 869, height: 1000 },
};

export function Cta({ title, text, button, image, tone = 'lime', bg = 'bg-ink' }: Omit<Of<'cta'>, 'type'> & { bg?: string }) {
  return (
    <section className={cn('px-3 pt-28 pb-16 md:px-6 md:pt-44 md:pb-28', bg)}>
      <div
        className={cn(
          'relative mx-auto grid max-w-[86rem] rounded-2xl text-ink md:grid-cols-[1.2fr_1fr]',
          tone === 'lime' ? 'bg-lime' : 'bg-(--pop)',
        )}
      >
        <div className="p-7 pb-2 md:p-14">
          <h2 className="text-4xl leading-[1.02] font-bold tracking-[-0.025em] md:text-6xl">{title}</h2>
          <p className="mt-5 max-w-[46ch] text-lg md:text-xl">{text}</p>
          <div className="mt-8">
            <Button tone="ink">{button}</Button>
          </div>
        </div>
        <Image
          {...pictures[image]}
          alt=""
          sizes="(min-width: 768px) 38rem, 90vw"
          className="mx-auto w-4/5 self-end md:absolute md:right-6 md:bottom-0 md:w-[min(41%,36rem)]"
        />
      </div>
    </section>
  );
}

export function Faq({ title, items }: Of<'faq'>) {
  return (
    <section className="bg-paper py-24 md:py-36">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20`}>
        <FatHeading lines={title} accent="text-(--base)" max="7rem" className="self-start lg:sticky lg:top-32" />
        <div className="border-b border-ink/20">
          {items.map((item) => (
            <details key={item.q} name="faq" className="group border-t border-ink/20">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-5">
                <h3 className="text-xl font-semibold">{item.q}</h3>
                <Plus className="size-6 shrink-0 transition-transform duration-500 ease-out-expo group-open:rotate-45" aria-hidden />
              </summary>
              <p className="max-w-[65ch] pb-7 text-lg text-slate">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact({ title, text, note }: CategoryContent['contact']) {
  return (
    <section id="contact" className="bg-lime py-24 text-ink md:py-32">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20`}>
        <div>
          <FatHeading lines={title} max="8.5rem" />
          <p className="mt-8 max-w-[44ch] text-xl font-medium">{text}</p>
          {note && <p className="mt-6 max-w-[48ch]">{note}</p>}
          <p className="mt-10 text-lg">
            Rather talk?{' '}
            <a href="tel:+16234040002" className="font-bold underline underline-offset-4">
              +1 (623) 404-0002
            </a>
          </p>
        </div>
        <div className="self-start rounded-2xl bg-ink p-5 md:p-7">
          <LeadFormFrame form="oglzd2IRU6K57DFw8DUSt0qpGmm9kMUq" />
        </div>
      </div>
    </section>
  );
}
