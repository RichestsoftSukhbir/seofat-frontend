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
        ['Lead generation', '/lead-generation-packages/'],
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
  privacy: ['Privacy policy', '/privacy-policy/'] as Link,
};
