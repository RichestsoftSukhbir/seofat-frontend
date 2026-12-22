import { notFound } from 'next/navigation';
import { Button } from '@/site/ui/Button';
import { Headline } from '@/site/ui/Headline';

export const metadata = { title: 'Type and style | SEOFAT' };

/** Working page for judging fonts, sizes and colors. Hidden when previews are off. */
export default function Style() {
  if (process.env.ENABLE_PREVIEW !== 'true') notFound();
  return (
    <main>
      <section className="flex min-h-svh flex-col justify-between gap-14 bg-ink px-5 pt-32 pb-16 text-white md:px-12 md:pt-36 md:pb-20">
        <Headline as="h1" size="mega" lines={['Thin sites', 'get skipped.', '*Fat ones rank.*']} />
        <div className="max-w-xl md:self-end">
          <p className="text-subhead font-semibold">Search has one first page. We help you earn your place on it.</p>
          <p className="mt-4 text-lead text-white/80">
            Technical fixes, content worth reading and links you can defend, shipped in order of impact.
          </p>
          <Button href="#sizes" className="mt-8">
            See the sizes
          </Button>
        </div>
      </section>

      <section className="bg-lime px-5 py-20 text-ink md:px-12 md:py-32">
        <Headline lines={['Nobody clicks', 'page two.']} />
        <p className="mt-8 max-w-[52ch] text-lead">
          The accent color also works as a full background. Headlines turn dark, and the page gets a loud moment between
          two calm ones.
        </p>
        <Button href="#sizes" tone="ink" className="mt-8">
            See the sizes
          </Button>
      </section>

      <section id="sizes" className="bg-white px-5 py-20 text-ink md:px-12 md:py-32">
        <Headline size="mega" lines={['Mega']} />
        <p className="mt-3 max-w-[60ch]">Anton. One per page, for the hero.</p>
        <Headline size="title" lines={['Section title']} className="mt-16" />
        <p className="mt-3 max-w-[60ch]">Anton. Opens each section, three to six words.</p>
        <Headline size="heading" as="h3" lines={['Card or step heading']} className="mt-16" />
        <p className="mt-3 max-w-[60ch]">Anton. Service names, steps and numbers.</p>
        <h3 className="mt-16 text-subhead font-semibold">Subhead that carries one clear promise</h3>
        <p className="mt-3 max-w-[60ch]">Google Sans Flex, semibold.</p>
        <p className="mt-16 max-w-[52ch] text-lead">
          Lead text sits right under a headline. It says the one thing the headline left out, then stops.
        </p>
        <p className="mt-3 max-w-[60ch]">Google Sans Flex, regular.</p>
        <p className="mt-16 max-w-[65ch]">
          Body text is for service details, definitions and answers. It stays at a comfortable reading size on every
          screen, with short lines and enough space between them, so long pages are still easy to get through.
        </p>
        <p className="mt-3 max-w-[60ch]">Google Sans Flex, regular.</p>
      </section>
    </main>
  );
}
