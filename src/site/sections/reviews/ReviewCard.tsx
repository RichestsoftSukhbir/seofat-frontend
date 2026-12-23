import { type Review, reviews } from '@/site/content/reviews';

const tones = [
  { card: 'bg-white text-ink', soft: 'text-ink/70', face: 'bg-ink text-white' },
  { card: 'bg-lime text-ink', soft: 'text-ink/75', face: 'bg-ink text-white' },
  { card: 'bg-[#2a3142] text-white', soft: 'text-white/75', face: 'bg-white text-ink' },
];

/** One review. On hover the card lifts and straightens. */
export function ReviewCard({ review, tone }: { review: Review; tone: number }) {
  const { card, soft, face } = tones[tone];
  const initials = review.name.split(' ').map((word) => word[0]).join('').slice(0, 2).toUpperCase();

  return (
    <figure className={`flex min-h-[27rem] w-[min(80vw,27rem)] flex-col justify-between gap-8 rounded-3xl p-7 shadow-[0_12px_40px_rgb(0_0_0/0.3)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:-translate-y-3 motion-safe:hover:rotate-(--straight) md:p-9 ${card}`}>
      <div>
        {/* {reviews.sample && <span className="mb-5 inline-block rounded-full border border-current px-3 py-1 text-sm font-medium">Sample</span>} */}
        <blockquote className="text-lead font-medium">{review.quote}</blockquote>
      </div>
      <figcaption className="flex items-center gap-4">
        <span aria-hidden className={`grid size-14 shrink-0 place-items-center rounded-full text-body font-semibold ${face}`}>{initials}</span>
        <span>
          <span className="block text-body font-semibold">{review.name}</span>
          <span className={`block text-base ${soft}`}>{review.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
