import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { SeoTags, toMetadata } from '@/lib/seo';
import { getEntry, getPaths, plainText, WORDPRESS_URL } from '@/lib/wordpress';
import { ModernShell } from '@/old-design/ModernShell';
import { templates } from '@/templates';

type Props = { params: Promise<{ path: string[] }> };

/** WordPress says which page this address is and which design it uses. */
const resolve = cache(async (segments: string[]) => {
  const path = `/${segments.map(decodeURIComponent).join('/')}/`;
  const entry = await getEntry(path);
  if (entry && templates[entry.template]) return { entry, path, template: templates[entry.template] };

  // No new design for this address yet: the current WordPress site still serves it.
  redirect(WORDPRESS_URL + encodeURI(path));
});

export async function generateStaticParams() {
  const paths = await getPaths(Object.keys(templates));
  // The homepage has its own file: src/app/(site)/page.tsx
  return paths.filter((path) => path !== '/').map((path) => ({ path: path.split('/').filter(Boolean) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { entry, path } = await resolve((await params).path);
  return toMetadata(entry, path);
}

export default async function Page({ params }: Props) {
  const { entry, path, template } = await resolve((await params).path);
  const { default: Template } = await template.load();
  return (
    <ModernShell title={plainText(entry.title.rendered)}>
      <SeoTags entry={entry} />
      <Template />
    </ModernShell>
  );
}
