import { reviews } from '@/site/content/reviews';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { ReviewFan } from '@/site/ui/ReviewFan';

/** Client reviews. Reviews that are not confirmed yet can only be seen where the previews are switched on, never on the live website. */
export function Reviews() {
  const items = reviews.items.filter(({ confirmed }) => confirmed || process.env.ENABLE_PREVIEW === 'true');
  if (items.length < 5) return null;
  return (
    <section className="overflow-hidden bg-ink px-5 py-20 text-white md:px-12 lg:py-28 short:pt-22 short:pb-12">
      <RevealHeadline size="title" lines={reviews.title} className="mb-12 text-center lg:mb-14 short:mb-8 short:text-[min(5vw,9svh)]" />
      <ReviewFan items={items} />
    </section>
  );
}
