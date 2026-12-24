'use client';

import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import type { Question } from '@/site/content/faq';

gsap.registerPlugin(ScrollTrigger);

const ease = 'duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

/** The list of questions. One can be open at a time; the answers are always in the page for search engines. */
export function Questions({ questions }: { questions: Question[] }) {
  const root = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(0);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-question]', { y: 48, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.07, scrollTrigger: { trigger: root.current, start: 'top 80%' } });
      });
    },
    { scope: root },
  );

  return (
    <ul ref={root}>
      {questions.map(({ question, answer }, index) => {
        const isOpen = index === open;
        const id = `faq-answer-${index}`;
        return (
          <li key={question} data-question className="group relative border-b border-white/15">
            {/* The line under the open question is lime. */}
            <span aria-hidden className={`absolute inset-x-0 -bottom-px h-px origin-left bg-lime transition-transform ${ease} ${isOpen ? '' : 'scale-x-0'}`} />
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                aria-controls={id}
                className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left text-subhead font-semibold focus-visible:rounded-lg focus-visible:outline-2 focus-visible:outline-lime lg:py-7"
              >
                <span className={`transition-transform ${ease} ${isOpen ? '' : 'lg:group-hover:translate-x-3'}`}>{question}</span>
                <span aria-hidden className={`relative grid size-10 shrink-0 place-items-center rounded-full text-ink transition-colors ${ease} ${isOpen ? 'bg-lime' : 'bg-white group-hover:bg-lime'}`}>
                  <span className="absolute h-0.5 w-4 bg-current" />
                  <span className={`absolute h-4 w-0.5 bg-current transition-transform ${ease} ${isOpen ? 'scale-y-0' : ''}`} />
                </span>
              </button>
            </h3>
            <div id={id} className={`grid transition-[grid-template-rows,visibility] ${ease} ${isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <p className={`max-w-[62ch] pr-6 pb-8 whitespace-pre-line text-lead text-white/80 transition-opacity ${ease} ${isOpen ? '' : 'opacity-0'}`}>{answer}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
