'use client';

import dynamic from 'next/dynamic';
import { CleanShow } from '@/site/clean/CleanShow';
import { Contact } from '@/site/sections/contact/Contact';
import { Faq } from '@/site/sections/faq/Faq';
import type { Section } from './types';

const Board = dynamic(() => import('./sections/Board').then((file) => file.Board));
const Compare = dynamic(() => import('./sections/Compare').then((file) => file.Compare));
const Films = dynamic(() => import('./sections/Films').then((file) => file.Films));
const Glass = dynamic(() => import('./sections/Glass').then((file) => file.Glass));
const Logos = dynamic(() => import('./sections/Logos').then((file) => file.Logos));
const Plans = dynamic(() => import('./sections/Plans').then((file) => file.Plans));
const Pull = dynamic(() => import('./sections/Pull').then((file) => file.Pull));
const Pulse = dynamic(() => import('./sections/Pulse').then((file) => file.Pulse));
const Scope = dynamic(() => import('./sections/Scope').then((file) => file.Scope));
const Score = dynamic(() => import('./sections/Score').then((file) => file.Score));
const Sides = dynamic(() => import('./sections/Sides').then((file) => file.Sides));const Turns = dynamic(() => import('./sections/Turns').then((file) => file.Turns));

const Industries = dynamic(() => import('@/site/sections/industries/Industries').then((file) => file.Industries));
const Journey = dynamic(() => import('@/site/sections/journey/Journey').then((file) => file.Journey));
const Services = dynamic(() => import('@/site/sections/services/Services').then((file) => file.Services));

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
    case 'score':
      return <Score {...section} />;
    case 'compare':
      return <Compare {...section} />;
    case 'services':
      return <Services services={section} />;
    case 'journey':
      return <Journey journey={section} />;
    case 'industries':
      return <Industries industries={section} />;
    case 'pull':
      return <Pull {...section} />;
    case 'turns':
      return <Turns {...section} />;
    case 'faq':
      return <Faq faq={{ title: [section.title], questions: section.questions }} />;
    case 'contact':
      return <Contact long={section.title.length > 22} title={section.title} text={section.texts} button={section.button} />;
    default:
      return <CleanShow section={section} />;
  }
}
