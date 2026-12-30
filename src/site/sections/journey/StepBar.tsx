import type { CSSProperties } from 'react';
import type { Step } from '@/site/content/journey';

const ease = 'duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

type Props = { step: Step; index: number; /** How far the bar stands in, in % of the screen width. */ indent: number; open: boolean; onOpen: () => void };

/** One step: a thin bar that grows when it is opened. On large screens the text has the left side and the photo the right. The photo keeps its full size, so nothing is stretched while the bar grows. */
export function StepBar({ step, index, indent, open, onOpen }: Props) {
  const { title, customer, text, work, image, focus } = step;
  const id = `journey-step-${index}`;
  return (
    <li data-step className="xl:flex xl:items-start">
      <p className="mb-2 text-body text-white/70 xl:mb-0 xl:flex xl:h-(--thin) xl:w-[10vw] xl:shrink-0 xl:items-center xl:text-lead">{customer}</p>

      {/* Runs from the customer to the bar and gets longer with every step. */}
      <span aria-hidden className="hidden h-(--thin) shrink-0 items-center xl:flex" style={{ width: `${indent}vw` }}>
        <span data-line className={`block h-px w-full origin-left transition-colors ${open ? 'bg-lime' : 'bg-white/20'} ${ease}`} />
      </span>

      <div
        data-bar
        className={`group relative isolate overflow-hidden rounded-2xl bg-(--bar) transition-[height] xl:w-[61vw] ${ease} ${open ? 'h-(--fat)' : 'h-(--thin)'}`}
      >
        <div aria-hidden className={`absolute inset-x-0 top-1/2 -z-10 xl:left-[30%] h-(--fat) -translate-y-1/2 transition-opacity ${ease} ${open ? '' : 'opacity-0 group-focus-within:opacity-60 group-hover:opacity-60'}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            style={{ '--phone': focus[0], '--desktop': focus[1] } as CSSProperties}
            className="size-full object-cover object-(--phone) xl:object-(--desktop)"
          />
          <span className="absolute inset-0 bg-linear-to-t from-(--bar) from-35% to-ink/20 to-75% xl:bg-linear-to-r xl:from-(--bar) xl:from-0% xl:to-transparent xl:to-45%" />
        </div>

        <h3 className="font-display text-heading uppercase">
          {/* The button covers the whole thin bar. */}
          <button
            type="button"
            onClick={onOpen}
            aria-expanded={open}
            aria-controls={id}
            className={`flex h-(--thin) w-full items-center justify-between px-5 text-left uppercase outline-offset-[-4px] focus-visible:rounded-2xl focus-visible:outline-2 focus-visible:outline-lime xl:px-8 ${open ? 'cursor-default' : 'cursor-pointer'}`}
          >
            {title}
            <span aria-hidden className={`relative grid size-10 shrink-0 place-items-center rounded-full text-ink transition-colors ${ease} ${open ? 'bg-lime' : 'bg-white group-hover:bg-lime'}`}>
              <span className="absolute h-0.5 w-4 bg-current" />
              <span className={`absolute h-4 w-0.5 bg-current transition-transform ${ease} ${open ? 'scale-y-0' : ''}`} />
            </span>
          </button>
        </h3>

        <div
          id={id}
          className={`absolute inset-x-0 top-[calc(var(--fat)-1.25rem)] -translate-y-full px-5 transition-[opacity,visibility] xl:top-[calc(var(--fat)-2rem)] xl:max-w-[min(27rem,48%)] xl:px-8 motion-reduce:transition-none ${open ? 'visible opacity-100 delay-200 duration-500' : 'invisible opacity-0 duration-150'}`}
        >
          <p className="text-body text-white/90">{text}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-body font-semibold">
            {work.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}
