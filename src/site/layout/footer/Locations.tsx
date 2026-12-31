import { footer } from '@/site/content/footer';

/** One card per place. The icon of the live site stands on the lower edge of its card; pointing at a card turns it lime. */
export function Locations() {
  return (
    <section aria-labelledby="footer-locations">
      <h2 id="footer-locations" className="sr-only">
        {footer.locationsTitle}
      </h2>
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {footer.locations.map(({ place, icon, address }) => (
          <li
            key={place}
            className="group flex flex-col overflow-clip rounded-3xl bg-white/7 px-3.5 pt-5 transition-colors duration-400 ease-out sm:px-7 sm:pt-7 [@media(hover:hover)]:hover:bg-lime [@media(hover:hover)]:hover:text-ink"
          >
            <p className="font-display text-[clamp(1.375rem,6.1vw,1.75rem)] sm:text-[clamp(1.625rem,2.5vw,2.875rem)] leading-[1.1]">{place}</p>
            <address className="mt-3 mb-7 lg:mb-9 text-sm leading-relaxed text-white/80 not-italic transition-colors duration-400 sm:text-body [@media(hover:hover)]:group-hover:text-ink">
              {address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <span
              aria-hidden
              style={{ maskImage: `url(/assets/images/footer/${icon}.svg)` }}
              className="mt-auto ml-auto block size-24 origin-bottom bg-lime mask-contain mask-right-bottom mask-no-repeat transition duration-400 ease-out group-hover:scale-110 motion-reduce:transition-none sm:size-32 lg:size-[clamp(7.5rem,10vw,11.5rem)] [@media(hover:hover)]:group-hover:bg-ink"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
