import { Cases } from '@/site/sections/cases/Cases';
import { Contact } from '@/site/sections/contact/Contact';
import { Faq } from '@/site/sections/faq/Faq';
import { Hero } from '@/site/sections/hero/Hero';
import { Industries } from '@/site/sections/industries/Industries';
import { Journey } from '@/site/sections/journey/Journey';
import { LookCloser } from '@/site/sections/look-closer/LookCloser';
import { Markets } from '@/site/sections/markets/Markets';
import { PageOne } from '@/site/sections/page-one/PageOne';
import { Reviews } from '@/site/sections/reviews/Reviews';
import { Rules } from '@/site/sections/rules/Rules';
import { Services } from '@/site/sections/services/Services';
import { Stats } from '@/site/sections/stats/Stats';
import { Studio } from '@/site/sections/studio/Studio';
import { Team } from '@/site/sections/team/Team';
import { Why } from '@/site/sections/why/Why';

/** Homepage of the new design. */
export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Markets />
      <LookCloser />
      <Stats />
      <Cases />
      <Journey />
      <Industries />
      <PageOne />
      <Why />
      <Rules />
      <Team />
      <Reviews />
      <Studio />
      <Faq />
      <Contact />
    </main>
  );
}
