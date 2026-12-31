import { footer } from '@/site/content/footer';

/** The four icons of the live site stand on the dividing line like a small skyline; name and address are below the line. */
export function Locations() {
  return (
    <section aria-labelledby="footer-locations" className="mt-14 lg:mt-16">
      <h2 id="footer-locations" className="sr-only">
        {footer.locationsTitle}
      </h2>
      {/* No gap between the columns, so that the line runs through. */}
      <ul className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
        {footer.locations.map(({ place, icon, address }) => (
          <li key={place} className="group">
            <div className="relative border-b border-white/25">
              <span
                aria-hidden
                style={{ maskImage: `url(/assets/images/footer/${icon}.svg)` }}
                className="block size-24 bg-white/85 mask-contain mask-left-bottom mask-no-repeat transition-colors duration-300 group-hover:bg-lime lg:size-[clamp(7rem,9vw,10.5rem)]"
              />
              <span aria-hidden className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-lime transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />
            </div>
            <p className="mt-5 text-subhead font-semibold">{place}</p>
            <address className="mt-1.5 text-base text-white/75 not-italic sm:text-body">
              {address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </li>
        ))}
      </ul>
    </section>
  );
}
