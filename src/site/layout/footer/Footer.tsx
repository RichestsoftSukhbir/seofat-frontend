import { footer } from '@/site/content/footer';
import { BigLogo } from './BigLogo';
import { CopyEmail } from './CopyEmail';
import { Locations } from './Locations';
import { ToTop } from './ToTop';

const outside = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

/** Dark end of the page: a very big email, the links, and the logo across the full width. */
export function Footer() {
  return (
    <footer className="relative overflow-clip bg-[#0c0f16] text-white [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-lime">
      <div className="px-5 pt-20 md:px-12 lg:pt-32">
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
          <p className="text-lead text-white/80">{footer.line}</p>
          <a href={footer.phone.href} className="inline-flex min-h-11 items-center text-subhead font-semibold underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-300 hover:decoration-lime">
            {footer.phone.label}
          </a>
        </div>
        <CopyEmail email={footer.email} />

        <div className="mt-14 lg:mt-20">
          <Locations />

          {/* Same columns as the cards above, so every list starts under its card. */}
          <nav aria-label="Footer" className="group/links mt-12 grid grid-cols-2 gap-x-3 gap-y-10 px-3.5 sm:grid-cols-4 sm:gap-x-5 sm:px-0 lg:mt-14">
            {footer.columns.map(({ title, links }) => (
              <div key={title} className="sm:pl-7">
                <p className="text-base font-semibold">{title}</p>
                <ul className="mt-3">
                  {links.map(([label, href]) => (
                    <li key={label}>
                      {/* Hover only changes colour and draws a line, never the width: the columns must not move. */}
                      <a href={href} {...outside(href)} className="group inline-flex min-h-9 items-center text-body text-white/75 transition-colors duration-300 [@media(hover:hover)]:group-has-[a:hover]/links:text-white/40 hover:text-lime! focus-visible:text-lime! max-lg:min-h-11">
                        <span className="relative">
                          {label}
                          <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-right scale-x-0 rounded-full bg-lime transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100 motion-reduce:transition-none" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* The letters follow this block: they are complete exactly when the page ends. */}
      <div className="logo-stage mt-16 px-5 md:px-12 lg:mt-24">
        <BigLogo />
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 pb-6 text-base text-white/80 lg:mt-10">
          <p>© {new Date().getFullYear()} SEOFAT</p>
          <a href={footer.privacy[1]} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            {footer.privacy[0]}
          </a>
          <ToTop />
        </div>
      </div>
    </footer>
  );
}
