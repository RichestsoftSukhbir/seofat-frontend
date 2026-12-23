import { studio } from '@/site/content/studio';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { StudioPicture } from './StudioPicture';

/** Our studio at night. The picture stands still; only its lamps switch on when you get there. */
export function Studio() {
  return (
    <section className="relative isolate overflow-clip bg-ink pt-16 text-center text-white lg:pt-24">
      <div className="px-5 md:px-12">
        <RevealHeadline size="title" lines={studio.title} />
        <p className="mx-auto mt-6 max-w-[56ch] text-lead text-balance text-white/90">{studio.text}</p>
      </div>
      <StudioPicture />
    </section>
  );
}
