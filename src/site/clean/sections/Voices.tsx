import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { ReviewFan } from '@/site/ui/ReviewFan';
import type { CleanOf } from '../types';

/** What clients say: a headline, if the page has one, and the fan of cards. */
export function Voices({ title, text, items }: CleanOf<'voices'>) {
  return (
    <section aria-label="Reviews" className="overflow-hidden bg-ink px-5 py-16 md:px-12 lg:py-24 short:py-16">
      {title && (
        <div className="mb-10 text-white lg:mb-14 lg:text-center short:mb-9">
          <RevealHeadline size="heading" lines={[title]} className="text-balance max-lg:text-[clamp(2.2rem,9.6vw,4rem)] lg:text-[min(4.1vw,8.4svh)]" />
          {text && <p className="mt-3 text-white/80 lg:text-lead">{text}</p>}
        </div>
      )}
      <ReviewFan items={items} />
    </section>
  );
}
