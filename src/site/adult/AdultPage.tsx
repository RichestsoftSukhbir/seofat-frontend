import { Show } from './Show';
import type { AdultContent } from './types';

/** Any adult page: the sections its content file lists, in that order. */
export function AdultPage({ content }: { content: AdultContent }) {
  return (
    <main>
      {content.sections.map((section, index) => (
        <Show key={index} section={section} />
      ))}
    </main>
  );
}
