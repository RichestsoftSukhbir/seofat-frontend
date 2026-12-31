import { contact } from './contact';

type Link = [label: string, href: string];

export const footer = {
  line: 'Questions first, forms later? Just write or call.',
  email: contact.email,
  phone: contact.phone,
  columns: [
    {
      title: 'SEO services',
      links: [
        ['Local SEO', '/local-seo-services/'],
        ['Technical SEO', '/technical-seo-services/'],
        ['Ecommerce SEO', '/ecommerce-seo-services/'],
        ['Enterprise SEO', '/enterprise-seo/'],
        ['Content', '/content-marketing-services/'],
        ['Small business', '/small-business-seo-services/'],
      ],
    },
    {
      title: 'Industries',
      links: [
        ['Law firms', '/lawyer-seo-services/'],
        ['Healthcare', '/healthcare-seo-services/'],
        ['Real estate', '/real-estate-seo/'],
        ['Hospitality', '/hospitality-seo-agency/'],
        ['Casino', '/seo-for-casino/'],
        ['Crypto', '/crypto-seo-agency/'],
      ],
    },
    {
      title: 'SEOFAT',
      links: [
        ['AI SEO', '/ai-seo-agency/'],
        ['Lead generation', '/lead-generation-services/'],
        ['About us', '/about-us/'],
        ['Contact', '/contact-us/'],
      ],
    },
    {
      title: 'Follow us',
      links: [
        ['LinkedIn', 'https://www.linkedin.com/company/seofat/'],
        ['Instagram', 'https://www.instagram.com/seo.fat'],
        ['Facebook', 'https://www.facebook.com/seofat/'],
      ],
    },
  ] as { title: string; links: Link[] }[],
  /** Addresses from the live footer. There the place names sit beside the wrong addresses; here each name follows its address. */
  locationsTitle: 'Find us in the USA',
  locations: [
    { place: 'Silicon Valley', picture: 'valley-dusk', address: ['Santa Clara St,', 'San Jose, CA 95113'] },
    { place: 'New York', picture: 'york-dusk', address: ['8th Ave,', 'New York, NY 10001'] },
    { place: 'Texas', picture: 'texas-dusk', address: ['Business Towers,', 'Helotes, TX 78023'] },
    { place: 'California', picture: 'palm-dusk', address: ['Business Bay,', 'Irvine, CA 92612'] },
  ],
  privacy: ['Privacy policy', '/privacy-policy/'] as Link,
};
