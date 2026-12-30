'use client';

import dynamic from 'next/dynamic';
import { CleanShow } from '@/site/clean/CleanShow';
import { Contact } from '@/site/sections/contact/Contact';
import { Faq } from '@/site/sections/faq/Faq';
import type { Section } from './types';

const Chapters = dynamic(() => import('./sections/Chapters').then((file) => file.Chapters));
const Checks = dynamic(() => import('./sections/Checks').then((file) => file.Checks));
const Globe = dynamic(() => import('./sections/Globe').then((file) => file.Globe));
const Paper = dynamic(() => import('./sections/Paper').then((file) => file.Paper));
const Pearls = dynamic(() => import('./sections/Pearls').then((file) => file.Pearls));
const Phone = dynamic(() => import('./sections/Phone').then((file) => file.Phone));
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
    case 'paper':
      return <Paper {...section} />;
    case 'wall':
      return <Wall {...section} />;
    case 'globe':
      return <Globe {...section} />;
    case 'chapters':
      return <Chapters {...section} />;
    case 'checks':
      return <Checks {...section} />;
    case 'pearls':
      return <Pearls {...section} />;
    case 'phone':
      return <Phone {...section} />;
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
    default:
      return <CleanShow section={section} />;
  }
}
