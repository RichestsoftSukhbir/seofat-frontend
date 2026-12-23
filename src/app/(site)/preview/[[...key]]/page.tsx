import { notFound } from 'next/navigation';
import { Headline } from '@/site/ui/Headline';
import { templates } from '@/templates';

export const metadata = { title: 'Design preview | SEOFAT', robots: 'noindex, nofollow' };

export function generateStaticParams() {
  if (process.env.ENABLE_PREVIEW !== 'true') return [];
  return [{ key: [] }, ...Object.keys(templates).map((key) => ({ key: key.split('/') }))];
}

/** /preview/ lists every design; /preview/<template key>/ shows one, before any WordPress page uses it. */
export default async function Preview({ params }: { params: Promise<{ key?: string[] }> }) {
  if (process.env.ENABLE_PREVIEW !== 'true') notFound();
  const key = (await params).key?.map(decodeURIComponent).join('/');

  if (!key) {
    return (
      <main className="min-h-svh bg-ink px-5 pt-36 pb-24 text-white md:px-12">
        <Headline as="h1" lines={['Pages']} />
        <ul className="mt-10 border-t border-white/15">
          {Object.entries(templates).map(([id, { name }]) => (
            <li key={id} className="border-b border-white/15">
              <a href={`/preview/${id}/`} className="flex flex-wrap justify-between gap-x-8 py-5 text-subhead font-semibold hover:text-lime">
                {name}
                <span className="font-normal text-white/70">{id}</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    );
  }
  const template = templates[key];
  if (!template) notFound();
  const { default: Template } = await template.load();
  return <Template />;
}
