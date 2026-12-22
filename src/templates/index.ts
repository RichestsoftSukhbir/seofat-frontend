import { type ComponentType, createElement } from 'react';
import { CategoryPage } from '@/old-design/category/CategoryPage';
import type { CategoryContent } from '@/old-design/category/types';

export type Template = {
  /** Label shown in the WordPress "Template" dropdown. */
  name: string;
  load: () => Promise<{ default: ComponentType }>;
};

/** A page of a category: the shared design filled with one content file. */
const category = (name: string, load: () => Promise<{ default: CategoryContent }>): Template => ({
  name,
  load: async () => {
    const { default: content } = await load();
    return { default: () => createElement(CategoryPage, { content }) };
  },
});

/**
 * Every design an editor can pick in WordPress. The key is what WordPress stores on the page,
 * so do not rename a key that is in use. A key must differ from the old theme's file names (no ".php").
 */
export const templates: Record<string, Template> = {
  home: { name: 'Home', load: () => import('@/old-design/home/Home') },
  'casino/seo-for-casino': category(
    'Casino: Casino SEO services',
    () => import('@/old-design/category/content/casino/seo-for-casino'),
  ),
  'marketing-automation-agency': {
    name: 'Marketing Automation Agency',
    load: () => import('@/old-design/marketing-automation/MarketingAutomation'),
  },
};
