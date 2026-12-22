import type { Industry } from '@/site/content/industries';
import { Button } from '@/site/ui/Button';
import { Icon } from '@/site/ui/Icon';
import { RevealHeadline } from '@/site/ui/RevealHeadline';

/** Places of the three search bars: a loose, uneven row down the empty side. */
const places = ['self-start', 'self-end', 'self-start ml-[10%]'];

/** One screen of the industries section: a glass card on one side, what the customers search on the other. The cube stands between them. */
export function IndustryCard({ industry, side }: { industry: Industry; side: 'left' | 'right' }) {
  const { name, text, href, image, searches } = industry;
  return (
    <li
      data-industry
      className={`flex items-end px-3 motion-safe:h-(--step) motion-safe:pb-[8svh] lg:items-center lg:justify-between lg:px-[6vw] lg:motion-safe:pb-0 ${side === 'right' ? 'lg:flex-row-reverse' : ''}`}
    >
      <div className="pointer-events-auto w-full rounded-3xl border border-white/15 bg-ink/45 p-7 backdrop-blur-xl lg:w-[30vw] lg:max-w-[34rem] lg:p-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" loading="lazy" className="mb-6 aspect-square w-full rounded-2xl object-cover motion-safe:hidden" />
        <RevealHeadline as="h3" size="heading" lines={[name]} />
        <p className="mt-4 text-body text-white/85 lg:mt-6">{text}</p>
        <Button href={href} className="mt-7 w-full justify-center lg:mt-9">
          Explore {name}
        </Button>
      </div>

      <ul aria-hidden className="hidden w-[27vw] flex-col gap-[13svh] motion-safe:lg:flex">
        {searches.map((search, index) => (
          <li
            key={search}
            data-search
            className={`flex items-center gap-3 rounded-full px-7 py-5 text-lead whitespace-nowrap ${places[index]} ${index === 1 ? 'bg-white text-ink' : 'border border-white/15 bg-ink/75 text-white'}`}
          >
            <Icon name="search-01" className={`size-6 shrink-0 ${index === 1 ? '' : 'text-lime'}`} />
            <span className="typed">{search}</span>
          </li>
        ))}
      </ul>
    </li>
  );
}
