'use client';

import { type MouseEvent, useRef } from 'react';
import { cases } from '@/site/content/cases';
import { Icon } from '@/site/ui/Icon';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { CaseDetails } from './CaseDetails';
import { RingCanvas } from './RingCanvas';
import type { RingScene } from './scene';
import { useRing } from './useRing';

const { groups } = cases;
const projects = groups.flatMap((group) => group.projects.map((project) => ({ ...project, group })));

const round = 'grid size-12 cursor-pointer place-items-center rounded-full bg-white/10 transition-colors duration-300 hover:bg-lime hover:text-ink';

/**
 * Hall of fame for projects: a ring of cards, bent like a cylinder, turns around a 3D figure (scene/). The front card is wide and in
 * color, the others are narrow. The projects come group by group, and with each group the figure dissolves into the next one:
 * poker chips, a heart with horns, a magnet.
 * On computers everything fits on one screen: texts on the left, the ring in the middle, numbers on the right.
 */
export function Cases() {
  const { stage, front, playing, setPlaying, show, step, drag, choose, hold, place } = useRing(projects.length);
  const scene = useRef<RingScene>(null);
  const { group } = projects[front];

  return (
    <section className="relative overflow-x-clip bg-ink pt-24 pb-20 text-white lg:grid lg:h-svh lg:min-h-[40rem] lg:grid-cols-[23vw_minmax(0,1fr)_18vw] lg:grid-rows-[auto_minmax(0,1fr)_auto] lg:px-12 lg:pb-16 short:pt-20 short:pb-10 lg:[grid-template-areas:'title_ring_lead'_'texts_ring_numbers'_'texts_choice_numbers']">
      <RevealHeadline size="title" lines={cases.title} className="px-5 md:px-12 lg:px-0 lg:text-[min(7vw,14svh)] short:text-[min(7vw,10.5svh)] lg:[grid-area:title]" />
      <p className="mt-6 max-w-[56ch] px-5 text-lead text-white/80 md:px-12 lg:mt-2 lg:px-0 lg:text-base short:text-sm lg:[grid-area:lead]">{cases.lead}</p>

      <div
        ref={stage}
        onPointerDown={drag}
        onClick={choose((event: MouseEvent) => {
          const card = scene.current?.pick(event.clientX, event.clientY);
          if (card != null) show(card);
        })}
        className="relative mt-2 h-[92vw] cursor-grab touch-pan-y select-none active:cursor-grabbing md:h-[min(66svh,72vw)] lg:-mx-6 lg:mt-0 lg:h-auto lg:[grid-area:ring]"
      >
        <RingCanvas cards={projects} front={front} shape={groups.indexOf(group)} turn={place} scene={scene} />
      </div>

      <div className="relative lg:[grid-area:choice]">
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 px-5 lg:gap-[0.8vw] lg:px-0">
          <button type="button" aria-label="Previous project" onClick={choose(() => step(-1))} className={round}>
            <Icon name="arrow-up-right-01" className="size-6 -rotate-135" />
          </button>
          <ul className="flex gap-1 rounded-full bg-white/10 p-1 max-md:order-last">
            {groups.map((item) => (
              <li key={item.name}>
                <button
                  type="button"
                  aria-pressed={item === group}
                  onClick={choose(() => show(projects.findIndex((project) => project.group === item)))}
                  className={`min-h-11 cursor-pointer rounded-full px-4 font-semibold whitespace-nowrap transition-colors duration-300 md:px-6 lg:px-[clamp(0.75rem,1.3vw,1.5rem)] ${item === group ? 'bg-lime text-ink' : 'hover:bg-white/15'}`}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
          <button type="button" aria-label="Next project" onClick={choose(() => step(1))} className={round}>
            <Icon name="arrow-up-right-01" className="size-6 rotate-45" />
          </button>
          <button type="button" aria-label={playing ? 'Stop turning' : 'Turn by itself'} onClick={() => setPlaying(!playing)} className={round}>
            <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-5">
              <path d={playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4l13 8-13 8z'} />
            </svg>
          </button>
        </div>

        {/* Straight to a project of the group that is shown. All lists lie on top of each other, so nothing below them moves. */}
        <div className="mt-3 grid px-3 lg:mt-1 lg:-mx-8 lg:px-0">
          {groups.map((item) => (
            <ul
              key={item.name}
              aria-label={`${item.name} projects`}
              className={`col-start-1 row-start-1 flex flex-wrap content-start justify-center gap-x-1 transition-[opacity,visibility] duration-300 motion-reduce:transition-none ${item === group ? 'delay-100' : 'invisible opacity-0'}`}
            >
              {projects.map(
                (project, index) =>
                  project.group === item && (
                    <li key={project.name}>
                      <button
                        type="button"
                        aria-pressed={index === front}
                        onClick={choose(() => show(index))}
                        className="group/name min-h-11 cursor-pointer px-3 text-white/75 transition-colors duration-300 hover:text-white aria-pressed:text-lime"
                      >
                        {project.name}
                        <span aria-hidden className="mt-0.5 block h-0.5 origin-left scale-x-0 rounded-full bg-lime transition-transform duration-500 ease-out group-hover/name:scale-x-30 group-aria-pressed/name:scale-x-100 motion-reduce:transition-none" />
                      </button>
                    </li>
                  ),
              )}
            </ul>
          ))}
        </div>
      </div>

      <div className="lg:contents" onPointerEnter={hold(true)} onPointerLeave={hold(false)} onFocus={hold(true)} onBlur={hold(false)}>
        <CaseDetails projects={projects} front={front} live={!playing} />
      </div>
    </section>
  );
}
