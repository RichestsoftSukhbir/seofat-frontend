const columns: { title: string; links: [string, string][] }[] = [
  {
    title: 'Services',
    links: [
      ['Enterprise SEO Services', '/enterprise-seo/'],
      ['SEO & Digital Marketing', '/digital-marketing-services/'],
      ['Managed SEO', '/managed-seo-services/'],
      ['Local SEO', '/local-seo-services/'],
      ['Ecommerce SEO', '/ecommerce-seo-services/'],
      ['PPC', '/ppc-services/'],
      ['AI SEO', '/ai-seo-agency/'],
    ],
  },
  {
    title: 'Industries',
    links: [
      ['Casino', '/seo-for-casino/'],
      ['Lawyer', '/lawyer-seo-services/'],
      ['Hospitality', '/hospitality-seo-agency/'],
      ['Crypto', '/crypto-seo-agency/'],
      ['Education', '/education-marketing-services/'],
      ['HealthCare', '/healthcare-seo-services/'],
      ['Real Estate', '/real-estate-seo/'],
    ],
  },
  {
    title: 'Who We Are',
    links: [
      ['About Us', '/about-us/'],
      ['Contact Us', '/contact-us/'],
      ['Blog', 'https://seofat.com/blog/'],
      ['Resources', '/resources/'],
      ['Privacy Policy', '/privacy-policy/'],
    ],
  },
  {
    title: 'Get In Touch',
    links: [
      ['info@seofat.com', 'mailto:info@seofat.com'],
      ['+1 (623) 404-0002', 'tel:+16234040002'],
      ['LinkedIn', 'https://www.linkedin.com/company/seofat/'],
      ['Facebook', 'https://www.facebook.com/seofat/'],
      ['Instagram', 'https://www.instagram.com/seo.fat'],
    ],
  },
];

const offices = [
  ['Silicon Valley - USA', 'Business Towers Helotes, TX 78023, USA'],
  ['New York - USA', 'Business Bay Irvine, CA 92612'],
  ['Texas - USA', '8th Ave, New York, NY 10001'],
  ['California - USA', 'Santa Clara St, San Jose, CA 95113'],
];

export function ModernFooter({ title }: { title?: string }) {
  return (
    <footer className="bg-ink px-5 pt-16 pb-8 text-white md:px-10">
      <div className="mx-auto max-w-[82rem]">
        {title && (
        <nav aria-label="Breadcrumb" className="border-b border-white/12 pb-6 text-sm text-mist">
          <ol className="flex flex-wrap gap-2">
            <li>
              <a href="/" className="underline decoration-white/30 underline-offset-4 hover:text-lime">
                Home
              </a>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        )}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="mb-4 font-display text-lg">{column.title}</h2>
              <ul className="space-y-1">
                {column.links.map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="inline-block py-1 break-words text-mist transition-colors hover:text-lime">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ul className="grid gap-6 border-t border-white/12 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map(([city, address]) => (
            <li key={city}>
              <p className="font-semibold">{city}</p>
              <p className="text-sm text-mist">{address}</p>
            </li>
          ))}
        </ul>
        <p className="border-t border-white/12 pt-6 text-sm text-mist">
          © {new Date().getFullYear()} SEOFAT. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
