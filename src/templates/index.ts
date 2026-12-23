import { type ComponentType, createElement } from 'react';
import type { CasinoContent } from '@/site/casino/types';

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

/**
 * Every design an editor can pick in WordPress. The key is what WordPress stores on the page,
 * so do not rename a key that is in use. A key must differ from the old theme's file names (no ".php").
 * The homepage is not here, it has its own address: src/app/(site)/page.tsx
 */
export const templates: Record<string, Template> = {
  'casino/igaming-seo-services': casino('iGaming SEO services', () => import('@/site/casino/content/igaming-seo-services')),
  'casino/seo-for-casino': casino('Casino SEO services', () => import('@/site/casino/content/seo-for-casino')),
};
