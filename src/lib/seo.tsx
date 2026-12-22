import type { Metadata } from 'next';
import { publicUrl, SITE_URL, type WpEntry } from './wordpress';

/** Yoast SEO data -> Next.js metadata. Everything here is edited in WordPress. */
export function toMetadata(entry: WpEntry, path: string): Metadata {
  const yoast = entry.yoast_head_json;
  if (!yoast) return { title: { absolute: entry.title.rendered }, alternates: { canonical: SITE_URL + path } };

  const robots = Object.values(yoast.robots ?? {}).join(', ');
  // Yoast leaves the canonical out on noindex pages.
  const canonical = yoast.canonical && publicUrl(yoast.canonical);

  return {
    title: { absolute: yoast.title ?? entry.title.rendered },
    description: yoast.description,
    robots: robots || undefined,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title: yoast.og_title,
      description: yoast.og_description,
      url: canonical || (yoast.og_url && publicUrl(yoast.og_url)),
      siteName: yoast.og_site_name || undefined,
      locale: yoast.og_locale,
      images: yoast.og_image?.map((image) => ({ ...image, url: publicUrl(image.url) })),
      ...(yoast.og_type === 'article' && path !== '/'
        ? {
            type: 'article' as const,
            publishedTime: yoast.article_published_time,
            modifiedTime: yoast.article_modified_time,
          }
        : { type: 'website' as const }),
    },
    twitter: {
      card: yoast.twitter_card === 'summary' ? 'summary' : 'summary_large_image',
      title: yoast.twitter_title,
      description: yoast.twitter_description,
      images: yoast.twitter_image ? [publicUrl(yoast.twitter_image)] : undefined,
    },
  };
}

function JsonLd({ json }: { json: string }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, '\\u003c') }} />;
}

/** Yoast schema plus the "schema_code" and "lang_tag" custom fields. */
export function SeoTags({ entry }: { entry: WpEntry }) {
  const custom = entry.seofat;
  const schemas = [...(custom?.schema_code ?? '').matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
  const languages = [...(custom?.lang_tag ?? '').matchAll(/<link\b[^>]*>/gi)].map(([tag]) => ({
    href: tag.match(/\bhref=["']([^"']+)/i)?.[1],
    lang: tag.match(/\bhreflang=["']([^"']+)/i)?.[1],
  }));
  const yoastSchema = entry.yoast_head_json?.schema;

  return (
    <>
      {languages.map(
        ({ href, lang }) => href && lang && <link key={lang} rel="alternate" href={publicUrl(href)} hrefLang={lang} />,
      )}
      {yoastSchema && <JsonLd json={publicUrl(JSON.stringify(yoastSchema))} />}
      {schemas.map((match, i) => (
        <JsonLd key={i} json={publicUrl(match[1].trim())} />
      ))}
    </>
  );
}
