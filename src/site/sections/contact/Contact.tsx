import { ContactForm } from '@/site/contact/ContactForm';
import { contact } from '@/site/content/contact';
import { Rich } from '@/site/ui/Rich';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Sign } from './Sign';

/** Last section: the SEOFAT sign on a hill at night switches on, with the headline above it and the form in the calm sky beside it. On small screens they follow below it. */
export function Contact({ title = contact.title.join(' '), text = [contact.lead], button, long = false }: { title?: string; text?: string[]; button?: string; /** For a title of more than a few words. */ long?: boolean }) {
  return (
    // The sign takes 29.4vw from the bottom: the minimum height keeps the text above it on wide screens.
    <section id="contact" className={`${long ? 'xl:min-h-[calc(29.4vw+39rem)]' : 'xl:min-h-[calc(29.4vw+24rem)]'} relative isolate overflow-hidden bg-[linear-gradient(var(--color-ink),#030a18_30%,#030a18_75%,#0c0f16)] px-3 pt-[70vw] pb-20 text-white md:px-12 xl:pt-28 xl:pb-24`}>
      <Sign />
      <div className="mx-auto max-w-184 xl:flex xl:max-w-none xl:justify-between xl:gap-10">
        <div className="mb-8 px-2 md:px-0 xl:mb-0 xl:pt-2">
          <RevealHeadline size={long ? 'heading' : 'title'} lines={[title]} className={long ? 'xl:max-w-[44vw]' : `xl:whitespace-nowrap ${title.length > 14 ? 'xl:text-[min(5.6vw,7rem)]' : ''}`} />
          {text.map((part) => (
            <p key={part} className="mt-4 text-body text-white/85 xl:max-w-[52ch]">
              <Rich text={part} />
            </p>
          ))}
        </div>
        <div className="rounded-3xl bg-ink/92 p-6 shadow-[0_24px_80px_rgb(0_0_0/0.45)] ring-1 ring-white/12 md:p-10 xl:w-[40vw] xl:max-w-184 xl:shrink-0">
          <ContactForm button={button} />
        </div>
      </div>
    </section>
  );
}
