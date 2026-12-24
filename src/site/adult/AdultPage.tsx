import { Fragment } from 'react';
import { Contact } from '@/site/sections/contact/Contact';
import { Faq } from '@/site/sections/faq/Faq';
import { Bands } from './sections/Bands';
import { Banner } from './sections/Banner';
import { Billboard } from './sections/Billboard';
import { Blinds } from './sections/Blinds';
import { Counters } from './sections/Counters';
import { Dial } from './sections/Dial';
import { Globe } from './sections/Globe';
import { Keyhole } from './sections/Keyhole';
import { Lipsticks } from './sections/Lipsticks';
import { Paper } from './sections/Paper';
import { Price } from './sections/Price';
import { Wall } from './sections/Wall';
import type { AdultContent, Section } from './types';

function show(section: Section) {
  switch (section.type) {
    case 'keyhole':
      return <Keyhole {...section} />;
    case 'counters':
      return <Counters {...section} />;
    case 'paper':
      return <Paper {...section} />;
    case 'billboard':
      return <Billboard {...section} />;
    case 'dial':
      return <Dial {...section} />;
    case 'lipsticks':
      return <Lipsticks {...section} />;
    case 'price':
      return <Price {...section} />;
    case 'wall':
      return <Wall {...section} />;
    case 'banner':
      return <Banner {...section} />;
    case 'bands':
      return <Bands {...section} />;
    case 'blinds':
      return <Blinds {...section} />;
    case 'globe':
      return <Globe {...section} />;
    case 'faq':
      return <Faq faq={{ title: [section.title], questions: section.questions }} />;
    case 'contact':
      return <Contact title={section.title} text={section.texts} button={section.button} long />;
  }
}

/** Any adult page: the sections its content file lists, in that order. */
export function AdultPage({ content }: { content: AdultContent }) {
  return (
    <main>
      {content.sections.map((section, index) => (
        <Fragment key={index}>{show(section)}</Fragment>
      ))}
    </main>
  );
}
