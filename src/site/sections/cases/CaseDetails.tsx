import { useEffect, useRef, useState } from 'react';
import type { CaseGroup, CaseProject } from '@/site/content/cases';
import { Icon } from '@/site/ui/Icon';
import { RollingNumber } from '@/site/ui/RollingNumber';
import { CaseLabel, CaseText } from './CaseText';

type Props = { projects: (CaseProject & { group: CaseGroup })[]; front: number; live: boolean };

/** What stands below the ring. All texts lie on top of each other, so the height never jumps; the numbers are shared and roll. */
export function CaseDetails({ projects, front, live }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const texts = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { rootMargin: '0px 0px -12% 0px' });
    observer.observe(root.current!);
    observer.observe(texts.current!);
    return () => observer.disconnect();
  }, []);
  // The project before this one stays for a moment, so its text can leave.
  const [[now, last], setShown] = useState([front, -1]);
  if (now !== front) setShown([front, now]);
  const { results, sample, group } = projects[front];

  return (
    <div className="mt-6 grid gap-8 px-5 md:px-12 lg:contents">
      <div ref={texts} aria-live={live ? 'polite' : 'off'} className="relative grid lg:self-end lg:[grid-area:texts]">
        {projects.map((project, index) => (
          <CaseText key={project.name} project={project} state={!seen ? 'wait' : index === front ? 'in' : index === last ? 'out' : 'wait'} />
        ))}
      </div>

      <div ref={root} className="relative flex flex-col justify-between gap-6 max-lg:order-first lg:gap-[2.5svh] lg:self-end lg:[grid-area:numbers]">
        <dl className="grid grid-cols-[1.4fr_1fr_1.15fr] gap-3 md:gap-6 lg:grid-cols-1 lg:gap-[1.6svh]">
          {results.map(([value, label], slot) => (
            <div key={slot} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-sm lg:mt-0.5 short:mt-0 short:text-sm max-md:min-h-[2lh] text-white/80 md:text-base">
                <CaseLabel key={label} text={label} state={seen ? 'in' : 'wait'} start={0.2 + slot * 0.1} />
              </dt>
              <dd className="font-display text-[clamp(2.25rem,4.6vw,5.5rem)] lg:text-[min(5vw,9.5svh)] short:text-[min(4vw,7svh)] leading-[1.1] text-lime">
                <RollingNumber value={value} on={seen} />
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap content-start items-center gap-x-5 gap-y-3 short:gap-x-3 short:gap-y-1.5 max-md:min-h-24">
          <a href={group.link[1]} className="group/link inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 font-semibold text-ink transition-colors duration-300 hover:bg-lime">
            {group.link[0]}
            <Icon name="arrow-up-right-01" className="size-5 transition-transform duration-300 group-hover/link:rotate-45" />
          </a>
          {group.note && <p className="text-sm text-white/75 short:text-xs">{group.note}</p>}
        </div>
      </div>
    </div>
  );
}
