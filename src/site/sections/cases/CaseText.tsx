import { useRef } from 'react';
import type { CaseProject } from '@/site/content/cases';
import { SwapText, type SwapState, useSwap } from '@/site/ui/SwapText';

/** Name, challenge and solution of one project. The name changes letter by letter, the texts line by line. */
export function CaseText({ project, state }: { project: CaseProject; state: SwapState }) {
  const root = useRef<HTMLElement>(null);
  const { name, kind, challenge, solution } = project;
  useSwap(root, state);

  return (
    <article ref={root} data-swap="wait" className="col-start-1 row-start-1">
      <h3 className="font-display text-heading uppercase lg:text-[min(2.7vw,6svh)]">
        <SwapText by="letter" text={name} start={0.15} />{' '}
        <span className="inline-block font-text text-body font-normal text-white/75 normal-case md:ml-2 lg:ml-0 lg:text-base short:text-sm">
          <SwapText by="line" text={kind} start={0.4} />
        </span>
      </h3>
      <div className="mt-5 grid gap-5 md:grid-cols-2 md:gap-10 lg:mt-3 lg:grid-cols-1 lg:gap-3 short:mt-1.5 short:gap-1.5 short:text-sm">
        <div>
          <h4 className="font-semibold">
            <SwapText by="line" text="Challenge" start={0.25} />
          </h4>
          <p className="mt-1.5 text-white/85 lg:mt-0.5">
            <SwapText by="line" text={challenge} start={0.32} />
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-lime">
            <SwapText by="line" text="Solution" start={0.4} />
          </h4>
          <p className="mt-1.5 text-white/85 lg:mt-0.5">
            <SwapText by="line" text={solution} start={0.47} />
          </p>
        </div>
      </div>
    </article>
  );
}

/** What a result counts. */
export function CaseLabel({ text, state, start }: { text: string; state: SwapState; start: number }) {
  const root = useRef<HTMLSpanElement>(null);
  useSwap(root, state);
  return (
    <span ref={root} data-swap="wait" className="block">
      <SwapText by="line" text={text} start={start} />
    </span>
  );
}
