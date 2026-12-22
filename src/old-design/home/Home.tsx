import type { CSSProperties } from 'react';
import { Contact, Cta } from '../category/sections/Static';
import { FatHeading } from '../FatHeading';
import { industries, method } from './content';
import { HomeHero } from './HomeHero';
import { Services } from './Services';
import { Thin } from './Thin';

export default function Home() {
  return (
    <div style={{ '--base': '#0a4a36', '--pop': '#ff5a43' } as CSSProperties}>
      <HomeHero />
      <Services />
      <Thin />

      <section className="bg-(--base) py-24 text-white md:py-36">
        <div className="px-4 md:px-8">
          <FatHeading lines={['Every market', 'has *its own rules*']} accent="text-lime" max="9rem" />
          <ul className="mt-16 border-b border-white/25">
            {industries.map((industry) => (
              <li key={industry.name} className="group/row border-t border-white/25">
                <a
                  href={industry.href}
                  className="grid items-center gap-x-10 gap-y-2 py-5 transition-colors duration-300 hover:text-lime md:grid-cols-[1.5fr_1fr]"
                >
                  <h3 className="swell text-[clamp(3rem,8vw,7rem)] leading-[0.85] whitespace-nowrap uppercase group-hover/row:[font-stretch:80%]!">
                    {industry.name}
                  </h3>
                  <p className="max-w-[36ch] text-lg md:text-xl">{industry.text}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-36">
        <div className="px-4 md:px-8">
          <FatHeading lines={['How we put on', '*the weight*']} max="9rem" />
          {/* Each step's bar is heavier than the last */}
          <ol className="mt-16 grid gap-x-6 gap-y-12 md:grid-cols-4 md:items-end">
            {method.map((step, i) => (
              <li key={step.name}>
                <h3 className="font-display text-4xl uppercase">{step.name}</h3>
                <p className="mt-2 max-w-[30ch] text-lg text-slate">{step.text}</p>
                <div className="mt-6 bg-ink" style={{ height: `${[0.125, 1, 4, 11][i]}rem` }} aria-hidden />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Cta
        title="Your Competitors Are Taking Up Your Space"
        text="Every search you’re missing from is one they get to answer. Let’s find the gaps and fill them."
        button="Find my gaps"
        image="plates"
        tone="pop"
      />
      <Contact
        title={['Let’s make you', '*hard to miss*']}
        text="Tell us what you sell and who should be finding it. We’ll tell you where you’re thin."
      />
    </div>
  );
}
