'use client';

import dynamic from 'next/dynamic';
import { Contact } from '@/site/sections/contact/Contact';
import { Faq } from '@/site/sections/faq/Faq';
import type { Section } from './types';

const Bands = dynamic(() => import('./sections/Bands').then((file) => file.Bands));
const Banner = dynamic(() => import('./sections/Banner').then((file) => file.Banner));
const Billboard = dynamic(() => import('./sections/Billboard').then((file) => file.Billboard));
const Blinds = dynamic(() => import('./sections/Blinds').then((file) => file.Blinds));
const Chapters = dynamic(() => import('./sections/Chapters').then((file) => file.Chapters));
const Checks = dynamic(() => import('./sections/Checks').then((file) => file.Checks));
const Counters = dynamic(() => import('./sections/Counters').then((file) => file.Counters));
const Dial = dynamic(() => import('./sections/Dial').then((file) => file.Dial));
const Globe = dynamic(() => import('./sections/Globe').then((file) => file.Globe));
const Keyhole = dynamic(() => import('./sections/Keyhole').then((file) => file.Keyhole));
const Lipsticks = dynamic(() => import('./sections/Lipsticks').then((file) => file.Lipsticks));
const Opening = dynamic(() => import('./sections/opening/Opening').then((file) => file.Opening));
const Paper = dynamic(() => import('./sections/Paper').then((file) => file.Paper));
const Pearls = dynamic(() => import('./sections/Pearls').then((file) => file.Pearls));
const Phone = dynamic(() => import('./sections/Phone').then((file) => file.Phone));
const Price = dynamic(() => import('./sections/Price').then((file) => file.Price));
const Prints = dynamic(() => import('./sections/Prints').then((file) => file.Prints));
const Quotes = dynamic(() => import('./sections/Quotes').then((file) => file.Quotes));
const Reel = dynamic(() => import('./sections/Reel').then((file) => file.Reel));
const Rewrite = dynamic(() => import('./sections/Rewrite').then((file) => file.Rewrite));
const Rooms = dynamic(() => import('./sections/Rooms').then((file) => file.Rooms));
const Stack = dynamic(() => import('./sections/Stack').then((file) => file.Stack));
const Story = dynamic(() => import('./sections/Story').then((file) => file.Story));
const Wall = dynamic(() => import('./sections/Wall').then((file) => file.Wall));

/** One section. A page only loads the code of the sections it has; that needs a client component (Next.js does not split imports of the server). */
export function Show({ section }: { section: Section }) {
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
    case 'opening':
      return <Opening {...section} />;
    case 'chapters':
      return <Chapters {...section} />;
    case 'checks':
      return <Checks {...section} />;
    case 'pearls':
      return <Pearls {...section} />;
    case 'phone':
      return <Phone {...section} />;
    case 'prints':
      return <Prints {...section} />;
    case 'quotes':
      return <Quotes {...section} />;
    case 'reel':
      return <Reel {...section} />;
    case 'rewrite':
      return <Rewrite {...section} />;
    case 'rooms':
      return <Rooms {...section} />;
    case 'stack':
      return <Stack {...section} />;
    case 'story':
      return <Story {...section} />;
    case 'faq':
      return <Faq faq={{ title: [section.title], questions: section.questions }} />;
    case 'contact':
      return <Contact title={section.title} text={section.texts} button={section.button} long />;
  }
}
