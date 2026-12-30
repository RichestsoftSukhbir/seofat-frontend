'use client';

import dynamic from 'next/dynamic';
import type { Clean } from './types';

const Around = dynamic(() => import('./sections/Around').then((file) => file.Around));
const Cards = dynamic(() => import('./sections/Cards').then((file) => file.Cards));
const Cases = dynamic(() => import('./sections/Cases').then((file) => file.Cases));
const Cost = dynamic(() => import('./sections/Cost').then((file) => file.Cost));
const Counters = dynamic(() => import('./sections/Counters').then((file) => file.Counters));
const Giant = dynamic(() => import('./sections/Giant').then((file) => file.Giant));
const Hero = dynamic(() => import('./sections/Hero').then((file) => file.Hero));
const Names = dynamic(() => import('./sections/Names').then((file) => file.Names));
const Opening = dynamic(() => import('./sections/Opening').then((file) => file.Opening));
const Scene = dynamic(() => import('./sections/Scene').then((file) => file.Scene));
const Split = dynamic(() => import('./sections/Split').then((file) => file.Split));
const Steps = dynamic(() => import('./sections/Steps').then((file) => file.Steps));
const Statement = dynamic(() => import('./sections/Statement').then((file) => file.Statement));
const Voices = dynamic(() => import('./sections/Voices').then((file) => file.Voices));

/** One clean section. A page only loads the code of the sections it has. */
export function CleanShow({ section }: { section: Clean }) {
  switch (section.type) {
    case 'hero':
      return <Hero {...section} />;
    case 'statement':
      return <Statement {...section} />;
    case 'split':
      return <Split {...section} />;
    case 'giant':
      return <Giant {...section} />;
    case 'cases':
      return <Cases {...section} />;
    case 'names':
      return <Names {...section} />;
    case 'around':
      return <Around {...section} />;
    case 'cards':
      return <Cards {...section} />;
    case 'counters':
      return <Counters {...section} />;
    case 'steps':
      return <Steps {...section} />;
    case 'cost':
      return <Cost {...section} />;
    case 'opening':
      return <Opening {...section} />;
    case 'voices':
      return <Voices {...section} />;
    case 'scene':
      return <Scene {...section} />;
  }
}
