import { type ComponentType, createElement } from 'react';
import type { AdultContent } from '@/site/adult/types';
import type { CasinoContent } from '@/site/casino/types';
import type { LeadsContent } from '@/site/leads/types';

export type Template = {
  /** Label shown in the WordPress "Template" dropdown. */
  name: string;
  load: () => Promise<{ default: ComponentType }>;
};

/** A casino page: the casino sections filled with one content file. */
const casino = (name: string, load: () => Promise<{ default: CasinoContent }>): Template => ({
  name: `Casino: ${name}`,
  load: async () => {
    const [{ CasinoPage }, { default: content }] = await Promise.all([import('@/site/casino/CasinoPage'), load()]);
    return { default: () => createElement(CasinoPage, { content }) };
  },
});

/** An adult page: the adult sections filled with one content file. */
const adult = (name: string, load: () => Promise<{ default: AdultContent }>): Template => ({
  name: `Adult: ${name}`,
  load: async () => {
    const [{ AdultPage }, { default: content }] = await Promise.all([import('@/site/adult/AdultPage'), load()]);
    return { default: () => createElement(AdultPage, { content }) };
  },
});

/** A lead generation page: the lead generation sections filled with one content file. */
const leads = (name: string, load: () => Promise<{ default: LeadsContent }>): Template => ({
  name: `Leads: ${name}`,
  load: async () => {
    const [{ LeadsPage }, { default: content }] = await Promise.all([import('@/site/leads/LeadsPage'), load()]);
    return { default: () => createElement(LeadsPage, { content }) };
  },
});

/**
 * Every design an editor can pick in WordPress. The key is what WordPress stores on the page,
 * so do not rename a key that is in use. A key must differ from the old theme's file names (no ".php").
 * The homepage is not here, it has its own address: src/app/(site)/page.tsx
 */
export const templates: Record<string, Template> = {
  'casino/igaming-seo-services': casino('iGaming SEO services', () => import('@/site/casino/content/igaming-seo-services')),
  'casino/seo-for-casino': casino('Casino SEO services', () => import('@/site/casino/content/seo-for-casino')),
  'adult/adult-seo-services-agency': adult('Adult SEO agency', () => import('@/site/adult/content/adult-seo-services-agency')),
  'adult/escort-seo-agency-in-usa': adult('Escort SEO in the USA', () => import('@/site/adult/content/escort-seo-agency-in-usa')),
  'adult/escort-seo-agency-in-australia': adult('Escort SEO in Australia', () => import('@/site/adult/content/escort-seo-agency-in-australia')),
  'adult/escort-website-development': adult('Escort website development', () => import('@/site/adult/content/escort-website-development')),
  'adult/adult-toy-marketing': adult('Adult toy marketing', () => import('@/site/adult/content/adult-toy-marketing')),
  'adult/best-onlyfans-marketing-agency': adult('OnlyFans marketing', () => import('@/site/adult/content/best-onlyfans-marketing-agency')),
  'adult/adult-seo-for-nsfw': adult('Adult SEO for NSFW websites', () => import('@/site/adult/content/adult-seo-for-nsfw')),
  'adult/adult-app-marketing': adult('Adult app marketing', () => import('@/site/adult/content/adult-app-marketing')),
  'adult/adult-entertainment-marketing-seo': adult('Adult entertainment SEO', () => import('@/site/adult/content/adult-entertainment-marketing-seo')),
  'adult/escort-seo-agency-in-dubai': adult('Escort SEO in Dubai', () => import('@/site/adult/content/escort-seo-agency-in-dubai')),
  'adult/white-label-adult-seo': adult('White label adult SEO', () => import('@/site/adult/content/white-label-adult-seo')),
  'adult/hire-an-adult-seo-company': adult('Hire an adult SEO company', () => import('@/site/adult/content/hire-an-adult-seo-company')),
  'casino/seo-services-for-casino-industry': casino('SEO services for the casino industry', () => import('@/site/casino/content/seo-services-for-casino-industry')),
  'casino/casino-backlinks': casino('Casino backlinks', () => import('@/site/casino/content/casino-backlinks')),
  'casino/seo-for-gambling-websites': casino('Gambling SEO strategies', () => import('@/site/casino/content/seo-for-gambling-websites')),
  'casino/seo-strategy-for-online-casino-gambling-agency': casino('SEO strategy for online casinos', () => import('@/site/casino/content/seo-strategy-for-online-casino-gambling-agency')),
  'casino/link-building-strategies-for-casino-websites': casino('Link building for casinos', () => import('@/site/casino/content/link-building-strategies-for-casino-websites')),
  'casino/casino-lead-generation-agencies-usa': casino('Casino lead generation agencies', () => import('@/site/casino/content/casino-lead-generation-agencies-usa')),
  'casino/online-casino-marketing-agencies': casino('Online casino marketing agencies', () => import('@/site/casino/content/online-casino-marketing-agencies')),
  'casino/online-casino-marketing-companies-usa': casino('Online casino marketing companies', () => import('@/site/casino/content/online-casino-marketing-companies-usa')),
  'casino/casino-seo-services-in-fujairah': casino('Casino SEO in Fujairah', () => import('@/site/casino/content/casino-seo-services-in-fujairah')),
  'casino/casino-seo-agency-in-ukraine': casino('Casino SEO in Ukraine', () => import('@/site/casino/content/casino-seo-agency-in-ukraine')),
  'adult/seo-guide-for-adult-website': adult('Adult SEO guide', () => import('@/site/adult/content/seo-guide-for-adult-website')),
  'leads/lead-generation-services': leads('Lead generation services', () => import('@/site/leads/content/lead-generation-services')),
  'leads/healthcare-lead-generation': leads('Healthcare lead generation', () => import('@/site/leads/content/healthcare-lead-generation')),
  'leads/education-lead-generation': leads('Education lead generation', () => import('@/site/leads/content/education-lead-generation')),
  'leads/lawyer-lead-generation': leads('Lawyer lead generation', () => import('@/site/leads/content/lawyer-lead-generation')),
  'leads/real-estate-lead-generation': leads('Real estate lead generation', () => import('@/site/leads/content/real-estate-lead-generation')),
  'leads/lead-generation-packages': leads('Lead generation packages', () => import('@/site/leads/content/lead-generation-packages')),
};
