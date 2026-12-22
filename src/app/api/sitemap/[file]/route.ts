import { CACHE_TAG, publicUrl, WORDPRESS_URL } from '@/lib/wordpress';

/** Serves /sitemap_index.xml, /page-sitemap.xml and so on from Yoast. See the rewrites in next.config.ts. */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (!/^(sitemap_index|[a-z0-9_-]+-sitemap\d*)$/.test(file)) return new Response('Not found', { status: 404 });

  const response = await fetch(`${WORDPRESS_URL}/${file}.xml`, {
    redirect: 'manual',
    next: { tags: [CACHE_TAG], revalidate: 3600 },
  });
  if (!response.ok) return new Response('Not found', { status: response.status >= 500 ? 502 : 404 });
  const xml = publicUrl(await response.text()).replace(/<\?xml-stylesheet[^>]*\?>/, '');
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
