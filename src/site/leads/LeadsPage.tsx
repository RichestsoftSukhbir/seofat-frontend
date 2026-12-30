import { Show } from './Show';
import type { LeadsContent } from './types';

/** Any lead generation page: the sections its content file lists, in that order. */
export function LeadsPage({ content }: { content: LeadsContent }) {
  return (
    <main>
      {content.sections.map((section, index) => (
        <Show key={index} section={section} />
      ))}
    </main>
  );
}
