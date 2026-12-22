import { Check, Minus, Plus } from 'lucide-react';
import Image from 'next/image';
import type { CSSProperties } from 'react';
import { Button } from '../Button';
import { LeadFormFrame } from '../LeadFormFrame';
import ScrollReveal from '../react-bits/ScrollReveal';
import SplitText from '../react-bits/SplitText';
import SpotlightCard from '../react-bits/SpotlightCard';
import { aiPoints, benefits, comparison, faqs, heroPoints, reasons, stages, stats } from './content';
import { HeroFlow } from './HeroFlow';
import { Journey } from './Journey';

const wrap = 'mx-auto max-w-[82rem] px-5 md:px-10';
const cardColors = {
  '--spotlight-card-surface': 'var(--color-ink)',
  '--spotlight-card-shadow': 'none',
} as CSSProperties;
const heading = 'font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.08]';

export default function MarketingAutomation() {
  return (
    <>
      <section className="relative flex min-h-svh flex-col overflow-hidden bg-ink pt-32 text-white md:pt-36">
        <div className={`${wrap} relative z-10 w-full`}>
          <h1 className="font-display text-[clamp(2.4rem,7vw,6rem)] leading-[1.02] tracking-[0.01em]">
            Marketing Automation <span className="text-lime">Agency</span>
          </h1>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <h2 className="font-display text-xl leading-snug md:text-2xl">Drive 3X Engagement and Faster Growth</h2>
              <div className="mt-7">
                <Button>Get Your Free Automation Strategy!</Button>
              </div>
            </div>
            <div>
              <p className="max-w-[65ch] text-lg text-mist">
                As a results-driven marketing automation agency, SEOFAT helps brands replace guesswork with intelligent
                systems that work 24/7. We streamline your marketing so you can focus on growth, while our automation
                handles the rest. From nurturing leads to tracking conversions, we optimize every step that drives real
                results.
              </p>
            </div>
          </div>
        </div>
        <div className="relative mt-8 min-h-56 flex-1">
          <HeroFlow className="absolute inset-0 size-full" />
        </div>
        <ul className={`${wrap} grid w-full gap-x-8 gap-y-3 py-8 sm:grid-cols-2 lg:grid-cols-4`}>
          {heroPoints.map((point) => (
            <li key={point} className="flex gap-3">
              <Check className="mt-1 size-4 shrink-0 text-lime" strokeWidth={3} aria-hidden />
              {point}
            </li>
          ))}
        </ul>
      </section>

      <section className="py-24 md:py-36">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20`}>
          <h2 className={heading}>Your Strategic Marketing Automation Agency</h2>
          <div className="max-w-[65ch] space-y-5 text-lg text-slate">
            <p className="text-xl font-medium text-ink">
              SEOFAT is a performance-first marketing automation agency built for brands that want clarity, control, and
              consistent results. We don’t believe in bloated tools or “set it and forget it” automation. Instead, we
              design smart automation systems that align with your audience, your funnel, and your revenue goals.
            </p>
            <p>
              Whether you’re scaling an adult brand, an eCommerce business, or a service-based company, SEOFAT creates
              automation workflows that save time, increase conversions, and improve customer lifetime value — without
              compromising data privacy or compliance.
            </p>
            <p>
              We combine automation strategy, behavioral data, and SEO-backed insights to help you market smarter at
              every stage of the customer journey.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-lime py-20 md:py-28">
        <div className={wrap}>
          <h2 className="font-display text-[clamp(1.75rem,4vw,3.5rem)] leading-[1.15]">
            Did you know that companies leveraging marketing automation experience{' '}
            <span className="inline-block -skew-x-12 rounded-lg bg-ink px-4 text-lime">
              <span className="inline-block skew-x-12">14.5%</span>
            </span>{' '}
            higher sales productivity and{' '}
            <span className="inline-block -skew-x-12 rounded-lg bg-ink px-4 text-lime">
              <span className="inline-block skew-x-12">12%</span>
            </span>{' '}
            lower marketing costs?
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <p className="max-w-[45ch] text-lg">
              Let SEOFAT design automation that drives engagement, conversions, and long-term growth.
            </p>
            <Button tone="ink">Talk to an Automation Expert</Button>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className={`${wrap} grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20`}>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className={heading}>How Marketing Automation Helps Businesses</h2>
            <p className="mt-6 max-w-[50ch] text-lg text-slate">
              Marketing automation helps businesses engage the right audience at the right time with messages that
              actually convert. Here are some more business benefits:
            </p>
          </div>
          <ul>
            {benefits.map((benefit) => (
              <li
                key={benefit.title}
                className="group grid gap-6 border-t border-ink/15 py-8 sm:grid-cols-[13rem_1fr] sm:gap-8"
              >
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={benefit.image}
                    alt=""
                    width={373}
                    height={276}
                    sizes="(min-width: 40rem) 13rem, 100vw"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-106"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl leading-tight">{benefit.title}</h3>
                  <p className="mt-3 max-w-[60ch] text-slate">{benefit.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className={`${wrap} mt-16`}>
          <div className="flex flex-wrap items-center justify-between gap-8 rounded-2xl bg-ink px-6 py-10 text-white md:px-12">
            <div>
              <h2 className="font-display text-2xl leading-tight md:text-3xl">
                Stop chasing leads. Let automation do the work.
              </h2>
              <p className="mt-2 text-mist">Build smarter funnels with SEOFAT today.</p>
            </div>
            <Button>Get Your Free Automation Audit!</Button>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 md:py-32">
        <div className={wrap}>
          <h2 className={heading}>Marketing Automation vs Traditional Marketing</h2>
          <p className="mt-4 text-xl text-slate">A Clear Winner</p>
          <table className="mt-12 w-full table-fixed text-left">
            <thead>
              <tr className="align-bottom font-display text-base md:text-2xl">
                <th scope="col" className="rounded-t-2xl bg-ink p-4 text-lime md:px-8 md:py-6">
                  Marketing Automation
                </th>
                <th scope="col" className="p-4 text-slate md:px-8 md:py-6">
                  Traditional Marketing
                </th>
              </tr>
            </thead>
            <tbody className="align-top md:text-lg">
              {comparison.map(([automated, traditional]) => (
                <tr key={automated} className="group">
                  <td className="border-t border-white/12 bg-ink p-4 text-white group-last:rounded-b-2xl md:px-8 md:py-5">
                    <span className="flex gap-3">
                      <Check className="mt-1 size-5 shrink-0 text-lime" strokeWidth={3} aria-hidden />
                      {automated}
                    </span>
                  </td>
                  <td className="border-t border-ink/12 p-4 text-slate md:px-8 md:py-5">
                    <span className="flex gap-3">
                      <Minus className="mt-1 size-5 shrink-0" aria-hidden />
                      {traditional}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-ink pt-24 pb-20 text-white lg:motion-safe:pt-0">
        <Journey stages={stages} />
        <div className={`${wrap} mt-16`}>
          <div className="flex flex-wrap items-center justify-between gap-8 border-t border-white/15 pt-10">
            <div>
              <h2 className="font-display text-2xl leading-tight md:text-3xl">Stop Wasting Time on Manual Marketing!</h2>
              <p className="mt-2 max-w-[60ch] text-mist">
                Automate lead nurturing, tracking, and follow-ups with SEOFAT’s proven automation systems.
              </p>
            </div>
            <Button>Book a Free Strategy Call</Button>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className={wrap}>
          <h2 className={`${heading} max-w-[16ch]`}>Marketing Automation Powered by AI</h2>
          <div className="mt-10 grid gap-6 text-lg text-slate lg:grid-cols-2 lg:gap-16">
            <p className="max-w-[65ch]">
              In a fast-paced digital age, businesses can’t just guess what works anymore. With AI-powered marketing
              automation, SEOFAT enables you to make better decisions, target the right audience, and scale effectively –
              all without increasing the workload of your team.
            </p>
            <p className="max-w-[65ch]">
              AI doesn’t just automate tasks; it observes your customers’ behavior, anticipates what they want next,
              sends highly personalized messages that increase engagement, and drives them to take action. This means
              that your marketing is not just faster and more accurate — it’s more human, connecting with people in ways
              generic campaigns never could.
            </p>
          </div>
          <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <Image
              src="/assets/images/marketing-automation-agency-images/market-ai2.webp"
              alt="Marketing dashboard on a tablet"
              width={570}
              height={270}
              sizes="(min-width: 64rem) 36rem, 100vw"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <div>
              <h3 className="font-display text-2xl leading-tight">
                By combining AI with our business-focused strategies, we help you:
              </h3>
              <ul className="mt-6">
                {aiPoints.map((point) => (
                  <li key={point} className="border-t border-ink/15 py-4 text-lg">
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-4 max-w-[65ch] text-slate">
                With SEOFAT’s AI-driven marketing automation, your company can operate more efficiently, convert more
                customers, and expand at a faster pace – all while delivering significant value to your audience.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-28 text-white md:py-44">
        <div className={wrap}>
          <ScrollReveal
            baseOpacity={0.18}
            baseRotation={0}
            blurStrength={3}
            containerClassName="!m-0"
            textClassName="font-display !text-[clamp(2rem,5vw,4.5rem)] !leading-[1.12] !font-normal"
            wordAnimationEnd="bottom 65%"
          >
            Marketing automation automates 90% of repetitive tasks, freeing your team to focus on growth.
          </ScrollReveal>
          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
            <Button>Start Your Free Automation Setup!</Button>
            <p className="text-lg text-mist">Work smarter, not harder, with AI-powered systems.</p>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className={wrap}>
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
            <h2 className={heading}>Why Choose SEOFAT as Your Marketing Automation Company?</h2>
            <p className="max-w-[55ch] text-lg text-slate">
              There are plenty of agencies that “set up tools.” SEOFAT builds systems that drive measurable growth. Here
              are reasons why global brands trust us:
            </p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-6">
            {reasons.map((reason, index) => (
              <SpotlightCard
                key={reason.title}
                spotlightColor="#b8fb3c"
                intensity={0.28}
                style={cardColors}
                className={`!rounded-2xl text-white ${
                  index < 2 ? 'md:col-span-3 md:min-h-72' : 'md:col-span-2'
                }`}
              >
                <h3 className="font-display text-2xl leading-tight text-lime">{reason.title}</h3>
                <p className="mt-4 max-w-[45ch] text-mist">{reason.text}</p>
              </SpotlightCard>
            ))}
          </div>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-8">
            <div>
              <h2 className="font-display text-2xl leading-tight md:text-3xl">
                Looking for automation that actually delivers ROI?
              </h2>
              <p className="mt-2 text-slate">Partner with SEOFAT and scale with confidence.</p>
            </div>
            <Button tone="ink">Get Started Today!</Button>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 md:py-32" itemScope itemType="https://schema.org/FAQPage">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20`}>
          <h2 className={heading}>Frequently Asked Questions</h2>
          <div>
            {faqs.map((faq) => (
              <details
                key={faq.question}
                name="faq"
                className="group border-t border-ink/15 last:border-b"
                itemProp="mainEntity"
                itemScope
                itemType="https://schema.org/Question"
              >
                <summary className="flex cursor-pointer items-start justify-between gap-6 py-6">
                  <h3 className="text-xl font-semibold" itemProp="name">
                    {faq.question}
                  </h3>
                  <Plus
                    aria-hidden
                    className="mt-1 size-6 shrink-0 transition-transform duration-500 ease-out-expo group-open:rotate-45"
                  />
                </summary>
                <div itemProp="acceptedAnswer" itemScope itemType="https://schema.org/Answer">
                  <p className="max-w-[65ch] pb-7 text-lg text-slate" itemProp="text">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-ink py-24 text-white md:py-32">
        <div className={`${wrap} grid gap-16 lg:grid-cols-2 lg:gap-24`}>
          <div>
            <SplitText
              tag="h2"
              text="Let’s Drive Results Together"
              splitType="words"
              effect="skew"
              textAlign="left"
              delay={90}
              className="font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06]"
            />
            <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10">
              {stats.map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-mist">{label}</dt>
                  <dd className="font-display text-3xl text-lime md:text-4xl">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <LeadFormFrame form="oglzd2IRU6K57DFw8DUSt0qpGmm9kMUq" />
        </div>
      </section>
    </>
  );
}
