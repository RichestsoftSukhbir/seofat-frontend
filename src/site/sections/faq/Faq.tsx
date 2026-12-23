import { faq as homeFaq, type FaqContent } from '@/site/content/faq';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { NeonSign } from './NeonSign';
import { Questions } from './Questions';

/** The same questions and answers in a form search engines and AI tools can read. */
const toData = (questions: FaqContent['questions']) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: questions.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

/** Frequently asked questions. The neon sign stays in view while the questions scroll. */
export function Faq({ faq = homeFaq }: { faq?: FaqContent }) {
  return (
    <section className="bg-ink px-3 py-24 text-white md:px-12 lg:py-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toData(faq.questions)).replace(/</g, '\\u003c') }} />
      <RevealHeadline size="title" lines={faq.title} className="mb-10 px-2 lg:mb-14 lg:px-0" />
      <div className="lg:grid lg:grid-cols-[38vw_1fr] lg:items-start lg:gap-[6vw]">
        <div className="relative h-72 overflow-hidden md:h-[30rem] rounded-3xl lg:sticky lg:top-24 lg:h-[min(46rem,100svh-8rem)]">
          <NeonSign />
        </div>

        <div className="mt-10 px-2 lg:mt-0 lg:px-0">
          <Questions questions={faq.questions} />
          {faq.more && (
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <p className="text-lead text-white/80">{faq.more.text}</p>
              <Button href="/contact-us/">{faq.more.button}</Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
