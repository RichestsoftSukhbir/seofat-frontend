import { footer } from '@/site/content/footer';

/** One evening picture per place. The lower part fades into the footer colour, and the name stands on that fade. */
export function Locations() {
  return (
    <section aria-labelledby="footer-locations" className="mt-14 border-t border-white/15 pt-10 lg:mt-16 lg:pt-12">
      <h2 id="footer-locations" className="text-subhead font-semibold">
        {footer.locationsTitle}
      </h2>
      <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:mt-8 lg:grid-cols-4">
        {footer.locations.map(({ place, picture, address }) => (
          <li key={place} className="group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/assets/images/footer/${picture}.avif`}
              alt=""
              width={720}
              height={480}
              loading="lazy"
              decoding="async"
              className="aspect-16/9 w-full rounded-t-2xl object-cover object-top opacity-85 transition-opacity duration-500 [mask-image:linear-gradient(#000_60%,transparent)] group-hover:opacity-100"
            />
            <div className="relative -mt-3 sm:-mt-7">
              <p className="font-display text-[clamp(1.625rem,2.4vw,2.75rem)] leading-[1.1]">{place}</p>
              <address className="mt-2 text-base text-white/80 not-italic sm:text-body">
                {address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
