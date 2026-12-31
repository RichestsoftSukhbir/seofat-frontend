import { footer } from '@/site/content/footer';
import { Live } from './Live';
import { scenes } from './Scenes';

/**
 * Small cards beside the links, one per place. The drawing runs along the lower edge; on laptops, where the space is narrow,
 * it stands beside the text. Pointing at a card turns it lime.
 */
export function Locations() {
  return (
    <section aria-labelledby="footer-locations">
      <h2 id="footer-locations" className="sr-only">
        {footer.locationsTitle}
      </h2>
      <Live className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:max-[106.25rem]:grid-cols-2">
        {footer.locations.map(({ place, scene, address }) => {
          const Drawing = scenes[scene];
          return (
            <li
              key={place}
              className="group flex flex-col justify-between overflow-clip rounded-2xl xl:max-[106.25rem]:flex-row xl:max-[106.25rem]:items-end bg-white/7 transition-colors duration-400 ease-out [@media(hover:hover)]:hover:bg-lime [@media(hover:hover)]:hover:text-ink"
            >
              <div className="px-3.5 pt-4 xl:max-[106.25rem]:w-37 xl:max-[106.25rem]:shrink-0 xl:max-[106.25rem]:self-start xl:max-[106.25rem]:pr-2 xl:max-[106.25rem]:pb-4 min-[106.25rem]:px-4">
                <p className="font-display text-[1.375rem] leading-[1.1] min-[106.25rem]:text-[1.625rem]">{place}</p>
                <address className="mt-1.5 text-sm leading-snug text-white/80 not-italic transition-colors duration-400 min-[106.25rem]:text-base min-[106.25rem]:leading-snug [@media(hover:hover)]:group-hover:text-ink">
                  {address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <div className="mt-3 text-lime transition-colors duration-400 xl:max-[106.25rem]:mt-0 xl:max-[106.25rem]:ml-auto xl:max-[106.25rem]:min-w-0 xl:max-[106.25rem]:max-w-44 xl:max-[106.25rem]:flex-1 [@media(hover:hover)]:group-hover:text-ink">
                <Drawing />
              </div>
            </li>
          );
        })}
      </Live>
    </section>
  );
}
