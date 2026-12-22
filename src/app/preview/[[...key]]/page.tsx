import { notFound } from 'next/navigation';
import { ModernShell } from '@/old-design/ModernShell';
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
      <ModernShell title="Design preview">
        <section className="mx-auto min-h-svh max-w-[82rem] px-5 pt-36 pb-24 md:px-10">
          <h1 className="font-display text-5xl">Designs</h1>
          <ul className="mt-10 border-t border-ink/15">
            {Object.entries(templates).map(([id, { name }]) => (
              <li key={id} className="border-b border-ink/15">
                <a
                  href={`/preview/${id}/`}
                  className="flex flex-wrap justify-between gap-x-8 py-5 text-xl font-semibold hover:bg-lime"
                >
                  {name}
                  <span className="font-normal text-slate">{id}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </ModernShell>
    );
  }
  const template = templates[key];
  if (!template) notFound();
  const { default: Template } = await template.load();
  return (
    <ModernShell title={key === 'home' ? undefined : template.name}>
      <Template />
    </ModernShell>
  );
}
