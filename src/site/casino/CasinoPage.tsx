import { Fragment } from 'react';
import { Contact } from '@/site/sections/contact/Contact';
import { Faq } from '@/site/sections/faq/Faq';
import { Banner } from './sections/Banner';
import { Dealer } from './sections/Dealer';
import { Dealt } from './sections/Dealt';
import { Die } from './sections/Die';
import { Felt } from './sections/Felt';
import { HouseRules } from './sections/HouseRules';
import { Lead } from './sections/Lead';
import { Proof } from './sections/Proof';
import { Slips } from './sections/Slips';
import { Stacks } from './sections/Stacks';
import { Suits } from './sections/Suits';
import { TenSeats } from './sections/ten-seats/TenSeats';
import { ThreeTables } from './sections/ThreeTables';
import { Trail } from './sections/Trail';
import { Wheel } from './sections/Wheel';
import { Word } from './sections/Word';
import type { CasinoContent, Section } from './types';

function show(section: Section) {
  switch (section.type) {
    case 'ten-seats':
      return <TenSeats {...section} />;
    case 'three-tables':
      return <ThreeTables {...section} />;
    case 'slips':
      return <Slips {...section} />;
    case 'lead':
      return <Lead {...section} />;
    case 'felt':
      return <Felt {...section} />;
    case 'dealer':
      return <Dealer {...section} />;
    case 'wheel':
      return <Wheel {...section} />;
    case 'proof':
      return <Proof {...section} />;
    case 'house-rules':
      return <HouseRules {...section} />;
    case 'stacks':
      return <Stacks {...section} />;
    case 'banner':
      return <Banner {...section} />;
    case 'dealt':
      return <Dealt {...section} />;
    case 'trail':
      return <Trail {...section} />;
    case 'word':
      return <Word {...section} />;
    case 'suits':
      return <Suits {...section} />;
    case 'die':
      return <Die {...section} />;
    case 'faq':
      return <Faq faq={{ title: [section.title], questions: section.questions }} />;
    case 'contact':
      return <Contact title={section.title} text={section.texts} button={section.button} long />;
  }
}

/** Any casino page: the sections its content file lists, in that order. */
export function CasinoPage({ content }: { content: CasinoContent }) {
  return (
    <main>
      {content.sections.map((section, index) => (
        <Fragment key={index}>{show(section)}</Fragment>
      ))}
    </main>
  );
}
