'use client';

import dynamic from 'next/dynamic';
import { CleanShow } from '@/site/clean/CleanShow';
import { Contact } from '@/site/sections/contact/Contact';
import { Faq } from '@/site/sections/faq/Faq';
import type { Section } from './types';

const Board = dynamic(() => import('./sections/Board').then((file) => file.Board));
const Films = dynamic(() => import('./sections/Films').then((file) => file.Films));
const Glass = dynamic(() => import('./sections/Glass').then((file) => file.Glass));
const Logos = dynamic(() => import('./sections/Logos').then((file) => file.Logos));
const Plans = dynamic(() => import('./sections/Plans').then((file) => file.Plans));
const Pulse = dynamic(() => import('./sections/Pulse').then((file) => file.Pulse));
const Scope = dynamic(() => import('./sections/Scope').then((file) => file.Scope));
const Sides = dynamic(() => import('./sections/Sides').then((file) => file.Sides));
const Voices = dynamic(() => import('./sections/Voices').then((file) => file.Voices));

/** One section. A page only loads the code of the sections it has; that needs a client component (Next.js does not split imports of the server). */
export function Show({ section }: { section: Section }) {
  switch (section.type) {
    case 'pulse':
      return <Pulse {...section} />;
    case 'board':
      return <Board {...section} />;
    case 'logos':
      return <Logos {...section} />;
    case 'sides':
      return <Sides {...section} />;
    case 'films':
      return <Films {...section} />;
    case 'glass':
      return <Glass {...section} />;
    case 'plans':
      return <Plans {...section} />;
    case 'scope':
      return <Scope {...section} />;
    case 'voices':
      return <Voices {...section} />;
    case 'faq':
      return <Faq faq={{ title: [section.title], questions: section.questions }} />;
    case 'contact':
      return <Contact long={section.title.length > 22} title={section.title} text={section.texts} button={section.button} />;
    default:
      return <CleanShow section={section} />;
  }
}
