import { footer } from '@/site/content/footer';
import { Live } from './Live';
import { scenes } from './Scenes';

/** One card per place. Its drawing runs along the lower edge of the card; pointing at a card turns it lime. */
export function Locations() {
  return (
    <section aria-labelledby="footer-locations">
      <h2 id="footer-locations" className="sr-only">
        {footer.locationsTitle}
      </h2>
      <Live className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {footer.locations.map(({ place, scene, address }) => {
          const Drawing = scenes[scene];
          return (
            <li
              key={place}
              className="group flex flex-col justify-between overflow-clip rounded-3xl bg-white/7 transition-colors duration-400 ease-out [@media(hover:hover)]:hover:bg-lime [@media(hover:hover)]:hover:text-ink"
            >
              <div className="px-3.5 pt-5 sm:px-7 sm:pt-7">
                <p className="font-display text-[clamp(1.375rem,6.1vw,1.75rem)] leading-[1.1] sm:text-[clamp(1.625rem,2.5vw,2.875rem)]">{place}</p>
                <address className="mt-3 text-sm leading-relaxed text-white/80 not-italic transition-colors duration-400 sm:text-body [@media(hover:hover)]:group-hover:text-ink">
                  {address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <div className="mt-7 text-lime transition-colors duration-400 lg:mt-9 [@media(hover:hover)]:group-hover:text-ink">
                <Drawing />
              </div>
            </li>
          );
        })}
      </Live>
    </section>
  );
}
