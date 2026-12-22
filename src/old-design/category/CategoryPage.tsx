import type { CSSProperties } from 'react';
import { Deal } from './sections/Deal';
import { Hero } from './sections/Hero';
import { Channels, Contact, Cta, Expect, Faq, Ledger, Panels, Rules, Statement } from './sections/Static';
import { Versus } from './sections/Versus';
import { Word } from './sections/Word';
import type { CategoryContent, Section } from './types';

function render(section: Section) {
  switch (section.type) {
    case 'statement':
      return <Statement {...section} />;
    case 'versus':
      return <Versus {...section} />;
    case 'deal':
      return (
        <Deal
          {...section}
          cards={section.cards.map(({ icon: Icon, ...card }) => ({
            ...card,
            icon: <Icon className="size-8 text-(--base)" strokeWidth={2.2} aria-hidden />,
          }))}
        />
      );
    case 'word':
      return <Word {...section} />;
    case 'panels':
      return <Panels {...section} />;
    case 'rules':
      return <Rules {...section} />;
    case 'expect':
      return <Expect {...section} />;
    case 'channels':
      return <Channels {...section} />;
    case 'ledger':
      return <Ledger {...section} />;
    case 'cta':
      return <Cta {...section} />;
    case 'faq':
      return <Faq {...section} />;
  }
}

/** The shared design of a page category. Everything that differs between pages is in the content file. */
export function CategoryPage({ content }: { content: CategoryContent }) {
  const { base, soft, pop } = content.theme;
  return (
    <div style={{ '--base': base, '--soft': soft, '--pop': pop } as CSSProperties}>
      <Hero hero={content.hero} />
      {content.sections.map((section, i) => (
        <div key={i}>{render(section)}</div>
      ))}
      <Contact {...content.contact} />
    </div>
  );
}
