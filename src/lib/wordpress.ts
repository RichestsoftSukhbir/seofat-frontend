import 'server-only';

const trim = (url: string) => url.replace(/\/+$/, '');

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}. See .env.example.`);
  return trim(value);
}

export const WORDPRESS_URL = required('WORDPRESS_URL');
export const SITE_URL = required('SITE_URL');

/** Cache tag on every WordPress request. /api/revalidate clears it when an editor saves. */
export const CACHE_TAG = 'wordpress';

export type YoastHead = {
  title?: string;
  description?: string;
  robots?: Record<string, string>;
  canonical?: string;
  og_locale?: string;
  og_type?: string;
  og_title?: string;
  og_description?: string;
  og_url?: string;
  og_site_name?: string;
  og_image?: { url: string; width?: number; height?: number }[];
  article_published_time?: string;
  article_modified_time?: string;
  twitter_card?: string;
  twitter_title?: string;
  twitter_description?: string;
  twitter_image?: string;
  schema?: object;
};

export type WpEntry = {
  id: number;
  slug: string;
  link: string;
  parent?: number;
  template: string;
  title: { rendered: string };
  yoast_head_json?: YoastHead;
  seofat?: { lang_tag: string; schema_code: string; faq: { question: string; answer: string }[] };
};

async function wp<T>(route: string, params: Record<string, string | number> = {}): Promise<{ data: T; pages: number }> {
  const query = new URLSearchParams(Object.entries(params).map(([k, v]) => [k, String(v)]));
  const url = `${WORDPRESS_URL}/wp-json${route}?${query}`;
  const response = await fetch(url, { next: { tags: [CACHE_TAG], revalidate: 3600 } });
  // Throwing (instead of returning a 404) keeps the last good page online if WordPress is down.
  if (!response.ok) throw new Error(`WordPress returned ${response.status} for ${url}`);
  return { data: (await response.json()) as T, pages: Number(response.headers.get('x-wp-totalpages') ?? 1) };
}

const HEAD_FIELDS = 'id,slug,link,parent,template,title,yoast_head_json,seofat';

/** "https://cms.example.com/about-us/" -> "/about-us/" */
export function toPath(link: string): string {
  return link.startsWith(WORDPRESS_URL) ? link.slice(WORDPRESS_URL.length) || '/' : new URL(link).pathname;
}

/** Absolute WordPress addresses in SEO data become public addresses. */
export const publicUrl = (value: string) => value.replaceAll(WORDPRESS_URL, SITE_URL);

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…' };

export function plainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&(#x?[\da-f]+|\w+);/gi, (match, code: string) => {
      if (code[0] !== '#') return ENTITIES[code] ?? match;
      return String.fromCodePoint(/^#x/i.test(code) ? parseInt(code.slice(2), 16) : Number(code.slice(1)));
    })
    .trim();
}

const getSite = () => wp<{ front_page_id: number }>('/seofat/v1/site').then((r) => r.data);

/** Finds the WordPress page for a URL path such as "/about-us/". */
export async function getEntry(path: string): Promise<WpEntry | null> {
  if (path === '/') {
    const { front_page_id } = await getSite();
    const { data } = await wp<WpEntry[]>('/wp/v2/pages', { include: front_page_id, _fields: HEAD_FIELDS });
    return data[0] ?? null;
  }
  const slug = path.split('/').filter(Boolean).at(-1)!;
  const { data } = await wp<WpEntry[]>('/wp/v2/pages', { slug, _fields: HEAD_FIELDS });
  return data.find((page) => toPath(page.link) === path) ?? null;
}

/** Paths of the WordPress pages that use one of the given templates. */
export async function getPaths(templateKeys: string[]): Promise<string[]> {
  const paths: string[] = [];
  for (let page = 1, total = 1; page <= total; page++) {
    const { data, pages } = await wp<WpEntry[]>('/wp/v2/pages', { per_page: 100, page, _fields: 'link,template' });
    total = pages;
    paths.push(...data.filter((item) => templateKeys.includes(item.template)).map((item) => toPath(item.link)));
  }
  return paths;
}
