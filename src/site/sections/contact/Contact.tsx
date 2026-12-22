import { ContactForm } from '@/site/contact/ContactForm';
import { contact } from '@/site/content/contact';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Sign } from './Sign';

/** Last section: the SEOFAT sign on a hill at night switches on, with the headline above it and the form in the calm sky beside it. On small screens they follow below it. */
export function Contact() {
  return (
    // The sign takes 29.4vw from the bottom: the minimum height keeps the text above it on wide screens.
    <section id="contact" className="relative isolate overflow-hidden bg-[linear-gradient(var(--color-ink),#030a18_30%,#030a18_75%,#0c0f16)] px-3 pt-[70vw] pb-20 text-white md:px-12 xl:min-h-[calc(29.4vw+24rem)] xl:pt-28 xl:pb-24">
      <Sign />
      <div className="mx-auto max-w-184 xl:flex xl:max-w-none xl:justify-between xl:gap-10">
        <div className="mb-8 px-2 md:px-0 xl:mb-0 xl:pt-2">
          <RevealHeadline size="title" lines={[contact.title.join(' ')]} className="xl:whitespace-nowrap" />
          <p className="mt-4 text-body text-white/85 xl:max-w-[52ch]">{contact.lead}</p>
        </div>
        <div className="rounded-3xl bg-ink/92 p-6 shadow-[0_24px_80px_rgb(0_0_0/0.45)] ring-1 ring-white/12 md:p-10 xl:w-[40vw] xl:max-w-184 xl:shrink-0">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
