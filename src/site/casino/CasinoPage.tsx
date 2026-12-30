import { Fragment } from 'react';
import { CleanShow } from '@/site/clean/CleanShow';
import { Contact } from '@/site/sections/contact/Contact';
import { Faq } from '@/site/sections/faq/Faq';
import { Cta } from '@/site/ui/cta/Cta';
import { Board } from './sections/Board';
import { Chapters } from './sections/Chapters';
import { Dealer } from './sections/Dealer';
import { Dealt } from './sections/Dealt';
import { Die } from './sections/Die';
import { Felt } from './sections/Felt';
import { Fill } from './sections/Fill';
import { Fold } from './sections/Fold';
import { HouseRules } from './sections/HouseRules';
import { Lead } from './sections/Lead';
import { Pile } from './sections/Pile';
import { Proof } from './sections/Proof';
import { Slips } from './sections/Slips';
import { Start } from './sections/start/Start';
import { Suits } from './sections/Suits';
import { TenSeats } from './sections/ten-seats/TenSeats';
import { Trail } from './sections/Trail';
import { Wheel } from './sections/Wheel';
import { Word } from './sections/Word';
import type { CasinoContent, Section } from './types';

function show(section: Section) {
  switch (section.type) {
    case 'ten-seats':
      return <TenSeats {...section} />;
    case 'start':
      return <Start {...section} />;
    case 'chapters':
      return <Chapters {...section} />;
    case 'pile':
      return <Pile {...section} />;
    case 'board':
      return <Board {...section} />;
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
    case 'fold':
      return <Fold {...section} />;
    case 'fill':
      return <Fill {...section} />;
    case 'banner':
      return <Cta object={section.object} tone={section.object === 'dice' ? 'red' : 'lime'} title={section.title} texts={section.text ? [section.text] : []} action={section.action} next={section.next} />;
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
    default:
      return <CleanShow section={section} />;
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
