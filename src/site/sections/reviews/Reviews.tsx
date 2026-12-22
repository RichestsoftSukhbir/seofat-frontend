import { reviews } from '@/site/content/reviews';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { ReviewStack } from './ReviewStack';

/** Client reviews: a pile of cards that opens into a slider by itself when you arrive. */
export function Reviews() {
  return (
    <section className="overflow-hidden bg-ink py-24 text-white lg:py-32">
      <RevealHeadline size="title" lines={reviews.title} className="px-5 text-center md:px-12" />
      <ReviewStack />
    </section>
  );
}
